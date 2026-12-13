// SPDX-License-Identifier: Apache-2.0

/** Identifier kinds this package can label. The set matches the website demo. */
export const PHI_LABELS = [
  "NAME",
  "DATE",
  "PHONE",
  "EMAIL",
  "ADDRESS",
  "MRN",
  "ID",
  "SSN",
  "ZIP",
] as const

export type PhiLabel = (typeof PHI_LABELS)[number]

export interface Entity {
  start: number
  end: number
  label: PhiLabel
  text: string
}

/** mask: `[LABEL]`. replace: a synthetic stand-in. hash: a stable token. */
export type DeidMethod = "mask" | "replace" | "hash"

export function isPhiLabel(value: string): value is PhiLabel {
  return (PHI_LABELS as readonly string[]).includes(value)
}
