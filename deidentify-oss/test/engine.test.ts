// SPDX-License-Identifier: Apache-2.0

import assert from "node:assert/strict"
import { test } from "node:test"

import { deidentify, detectEntities, NIGERIAN_SAMPLE, resolveOverlaps, SAMPLE_NOTE } from "../src/index.ts"
import { mergeTokenEntities } from "../src/ner.ts"
import type { Entity, PhiLabel } from "../src/types.ts"

function found(text: string): { label: PhiLabel; text: string }[] {
  return detectEntities(text).map((entity) => ({ label: entity.label, text: entity.text }))
}

function one(text: string, snippet: string): Entity | undefined {
  return detectEntities(text).find((entity) => entity.text === snippet)
}

test("offsets always match the slice and spans do not overlap", () => {
  for (const text of [SAMPLE_NOTE, NIGERIAN_SAMPLE, "Patient: Stable overnight. BP 120/80."]) {
    let cursor = 0
    for (const entity of detectEntities(text)) {
      assert.equal(text.slice(entity.start, entity.end), entity.text)
      assert.ok(entity.start >= cursor)
      cursor = entity.end
    }
  }
})

test("website sample masks the original identifiers and keeps the clinical words", () => {
  assert.equal(
    deidentify(SAMPLE_NOTE, "mask"),
    `DISCHARGE SUMMARY

Patient: [NAME]    MRN: [MRN]
DOB: [DATE]    SSN: [SSN]
Address: [ADDRESS]
Phone: [PHONE]    Email: [EMAIL]

Seen by: [NAME] on [DATE].

[NAME] presented with chronic myeloid leukemia and Type 2 diabetes.
Started on imatinib 400mg daily. Follow-up scheduled for [DATE].
Insurance ID: [ID].`,
  )
})

test("nigerian sample masks local identifiers", () => {
  assert.equal(
    deidentify(NIGERIAN_SAMPLE, "mask"),
    `OUTPATIENT NOTE

Patient: [NAME]    Hospital No: [MRN]
DOB: [DATE]    NHIS: [ID]
Address: [ADDRESS]
Phone: [PHONE]    Email: [EMAIL]

Seen by: [NAME] on [DATE].

[NAME] has type 2 diabetes and hypertension.
Metformin 500mg BD. Review on [DATE].`,
  )
})

test("readme example", () => {
  const note = "Patient: Adaeze Okonkwo  Phone: +234 803 555 0142"
  assert.equal(deidentify(note, "mask"), "Patient: [NAME]  Phone: [PHONE]")
})

test("phone formats used in Nigerian notes", () => {
  const samples = [
    "+234 803 555 0142",
    "+2348035550177",
    "+234 (0) 809 555 0164",
    "0803 555 0142",
    "08035550188",
    "0816 555 0133",
    "0701 555 0188",
    "0902 555 0110",
    "020 5550 1428",
    "(415) 555-0142",
  ]
  for (const sample of samples) {
    const entity = one(`Call ${sample} today.`, sample)
    assert.equal(entity?.label, "PHONE", sample)
  }
})

test("dates in the forms a note actually uses", () => {
  for (const sample of ["14 March 1988", "14th March, 2024", "March 14, 1968", "02/11/2026", "2026-11-02", "14.03.1992", "7/8/24"]) {
    assert.equal(one(`Seen on ${sample}.`, sample)?.label, "DATE", sample)
  }
  assert.deepEqual(found("BP 148/92 mmHg. Hb 11.2 g/dL. Platelets 250000. q8h. 3 days."), [])
})

test("names need a label or an honorific, and clinical words are not names", () => {
  assert.equal(one("Patient: Sunday Adeyemi was admitted.", "Sunday Adeyemi")?.label, "NAME")
  assert.equal(one("Patient: Adaeze Okonkwo    MRN: 004821573", "Adaeze Okonkwo")?.label, "NAME")
  assert.equal(one("Patient: Tunde Bakare    Folder No: FMC/AKR/55521", "Tunde Bakare")?.label, "NAME")
  assert.equal(one("Patient: Tunde Bakare    Folder No: FMC/AKR/55521", "FMC/AKR/55521")?.label, "MRN")
  assert.equal(one("Old card UATH/555/7700. New folder UATH/26/55577.", "UATH/555/7700")?.label, "MRN")
  assert.equal(one("Old card UATH/555/7700. New folder UATH/26/55577.", "UATH/26/55577")?.label, "MRN")
  assert.equal(one("Reviewed by Alhaji Musa Garba on 3 May 2024.", "Alhaji Musa Garba")?.label, "NAME")
  assert.equal(one("dr Chika Obi reviewed the film.", "dr Chika Obi")?.label, "NAME")
  assert.deepEqual(found("PATIENT: CHIOMA EZE WAS ADMITTED ON 02/11/2024."), [
    { label: "NAME", text: "CHIOMA EZE" },
    { label: "DATE", text: "02/11/2024" },
  ])
  assert.deepEqual(found("Patient: Stable overnight."), [])
  assert.deepEqual(found("PATIENT: STABLE OVERNIGHT."), [])
  assert.deepEqual(found("Chief complaint: fever for 3 days."), [])
  assert.deepEqual(found("Her sister Ngozi Okeke brought the drugs."), [])
})

test("record numbers, NHIS, NIN, postal codes, and SSN", () => {
  assert.equal(one("Hospital No: LUTH/555/10428", "LUTH/555/10428")?.label, "MRN")
  assert.equal(one("NHIS No: 234 018 8291", "234 018 8291")?.label, "ID")
  assert.equal(one("NIN: 55500123456", "55500123456")?.label, "ID")
  assert.equal(one("Insurance ID: BCBS-7788341", "BCBS-7788341")?.label, "ID")
  assert.equal(one("Postal code: 100001", "100001")?.label, "ZIP")
  assert.equal(one("Postcode: 900108", "900108")?.label, "ZIP")
  assert.equal(one("Previous ZIP 90001-5555", "90001-5555")?.label, "ZIP")
  assert.equal(one("SSN: 900-45-6789", "900-45-6789")?.label, "SSN")
  assert.equal(one("NHIS: 08031234567", "08031234567")?.label, "ID")
})

test("addresses include the area and city, and facility names are left alone", () => {
  assert.equal(one("Address: 22 Oyemekun Road, Akure", "22 Oyemekun Road, Akure")?.label, "ADDRESS")
  assert.equal(one("Address: 22 Oyemekun Road,Akure", "22 Oyemekun Road,Akure")?.label, "ADDRESS")
  assert.equal(one("Seen at 18 Oba Akran Avenue,Ikeja,Lagos today", "18 Oba Akran Avenue,Ikeja,Lagos")?.label, "ADDRESS")
  assert.equal(
    one("Address: 14 Allen Avenue, Ikeja, She left the card.", "14 Allen Avenue, Ikeja")?.label,
    "ADDRESS",
  )
  assert.equal(one("Address: not stated", "not stated"), undefined)
  assert.equal(
    one("She lives at 18 Oba Akran Avenue, Ikeja, Lagos.", "18 Oba Akran Avenue, Ikeja, Lagos")?.label,
    "ADDRESS",
  )
  assert.equal(
    one("Home: Plot 7, Gana Street, Maitama, Abuja is the house.", "Plot 7, Gana Street, Maitama, Abuja")?.label,
    "ADDRESS",
  )
  assert.deepEqual(found("Lagos University Teaching Hospital, Idi-Araba"), [])
  assert.deepEqual(found("Federal Medical Centre, Akure"), [])
})

test("replace and hash are deterministic and do not keep the source identifier", () => {
  const note = "Patient: Adaeze Okonkwo Phone: 0803 555 0142"
  const replaced = deidentify(note, "replace")
  assert.equal(replaced, deidentify(note, "replace"))
  assert.equal(replaced.includes("Adaeze"), false)
  assert.equal(replaced.includes("0803 555 0142"), false)
  assert.match(replaced, /0803 555 \d{4}/)
  const hashed = deidentify(note, "hash")
  assert.equal(hashed, deidentify(note, "hash"))
  assert.match(hashed, /name_[0-9a-f]{6}/)
  assert.match(hashed, /phone_[0-9a-f]{6}/)
  assert.equal(deidentify("", "mask"), "")
})

test("explicit date entities that are not calendar dates get a fixed stand-in", () => {
  const entity: Entity = { start: 0, end: 12, label: "DATE", text: "last Tuesday" }
  assert.equal(deidentify("last Tuesday", "replace", [entity]), "01 Jan 2000")
})

test("overlap resolution prefers the longer span, then the more specific label", () => {
  const longer = resolveOverlaps([
    { start: 0, end: 4, label: "ZIP", text: "1234" },
    { start: 0, end: 8, label: "MRN", text: "12345678" },
  ])
  assert.deepEqual(longer.map((entity) => entity.label), ["MRN"])
  const specific = resolveOverlaps([
    { start: 0, end: 11, label: "PHONE", text: "08031234567" },
    { start: 0, end: 11, label: "ID", text: "08031234567" },
  ])
  assert.deepEqual(specific.map((entity) => entity.label), ["ID"])
})

test("token joiner rebuilds a person and skips organisations", () => {
  const text = "Seen by Priya Menon in Lagos Hospital"
  const entities = mergeTokenEntities(
    [
      { entity: "B-PER", word: "Priya", score: 0.99 },
      { entity: "I-PER", word: "Menon", score: 0.98 },
      { entity: "B-LOC", word: "Lagos", score: 0.91 },
      { entity: "B-ORG", word: "Hospital", score: 0.88 },
      { entity: "B-PER", word: "Noise", score: 0.2 },
    ],
    text,
  )
  assert.deepEqual(
    entities.map((entity) => ({ label: entity.label, text: entity.text })),
    [
      { label: "NAME", text: "Priya Menon" },
      { label: "ADDRESS", text: "Lagos" },
    ],
  )
})

test("subword tokens and a case-insensitive fallback still land on the source span", () => {
  const joined = mergeTokenEntities(
    [
      { entity: "B-PER", word: "John", score: 0.9 },
      { entity: "I-PER", word: "##son", score: 0.9 },
    ],
    "Johnson presented.",
  )
  assert.equal(joined[0]?.text, "Johnson")
  const folded = mergeTokenEntities([{ entity: "B-PER", word: "adaeze", score: 0.9 }], "ADAEZE was here.")
  assert.equal(folded[0]?.text, "ADAEZE")
})
