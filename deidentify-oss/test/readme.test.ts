// SPDX-License-Identifier: Apache-2.0

import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import test from "node:test"

import { evaluateNotes } from "../eval/evaluate.ts"

test("the README quotes the evaluation report verbatim", () => {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8")
  const start = readme.indexOf("<!-- EVAL:START -->")
  const end = readme.indexOf("<!-- EVAL:END -->")
  assert.ok(start !== -1 && end > start)
  const quoted = readme.slice(start + "<!-- EVAL:START -->".length, end).trim()
  assert.equal(quoted, evaluateNotes().report.trim())
})
