// SPDX-License-Identifier: Apache-2.0

import { spawnSync } from "node:child_process"
import assert from "node:assert/strict"
import { test } from "node:test"
import { fileURLToPath } from "node:url"

const cli = fileURLToPath(new URL("../src/cli.ts", import.meta.url))

function run(args: string[], input?: string) {
  return spawnSync(process.execPath, ["--experimental-strip-types", cli, ...args], {
    input,
    encoding: "utf8",
  })
}

test("the CLI masks stdin and can emit JSON", () => {
  const note = "Patient: Adaeze Okonkwo  Phone: +234 803 555 0142\n"
  const masked = run([], note)
  assert.equal(masked.status, 0)
  assert.equal(masked.stdout, "Patient: [NAME]  Phone: [PHONE]\n")

  const json = run(["--json", "--method", "mask"], note)
  assert.equal(json.status, 0)
  const parsed = JSON.parse(json.stdout) as { method: string; entities: { label: string }[]; output: string }
  assert.equal(parsed.method, "mask")
  assert.deepEqual(
    parsed.entities.map((entity) => entity.label),
    ["NAME", "PHONE"],
  )
  assert.match(parsed.output, /\[NAME\]/)
})

test("help and unknown flags", () => {
  const help = run(["--help"])
  assert.equal(help.status, 0)
  assert.match(help.stdout, /does not use the network/)
  const bad = run(["--method", "redact"], "Patient: Ayo Bello")
  assert.equal(bad.status, 2)
  assert.match(bad.stderr, /Unknown method/)
})
