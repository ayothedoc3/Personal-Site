// SPDX-License-Identifier: Apache-2.0

import assert from "node:assert/strict"
import { test } from "node:test"

import { detectEntities } from "../src/detect.ts"
import { PHI_LABELS, type PhiLabel } from "../src/types.ts"
import { NOTES } from "../eval/corpus.ts"

test("the synthetic set has 30 or more notes and every identifier kind", () => {
  assert.ok(NOTES.length >= 30)
  const counts = Object.fromEntries(PHI_LABELS.map((label) => [label, 0])) as Record<PhiLabel, number>
  for (const note of NOTES) {
    for (const entity of note.entities) counts[entity.label] += 1
  }
  assert.ok(counts.NAME >= 20)
  assert.ok(counts.DATE >= 20)
  assert.ok(counts.PHONE >= 10)
  assert.ok(counts.ADDRESS >= 10)
  assert.ok(counts.MRN >= 8)
  assert.ok(counts.ID >= 8)
  assert.ok(counts.EMAIL >= 4)
  assert.ok(counts.SSN >= 2)
  assert.ok(counts.ZIP >= 2)
})

test("gold spans are real slices, ordered, and not overlapping", () => {
  const blob = NOTES.map((note) => note.text).join("\n")
  assert.match(blob, /\+234/)
  assert.match(blob, /\b0[789]\d{2}/)
  assert.match(blob, /NHIS/)
  assert.match(blob, /Lagos/)
  assert.match(blob, /Abuja/)
  assert.match(blob, /Akure/)
  assert.match(blob, /NIN/)
  for (const note of NOTES) {
    assert.equal(note.text.includes("{{"), false, note.id)
    let previous = 0
    for (const entity of note.entities) {
      assert.equal(note.text.slice(entity.start, entity.end), entity.text, `${note.id} ${entity.text}`)
      assert.ok(entity.start >= previous, `${note.id} overlap before ${entity.text}`)
      previous = entity.end
    }
  }
})

test("every prediction on the corpus has a real, non-overlapping span", () => {
  for (const note of NOTES) {
    let cursor = 0
    for (const entity of detectEntities(note.text)) {
      assert.equal(note.text.slice(entity.start, entity.end), entity.text, note.id)
      assert.ok(entity.start >= cursor, note.id)
      cursor = entity.end
    }
  }
})
