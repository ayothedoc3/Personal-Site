// SPDX-License-Identifier: Apache-2.0

import { PHI_LABELS, type Entity, type PhiLabel } from "../src/types.ts"

export interface TypeScore {
  label: PhiLabel | "MICRO" | "MACRO"
  gold: number
  pred: number
  tp: number
  fp: number
  fn: number
  precision: number | null
  recall: number | null
  f1: number | null
}

export interface PairScore {
  perType: TypeScore[]
  micro: TypeScore
  macro: TypeScore
}

export interface CharacterScore {
  goldChars: number
  coveredChars: number
  predChars: number
  predCharsInGold: number
  recall: number | null
  precision: number | null
}

function ratios(tp: number, fp: number, fn: number): Pick<TypeScore, "precision" | "recall" | "f1"> {
  const precision = tp + fp === 0 ? null : tp / (tp + fp)
  const recall = tp + fn === 0 ? null : tp / (tp + fn)
  if (tp + fn === 0) return { precision, recall, f1: null }
  if (precision == null || recall == null || precision + recall === 0) return { precision, recall, f1: 0 }
  return { precision, recall, f1: (2 * precision * recall) / (precision + recall) }
}

function sameSpan(a: Entity, b: Entity): boolean {
  return a.label === b.label && a.start === b.start && a.end === b.end
}

function overlaps(a: Entity, b: Entity): boolean {
  return a.label === b.label && a.start < b.end && a.end > b.start
}

function pair(gold: Entity[], pred: Entity[], matches: (a: Entity, b: Entity) => boolean): { tp: number; fp: number; fn: number } {
  const unused = new Set(pred.map((_, index) => index))
  let tp = 0
  for (const item of gold) {
    const hit = pred.findIndex((candidate, index) => unused.has(index) && matches(item, candidate))
    if (hit >= 0) {
      unused.delete(hit)
      tp += 1
    }
  }
  return { tp, fp: pred.length - tp, fn: gold.length - tp }
}

export function scoreEntities(gold: Entity[], pred: Entity[], mode: "strict" | "overlap"): PairScore {
  const matches = mode === "strict" ? sameSpan : overlaps
  const perType: TypeScore[] = PHI_LABELS.map((label) => {
    const g = gold.filter((entity) => entity.label === label)
    const p = pred.filter((entity) => entity.label === label)
    const counts = pair(g, p, matches)
    return { label, gold: g.length, pred: p.length, ...counts, ...ratios(counts.tp, counts.fp, counts.fn) }
  })

  const tp = perType.reduce((sum, row) => sum + row.tp, 0)
  const fp = perType.reduce((sum, row) => sum + row.fp, 0)
  const fn = perType.reduce((sum, row) => sum + row.fn, 0)
  const micro: TypeScore = {
    label: "MICRO",
    gold: gold.length,
    pred: pred.length,
    tp,
    fp,
    fn,
    ...ratios(tp, fp, fn),
  }

  const withGold = perType.filter((row) => row.gold > 0)
  const mean = (values: (number | null)[]): number | null => {
    if (values.length === 0) return null
    const nums = values.map((value) => value ?? 0)
    return nums.reduce((sum, value) => sum + value, 0) / nums.length
  }
  const macro: TypeScore = {
    label: "MACRO",
    gold: withGold.length,
    pred: withGold.filter((row) => row.pred > 0).length,
    tp: 0,
    fp: 0,
    fn: 0,
    precision: mean(withGold.map((row) => row.precision)),
    recall: mean(withGold.map((row) => row.recall)),
    f1: mean(withGold.map((row) => row.f1)),
  }
  return { perType, micro, macro }
}

export function scoreCharacters(textLength: number, gold: Entity[], pred: Entity[]): CharacterScore {
  const goldBits = new Uint8Array(textLength)
  const predBits = new Uint8Array(textLength)
  const paint = (bits: Uint8Array, spans: Entity[]) => {
    for (const span of spans) {
      const start = Math.max(0, span.start)
      const end = Math.min(textLength, span.end)
      for (let i = start; i < end; i++) bits[i] = 1
    }
  }
  paint(goldBits, gold)
  paint(predBits, pred)
  let goldChars = 0
  let coveredChars = 0
  let predChars = 0
  let predCharsInGold = 0
  for (let i = 0; i < textLength; i++) {
    const g = goldBits[i] === 1
    const p = predBits[i] === 1
    if (g) goldChars += 1
    if (p) predChars += 1
    if (g && p) {
      coveredChars += 1
      predCharsInGold += 1
    }
  }
  return {
    goldChars,
    coveredChars,
    predChars,
    predCharsInGold,
    recall: goldChars === 0 ? null : coveredChars / goldChars,
    precision: predChars === 0 ? null : predCharsInGold / predChars,
  }
}

export function formatPercent(value: number | null): string {
  if (value == null) return "—"
  return `${(Math.round(value * 1000) / 10).toFixed(1)}%`
}

function table(score: PairScore): string {
  const header = "| Type | Gold | Pred | TP | FP | FN | Precision | Recall | F1 |"
  const rule = "| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |"
  const lines = [header, rule]
  const rows = [...score.perType, score.micro, score.macro]
  for (const row of rows) {
    const counts =
      row.label === "MACRO"
        ? ["—", "—", "—", "—", "—"]
        : [String(row.gold), String(row.pred), String(row.tp), String(row.fp), String(row.fn)]
    lines.push(
      `| ${row.label} | ${counts.join(" | ")} | ${formatPercent(row.precision)} | ${formatPercent(row.recall)} | ${formatPercent(row.f1)} |`,
    )
  }
  return lines.join("\n")
}

export function formatScoreTables(strict: PairScore, overlap: PairScore, characters: CharacterScore, noteCount: number): string {
  return [
    "Strict span match: a prediction counts only when its label, start, and end all equal a gold span. Each gold span and each prediction is used at most once.",
    "",
    table(strict),
    "",
    "Overlap span match: same label and overlapping characters, still one-to-one. A street the tool found inside a longer gold address counts here and misses above.",
    "",
    table(overlap),
    "",
    "Character coverage ignores labels. A gold character counts as covered when any prediction hides it. Macro precision and recall average types that occur in the gold; a type with gold and no predictions contributes 0, which is why its row can show an em dash and still pull the macro down. Macro gold/pred columns are not counts.",
    "",
    `Character recall: ${formatPercent(characters.recall)} (${characters.coveredChars}/${characters.goldChars} gold characters covered).`,
    `Character precision: ${formatPercent(characters.precision)} (${characters.predCharsInGold}/${characters.predChars} predicted characters fall inside a gold span).`,
    `Notes: ${noteCount}. Gold spans: ${strict.micro.gold}. Predicted spans: ${strict.micro.pred}.`,
  ].join("\n")
}
