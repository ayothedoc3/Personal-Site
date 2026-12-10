"use client"

import { useEffect, useState } from "react"
import { attemptExamples } from "@/lib/ai-readiness-content"

export function AttemptCards() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const apply = () => setReduceMotion(media.matches)
    apply()
    media.addEventListener("change", apply)
    return () => media.removeEventListener("change", apply)
  }, [])

  useEffect(() => {
    if (paused || reduceMotion) return
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % attemptExamples.length)
    }, 7000)
    return () => window.clearInterval(id)
  }, [paused, reduceMotion])

  if (reduceMotion) {
    return (
      <ul className="grid gap-3">
        {attemptExamples.map((example) => (
          <li key={example.attempt}>
            <ExampleCard example={example} />
          </li>
        ))}
      </ul>
    )
  }

  const example = attemptExamples[index]

  return (
    <div>
      <ExampleCard example={example} />
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2" role="tablist" aria-label="Examples">
          {attemptExamples.map((item, itemIndex) => (
            <button
              key={item.attempt}
              type="button"
              role="tab"
              aria-selected={itemIndex === index}
              aria-label={`Example ${itemIndex + 1} of ${attemptExamples.length}`}
              className={`h-2.5 w-2.5 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 ${
                itemIndex === index ? "bg-teal-500" : "bg-border"
              }`}
              onClick={() => setIndex(itemIndex)}
            />
          ))}
        </div>
        <button
          type="button"
          className="text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? "Play examples" : "Pause examples"}
        </button>
      </div>
    </div>
  )
}

function ExampleCard({ example }: { example: (typeof attemptExamples)[number] }) {
  return (
    <article className="rounded-2xl border border-border bg-card p-6 sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        Example, not a reported incident
      </p>
      <p className="mt-4 text-lg font-medium leading-snug text-foreground">{example.attempt}</p>
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-700 dark:text-teal-400">
        Stopped by
      </p>
      <p className="mt-2 text-base leading-relaxed text-foreground">{example.control}</p>
    </article>
  )
}
