"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Turnstile } from "@/components/turnstile"
import { getLeadAttribution } from "@/components/attribution-capture"
import { trackEvent } from "@/lib/analytics"
import { concernOptions } from "@/lib/ai-readiness-content"
import { sites } from "@/lib/site-config"

const labelCls = "block text-sm font-medium text-foreground"
const fieldCls =
  "mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"

export function ReadinessForm() {
  const router = useRouter()
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const [token, setToken] = useState("")
  const [concerns, setConcerns] = useState<string[]>([])
  const [startedTracked, setStartedTracked] = useState(false)
  const [formStartTime, setFormStartTime] = useState(0)
  const [mailtoHref, setMailtoHref] = useState(`mailto:${sites.healthcare.contactEmail}`)
  const email = sites.healthcare.contactEmail

  useEffect(() => setFormStartTime(Date.now()), [])

  const onFirstInteract = () => {
    if (!startedTracked) {
      trackEvent("lead_form_start", { site: "healthcare", form_name: "ai_readiness_check" })
      setStartedTracked(true)
    }
  }

  function toggleConcern(concern: string) {
    setConcerns((current) =>
      current.includes(concern) ? current.filter((item) => item !== concern) : [...current, concern],
    )
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("loading")
    setErrorMsg("")
    const form = event.currentTarget
    const fd = new FormData(form)
    const organisation = String(fd.get("organisation") || "").trim()
    const workEmail = String(fd.get("email") || "").trim()
    const note = String(fd.get("note") || "").trim()
    const contactConsent = fd.get("contactConsent") === "yes"
    const dataAcknowledged = fd.get("dataAcknowledged") === "yes"
    const selected = concernOptions.filter((option) => concerns.includes(option))

    const fallback = buildMailto(organisation, workEmail, selected, note)
    setMailtoHref(fallback)

    if (!organisation || !workEmail || selected.length === 0 || !contactConsent || !dataAcknowledged) {
      setStatus("error")
      setErrorMsg("Add the organisation, a work email, at least one concern, and both confirmations.")
      return
    }

    const message = [
      "AI readiness check enquiry.",
      `Concerns: ${selected.join("; ")}`,
      note ? `Note: ${note}` : "Note: (none)",
      "Contact consent: yes",
    ].join("\n")

    const attribution = getLeadAttribution()

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: "",
          lastName: "",
          email: workEmail,
          company: organisation,
          service: `AI readiness check: ${selected.join(", ")}`,
          message,
          website: String(fd.get("website") || ""),
          formStartTime,
          turnstileToken: token,
          source: "healthcare-contact",
          dataAcknowledged: true,
          sourcePage: window.location.pathname,
          landingPage: attribution.landingPage,
          referrer: attribution.referrer,
          utmSource: attribution.utmSource,
          utmMedium: attribution.utmMedium,
          utmCampaign: attribution.utmCampaign,
        }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || "Something went wrong. Please try again.")
      }
      trackEvent("generate_lead", { site: "healthcare", lead_type: "healthcare_ai_readiness" })
      router.push("/thank-you?type=healthcare_ai_readiness")
    } catch (err) {
      setErrorMsg((err as Error).message)
      setStatus("error")
    }
  }

  return (
    <form onSubmit={onSubmit} onFocusCapture={onFirstInteract} className="space-y-5" aria-busy={status === "loading"}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="readiness-organisation" className={labelCls}>Organisation *</label>
          <input id="readiness-organisation" name="organisation" required autoComplete="organization" maxLength={150} className={fieldCls} />
        </div>
        <div>
          <label htmlFor="readiness-email" className={labelCls}>Work email *</label>
          <input id="readiness-email" name="email" type="email" required autoComplete="email" maxLength={320} className={fieldCls} placeholder="you@organisation.com" />
        </div>
      </div>

      <fieldset>
        <legend className={labelCls}>What should the check look at? *</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {concernOptions.map((concern) => {
            const selected = concerns.includes(concern)
            return (
              <button
                key={concern}
                type="button"
                aria-pressed={selected}
                onClick={() => toggleConcern(concern)}
                className={`rounded-full border px-3.5 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 ${
                  selected
                    ? "border-teal-600 bg-teal-600 text-white"
                    : "border-border bg-background text-foreground hover:border-teal-600/40"
                }`}
              >
                {concern}
              </button>
            )
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="readiness-note" className={labelCls}>Note</label>
        <textarea
          id="readiness-note"
          name="note"
          rows={5}
          maxLength={2000}
          className={fieldCls}
          placeholder="The tool, the workflow, or the decision you need. Do not include patient information."
        />
      </div>

      <label className="flex items-start gap-3 rounded-xl border border-border bg-muted/30 p-4 text-sm text-muted-foreground">
        <input type="checkbox" name="contactConsent" value="yes" required className="mt-1 h-4 w-4 rounded border-border text-teal-600 focus:ring-teal-500" />
        <span>I agree that Ayothedoc may email me about this enquiry. This form is not a request for medical care. *</span>
      </label>

      <label className="flex items-start gap-3 rounded-xl border border-border bg-muted/30 p-4 text-sm text-muted-foreground">
        <input type="checkbox" name="dataAcknowledged" value="yes" required className="mt-1 h-4 w-4 rounded border-border text-teal-600 focus:ring-teal-500" />
        <span>I confirm that this message contains no patient-identifiable data, credentials or other sensitive personal information. *</span>
      </label>

      <Turnstile onToken={setToken} />

      <p role="status" aria-live="polite" className="sr-only">
        {status === "loading" ? "Sending your enquiry." : ""}
      </p>
      {status === "error" ? (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {errorMsg.replace(/[.!?]\s*$/, "")}. You can email{" "}
          <a href={mailtoHref} className="underline underline-offset-2">{email}</a> instead.
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center rounded-full bg-teal-600 px-7 py-3 text-sm font-medium text-white hover:bg-teal-700 disabled:opacity-60 transition-colors"
        >
          {status === "loading" ? "Sending…" : "Request the readiness check"}
        </button>
        <a href={`mailto:${email}`} className="text-sm text-muted-foreground underline underline-offset-2 hover:text-foreground">
          Or email {email}
        </a>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        A person reads the enquiry and replies by email. Please keep patient information out of the message. See the{" "}
        <a href="/privacy" className="underline underline-offset-2 hover:text-foreground">privacy policy</a>.
      </p>
    </form>
  )
}

function buildMailto(organisation: string, workEmail: string, concerns: string[], note: string) {
  const body = [
    `Organisation: ${organisation}`,
    `Work email: ${workEmail}`,
    `Concerns: ${concerns.join(", ")}`,
    note ? `Note: ${note}` : "",
    "",
    "Please do not include patient-identifiable information.",
  ]
    .filter(Boolean)
    .join("\n")
  return `mailto:${sites.healthcare.contactEmail}?subject=${encodeURIComponent("AI readiness check")}&body=${encodeURIComponent(body)}`
}
