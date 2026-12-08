// SPDX-License-Identifier: Apache-2.0

import assert from "node:assert/strict"
import { test } from "node:test"

import type { Entity } from "../src/types.ts"
import { evaluateNotes } from "../eval/evaluate.ts"
import { formatPercent, scoreCharacters, scoreEntities } from "../eval/score.ts"

test("strict scoring does not give credit for a partial span", () => {
  const gold: Entity[] = [{ start: 0, end: 10, label: "ADDRESS", text: "0123456789" }]
  const pred: Entity[] = [{ start: 0, end: 5, label: "ADDRESS", text: "01234" }]
  const strict = scoreEntities(gold, pred, "strict")
  const overlap = scoreEntities(gold, pred, "overlap")
  assert.equal(strict.perType.find((row) => row.label === "ADDRESS")?.tp, 0)
  assert.equal(overlap.perType.find((row) => row.label === "ADDRESS")?.tp, 1)
})

test("character coverage counts hidden characters even when the label differs", () => {
  const gold: Entity[] = [{ start: 0, end: 4, label: "NAME", text: "Adae" }]
  const pred: Entity[] = [{ start: 0, end: 4, label: "ADDRESS", text: "Adae" }]
  const characters = scoreCharacters(4, gold, pred)
  assert.equal(characters.coveredChars, 4)
  assert.equal(characters.recall, 1)
})

test("percentages round half away from zero to one decimal", () => {
  assert.equal(formatPercent(1), "100.0%")
  assert.equal(formatPercent(0), "0.0%")
  assert.equal(formatPercent(2 / 3), "66.7%")
  assert.equal(formatPercent(null), "—")
})

test("the published report is produced from the corpus", () => {
  const evaluation = evaluateNotes()
  assert.ok(evaluation.noteCount >= 30)
  assert.match(evaluation.report, /Strict span match/)
  assert.match(evaluation.report, /\| NAME \|/)
  assert.match(evaluation.report, /\| MICRO \|/)
})
