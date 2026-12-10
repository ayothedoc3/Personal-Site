"use client"

import { useState } from "react"
import { careTabs } from "@/lib/ai-readiness-content"

export function CareTabs() {
  const [index, setIndex] = useState(0)
  const current = careTabs[index]

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return
    event.preventDefault()
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? careTabs.length - 1
          : (index + (event.key === "ArrowRight" ? 1 : -1) + careTabs.length) % careTabs.length
    setIndex(next)
    document.getElementById(`care-tab-${careTabs[next].id}`)?.focus()
  }

  return (
    <div className="mt-10">
      <div role="tablist" aria-label="What the check looks after" aria-orientation="horizontal" className="flex flex-wrap gap-2">
        {careTabs.map((tab, tabIndex) => {
          const selected = tabIndex === index
          return (
            <button
              key={tab.id}
              id={`care-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`care-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setIndex(tabIndex)}
              onKeyDown={onKeyDown}
              className={`shrink-0 rounded-full border px-4 py-2 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 ${
                selected
                  ? "border-teal-600 bg-teal-600 text-white"
                  : "border-border bg-card text-foreground hover:border-teal-600/40"
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      <div
        id={`care-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`care-tab-${current.id}`}
        tabIndex={0}
        className="mt-4 rounded-2xl border border-border bg-card p-6 sm:p-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
      >
        <h3 className="text-xl font-semibold tracking-tight">{current.label}</h3>
        <dl className="mt-6 grid gap-6">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700 dark:text-teal-400">What we look at</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{current.look}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700 dark:text-teal-400">What good looks like</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{current.good}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">What this is not</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{current.limit}</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
