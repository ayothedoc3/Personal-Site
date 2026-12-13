#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0

import { createServer, type ServerResponse } from "node:http"
import { readFile } from "node:fs/promises"
import { extname, isAbsolute, join, normalize, relative, sep } from "node:path"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("..", import.meta.url))
const port = Number(process.env.PORT ?? 4173)

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".map": "application/json",
  ".css": "text/css; charset=utf-8",
}

function insideRoot(candidate: string): boolean {
  const rel = relative(root, candidate)
  return rel === "" || (!rel.startsWith(`..${sep}`) && rel !== ".." && !isAbsolute(rel))
}

function send(response: ServerResponse, status: number, body: string | Buffer, type = "text/plain; charset=utf-8") {
  response.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store" })
  response.end(body)
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", `http://127.0.0.1:${port}`)
  let pathname = decodeURIComponent(url.pathname)
  if (pathname === "/") pathname = "/demo/index.html"
  const path = normalize(join(root, pathname))
  if (!insideRoot(path)) {
    send(response, 403, "Forbidden")
    return
  }
  try {
    const body = await readFile(path)
    send(response, 200, body, types[extname(path)] ?? "application/octet-stream")
  } catch {
    send(response, 404, "Not found")
  }
})

server.listen(port, "127.0.0.1", () => {
  console.log(`Demo at http://127.0.0.1:${port}/`)
})
