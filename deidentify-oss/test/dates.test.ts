// SPDX-License-Identifier: Apache-2.0

import assert from "node:assert/strict"
import { test } from "node:test"

import { parseDate, shiftDate } from "../src/dates.ts"

test("day-first and month-first dates shift by 17 days", () => {
  assert.equal(shiftDate("14/03/1991"), "31/03/1991")
  assert.equal(shiftDate("03/14/1968"), "03/31/1968")
  assert.equal(shiftDate("2024-03-14"), "2024-03-31")
  assert.equal(shiftDate("14.03.1991"), "31.03.1991")
  assert.equal(shiftDate("14-03-1991"), "31-03-1991")
  assert.equal(shiftDate("14 March 2024"), "31 Mar 2024")
  assert.equal(shiftDate("14th March, 2024"), "31 Mar 2024")
  assert.equal(shiftDate("March 14, 2024"), "31 Mar 2024")
  assert.equal(shiftDate("20/02/2024"), "08/03/2024")
})

test("two-digit years use a fixed pivot", () => {
  assert.equal(parseDate("14/03/91")?.year, 1991)
  assert.equal(parseDate("07/08/24")?.year, 2024)
  assert.equal(shiftDate("14/03/91"), "31/03/1991")
})

test("impossible and relative dates are not calendar dates", () => {
  assert.equal(parseDate("99/99/2020"), null)
  assert.equal(parseDate("31/02/2024"), null)
  assert.equal(parseDate("02/31/2024"), null)
  assert.equal(parseDate("last Tuesday"), null)
  assert.equal(parseDate("Mayowa"), null)
  assert.equal(shiftDate("last Tuesday"), "01 Jan 2000")
})

test("ambiguous slash dates are read as day/month/year", () => {
  const parsed = parseDate("06/12/2026")
  assert.equal(parsed?.day, 6)
  assert.equal(parsed?.month, 12)
  assert.equal(parsed?.order, "dmy")
})
