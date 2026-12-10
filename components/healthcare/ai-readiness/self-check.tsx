"use client"

import { useState } from "react"
import { selfCheckQuestions } from "@/lib/ai-readiness-content"

export function SelfCheck() {
  const [answers, setAnswers] = useState<Record<string, boolean | undefined>>({})
  const answered = selfCheckQuestions.filter((question) => answers[question.id] !== undefined)
  const score = selfCheckQuestions.filter((question) => answers[question.id] === true).length
  const complete = answered.length === selfCheckQuestions.length

  return (
    <div>
      <ol className="grid gap-4">
        {selfCheckQuestions.map((question, questionIndex) => (
          <li key={question.id} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <p id={`check-${question.id}`} className="text-base font-medium leading-snug text-foreground">
              <span className="mr-2 text-sm text-muted-foreground">{questionIndex + 1}.</span>
              {question.prompt}
            </p>
            <div className="mt-4 flex gap-2" role="group" aria-labelledby={`check-${question.id}`}>
              {[
                { value: true, label: "Yes" },
                { value: false, label: "No" },
              ].map((choice) => {
                const selected = answers[question.id] === choice.value
                return (
                  <button
                    key={choice.label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setAnswers((current) => ({ ...current, [question.id]: choice.value }))}
                    className={`rounded-full border px-4 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 ${
                      selected
                        ? "border-teal-600 bg-teal-600 text-white"
                        : "border-border bg-background text-foreground hover:border-teal-600/40"
                    }`}
                  >
                    {choice.label}
                  </button>
                )
              })}
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 rounded-2xl border border-teal-600/30 bg-teal-600/[0.06] p-6" aria-live="polite">
        {complete ? (
          <>
            <p className="text-3xl font-semibold tabular-nums tracking-tight text-foreground">
              {score} / {selfCheckQuestions.length}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {score <= 1
                ? "Most of these controls are not in place yet. That is what the two-week check is for."
                : score <= 3
                  ? "Some controls are named. The ones answered “no” are usually where patient information still has a way through."
                  : "The basics are named. A check still looks for the tool that never made the inventory."}
            </p>
          </>
        ) : (
          <p className="text-sm leading-relaxed text-muted-foreground">
            Answer all five. A “yes” means that control is already in place. You have answered {answered.length} of {selfCheckQuestions.length}.
          </p>
        )}
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The answers stay in this browser. Nothing is uploaded. The score is not a certification, a DPIA or a legal opinion.
        </p>
        {answered.length > 0 ? (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="mt-4 text-sm font-medium text-teal-700 underline underline-offset-2 hover:text-foreground dark:text-teal-400"
          >
            Clear answers
          </button>
        ) : null}
      </div>
    </div>
  )
}
