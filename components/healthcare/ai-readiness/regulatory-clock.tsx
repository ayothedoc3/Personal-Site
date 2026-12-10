"use client"

import { useEffect, useState } from "react"
import { clockItems, daysUntil, FIGURES_CHECKED_ON, type ClockItem } from "@/lib/ai-readiness-content"
import { SourceList } from "@/components/healthcare/ai-readiness/source-cite"

function badgeFor(item: ClockItem, now: Date): { label: string; ahead: boolean } {
  if (!item.deadline) return { label: "In force", ahead: false }
  const days = daysUntil(item.deadline, now)
  if (days > 0) return { label: `${days} days left`, ahead: true }
  if (days === 0) return { label: "Applies today", ahead: true }
  return { label: "Applying", ahead: false }
}

export function RegulatoryClock() {
  const [now, setNow] = useState(() => new Date(`${FIGURES_CHECKED_ON}T12:00:00`))

  useEffect(() => {
    setNow(new Date())
  }, [])

  const ahead = clockItems.filter((item) => item.deadline && daysUntil(item.deadline, now) >= 0)
  const applying = clockItems.filter((item) => !ahead.includes(item))
  const groups = [
    { id: "applying", title: "Already in force", items: applying },
    { id: "ahead", title: "Still ahead", items: ahead },
  ]

  return (
    <div className="mt-10 space-y-12">
      <p className="text-sm text-muted-foreground">
        Day counts use the date on this browser. A date that has passed is marked as applying. That is not a statement that any particular clinic is already compliant.
      </p>
      {groups.map((group) => (
        <div key={group.id}>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">{group.title}</h3>
          <ol className="mt-5 grid gap-4">
            {group.items.map((item) => {
              const badge = badgeFor(item, now)
              return (
                <li key={item.id} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h4 className="text-base font-semibold text-foreground">{item.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{item.when}</p>
                    </div>
                    <p
                      className={`inline-flex w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${
                        badge.ahead
                          ? "bg-teal-600/15 text-teal-800 dark:text-teal-300"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      {badge.label}
                    </p>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                  <SourceList sources={item.sourceList} />
                </li>
              )
            })}
          </ol>
        </div>
      ))}
    </div>
  )
}
