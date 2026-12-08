#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0

import { readFileSync } from "node:fs"

import { deidentify, detectEntities } from "./index.ts"
import type { DeidMethod } from "./types.ts"

function usage(): string {
  return `Usage: deidentify [--method mask|replace|hash] [--json] [file]

Read a clinical note from a file or from stdin and write de-identified text
to stdout. Detection stays on this machine. This command does not use the network.

Options:
  -m, --method   mask (default), replace, or hash
  -j, --json     print { method, entities, output } as JSON instead of text
  -h, --help     show this help
`
}

function isMethod(value: string | undefined): value is DeidMethod {
  return value === "mask" || value === "replace" || value === "hash"
}

interface Args {
  method: DeidMethod
  json: boolean
  help: boolean
  file?: string
}

function parseArgs(argv: readonly string[]): Args {
  let method: DeidMethod = "mask"
  let json = false
  let help = false
  let file: string | undefined
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === undefined) continue
    if (arg === "-h" || arg === "--help") {
      help = true
    } else if (arg === "-j" || arg === "--json") {
      json = true
    } else if (arg === "-m" || arg === "--method") {
      const next = argv[++i]
      if (!isMethod(next)) throw new Error(`Unknown method: ${next ?? ""}`)
      method = next
    } else if (arg.startsWith("--method=")) {
      const next = arg.slice("--method=".length)
      if (!isMethod(next)) throw new Error(`Unknown method: ${next}`)
      method = next
    } else if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`)
    } else if (file) {
      throw new Error("Only one file is accepted")
    } else {
      file = arg
    }
  }
  return { method, json, help, file }
}

async function readStdin(): Promise<string> {
  const chunks: Buffer[] = []
  for await (const chunk of process.stdin) chunks.push(Buffer.from(chunk))
  return Buffer.concat(chunks).toString("utf8")
}

async function main(): Promise<void> {
  let args: Args
  try {
    args = parseArgs(process.argv.slice(2))
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error))
    console.error(usage())
    process.exitCode = 2
    return
  }
  if (args.help) {
    console.log(usage())
    return
  }

  let text: string
  if (args.file) {
    text = readFileSync(args.file, "utf8")
  } else if (process.stdin.isTTY) {
    console.error(usage())
    process.exitCode = 2
    return
  } else {
    text = await readStdin()
  }

  const entities = detectEntities(text)
  const output = deidentify(text, args.method, entities)
  if (args.json) {
    console.log(JSON.stringify({ method: args.method, entities, output }, null, 2))
  } else {
    process.stdout.write(output)
  }
}

await main()
