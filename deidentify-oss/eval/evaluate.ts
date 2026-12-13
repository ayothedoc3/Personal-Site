// SPDX-License-Identifier: Apache-2.0

import { pathToFileURL } from "node:url"

import { detectEntities } from "../src/detect.ts"
import type { Entity } from "../src/types.ts"
import { NOTES, type GoldNote } from "./corpus.ts"
import { formatScoreTables, scoreCharacters, scoreEntities, type CharacterScore, type PairScore } from "./score.ts"

export interface Evaluation {
  noteCount: number
  strict: PairScore
  overlap: PairScore
  characters: CharacterScore
  report: string
}

export function evaluateNotes(notes: readonly GoldNote[] = NOTES): Evaluation {
  const gold: Entity[] = []
  const pred: Entity[] = []
  let characters = scoreCharacters(0, [], [])
  for (const note of notes) {
    const found = detectEntities(note.text)
    gold.push(...note.entities)
    pred.push(...found)
    const piece = scoreCharacters(note.text.length, note.entities, found)
    characters = {
      goldChars: characters.goldChars + piece.goldChars,
      coveredChars: characters.coveredChars + piece.coveredChars,
      predChars: characters.predChars + piece.predChars,
      predCharsInGold: characters.predCharsInGold + piece.predCharsInGold,
      recall: null,
      precision: null,
    }
  }
  characters.recall = characters.goldChars === 0 ? null : characters.coveredChars / characters.goldChars
  characters.precision = characters.predChars === 0 ? null : characters.predCharsInGold / characters.predChars
  const strict = scoreEntities(gold, pred, "strict")
  const overlap = scoreEntities(gold, pred, "overlap")
  return {
    noteCount: notes.length,
    strict,
    overlap,
    characters,
    report: formatScoreTables(strict, overlap, characters, notes.length),
  }
}

interface Miss {
  id: string
  kind: "FN" | "FP"
  label: string
  text: string
  context: string
}

function contextOf(text: string, start: number, end: number): string {
  const from = Math.max(0, start - 35)
  const to = Math.min(text.length, end + 35)
  return text.slice(from, to).replace(/\s+/g, " ")
}

export function listMisses(notes: readonly GoldNote[] = NOTES, limit = 40): Miss[] {
  const misses: Miss[] = []
  for (const note of notes) {
    const pred = detectEntities(note.text)
    const unused = new Set(pred.map((_, index) => index))
    for (const item of note.entities) {
      const hit = pred.findIndex(
        (candidate, index) =>
          unused.has(index) && candidate.label === item.label && candidate.start === item.start && candidate.end === item.end,
      )
      if (hit >= 0) unused.delete(hit)
      else misses.push({ id: note.id, kind: "FN", label: item.label, text: item.text, context: contextOf(note.text, item.start, item.end) })
    }
    for (const index of unused) {
      const item = pred[index]
      if (!item) continue
      misses.push({ id: note.id, kind: "FP", label: item.label, text: item.text, context: contextOf(note.text, item.start, item.end) })
    }
  }
  return misses.slice(0, limit)
}

function printMisses(misses: readonly Miss[]): string {
  if (misses.length === 0) return "No strict false positives or false negatives."
  return misses.map((miss) => `${miss.kind} ${miss.id} ${miss.label} [${miss.text}] … ${miss.context}`).join("\n")
}

const invokedDirectly =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href

if (invokedDirectly) {
  const evaluation = evaluateNotes()
  console.log(evaluation.report)
  console.log("")
  console.log("Strict errors (first 40):")
  console.log(printMisses(listMisses()))
}
