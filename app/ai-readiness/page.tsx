import Link from "next/link"
import { AttemptCards } from "@/components/healthcare/ai-readiness/attempt-cards"
import { CareTabs } from "@/components/healthcare/ai-readiness/care-tabs"
import { IncidentTicker } from "@/components/healthcare/ai-readiness/incident-ticker"
import { ReadinessForm } from "@/components/healthcare/ai-readiness/readiness-form"
import { RegulatoryClock } from "@/components/healthcare/ai-readiness/regulatory-clock"
import { SelfCheck } from "@/components/healthcare/ai-readiness/self-check"
import { SourceList } from "@/components/healthcare/ai-readiness/source-cite"
import { HealthcareFooter } from "@/components/healthcare/healthcare-footer"
import { HealthcareHeader } from "@/components/healthcare/healthcare-header"
import { Breadcrumbs, Eyebrow } from "@/components/healthcare/ui"
import {
  FIGURES_CHECKED_ON_LABEL,
  cases,
  deliverables,
  faqs,
  illustrationRows,
  limits,
  sourceCatalogue,
  stats,
  workSteps,
} from "@/lib/ai-readiness-content"
import { buildMetadata } from "@/lib/seo"
import { sites } from "@/lib/site-config"
import { faqPageJsonLd } from "@/lib/structured-data"

export const metadata = buildMetadata({
  site: "healthcare",
  path: "/ai-readiness",
  title: "Safe AI for clinics and healthtech teams | Ayothedoc",
  description:
    "A two-week AI readiness check for clinics and healthtech teams: inventory, shadow AI, human oversight, DPIA starter, vendor terms, and AI Act and MDR classification.",
})

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI readiness check for clinics and healthtech teams",
  description:
    "A two-week check of the AI tools a clinic or healthtech team already uses, covering inventory, risk, classification, a DPIA starter, a staff policy and a leadership call.",
  url: `${sites.healthcare.url}/ai-readiness`,
  provider: { "@id": `${sites.healthcare.url}/#organization` },
  areaServed: "Worldwide",
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Clinics, healthtech teams and healthcare organisations",
  },
}

export default function AiReadinessPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd([...faqs])) }} />
      <HealthcareHeader />

      <main id="main-content" tabIndex={-1}>
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "AI readiness" }]} />
            <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <Eyebrow>Clinics and healthtech teams</Eyebrow>
                <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                  AI that is safe to use with patients has a control in front of it
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  Ayothedoc helps clinics and healthtech teams see which AI is already in use, which of it can touch health data, and which control should stop the unsafe path. The first piece of work is a two-week readiness check.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#enquiry"
                    className="inline-flex items-center justify-center rounded-full bg-teal-600 px-6 py-3 text-sm font-medium text-white hover:bg-teal-700"
                  >
                    Request the two-week check
                  </a>
                  <a
                    href="#clock"
                    className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground hover:bg-muted"
                  >
                    See the regulatory clock
                  </a>
                </div>
                <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  Ayothedoc is led by Ayokunle Ademola-John, a technical project manager and agentic AI practitioner based in Vilnius. Healthcare credentials include an MD (2018) and an MPH completed in 2026.{" "}
                  <Link href="/about" className="text-teal-700 underline underline-offset-2 hover:text-foreground dark:text-teal-400">
                    About the practice
                  </Link>
                  .
                </p>
              </div>
              <AttemptCards />
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-muted/30" aria-labelledby="ticker-heading">
          <div className="mx-auto max-w-6xl px-6 pt-14 lg:px-8">
            <Eyebrow>In recent months</Eyebrow>
            <h2 id="ticker-heading" className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
              Enforcement and incidents involving health data
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Each line is a public decision. The cards above are examples of controls. These are not.
            </p>
          </div>
          <div className="mt-8 pb-14">
            <IncidentTicker />
          </div>
        </section>

        <section className="border-b border-border" aria-labelledby="stats-heading">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <Eyebrow>What the latest data shows</Eyebrow>
            <h2 id="stats-heading" className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight">
              Four figures, each with the page it came from
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {stats.map((stat) => (
                <article key={stat.figure} className="rounded-2xl border border-border bg-card p-6 sm:p-7">
                  <p className="text-4xl font-semibold tracking-tight text-teal-700 dark:text-teal-400 sm:text-5xl">{stat.figure}</p>
                  <h3 className="mt-4 text-lg font-medium leading-snug text-foreground">{stat.label}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{stat.detail}</p>
                  <SourceList sources={stat.sourceList} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-muted/30" aria-labelledby="cases-heading">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <Eyebrow>It has already happened</Eyebrow>
            <h2 id="cases-heading" className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight">
              Sourced cases from Lithuania and the EU
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              These are published decisions about health data. They are not Ayothedoc clients, and they are not evidence that the same facts exist in your organisation.
            </p>
            <div className="mt-10 grid gap-5">
              {cases.map((item) => (
                <article key={item.title} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700 dark:text-teal-400">{item.place}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  <SourceList sources={item.sourceList} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="clock" className="border-b border-border scroll-mt-24" aria-labelledby="clock-heading">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <Eyebrow>The clock is already running</Eyebrow>
            <h2 id="clock-heading" className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight">
              AI Act, MDR, IVDR, GDPR, EHDS and NIS2
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              The Digital Omnibus on AI is adopted. Regulation (EU) 2026/1744 entered into force on 27 July 2026 and moved the high-risk application dates. It did not repeal the duties that already apply. Days left are calculated when this page loads.
            </p>
            <RegulatoryClock />
          </div>
        </section>

        <section className="border-b border-border bg-muted/30" aria-labelledby="care-heading">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <Eyebrow>What we look after</Eyebrow>
            <h2 id="care-heading" className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight">
              Six places a clinic AI programme usually leaks
            </h2>
            <CareTabs />
          </div>
        </section>

        <section className="border-b border-border" aria-labelledby="deliverables-heading">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <Eyebrow>The first two weeks</Eyebrow>
            <h2 id="deliverables-heading" className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight">
              What the readiness check hands you
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Six deliverables. None of them is a certificate, a CE mark or a signed legal opinion. If the next decision is one defined use case, the{" "}
              <Link href="/healthcare-ai-pilot-readiness" className="text-teal-700 underline underline-offset-2 dark:text-teal-400">
                Pilot Readiness Sprint
              </Link>{" "}
              is the separate, shorter engagement.
            </p>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {deliverables.map((item, index) => (
                <li key={item.title} className="rounded-2xl border border-border bg-card p-6">
                  <p className="text-xs font-semibold tabular-nums text-teal-700 dark:text-teal-400">0{index + 1}</p>
                  <h3 className="mt-3 font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-b border-border bg-muted/30" aria-labelledby="illustration-heading">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <Eyebrow>Illustration only</Eyebrow>
            <h2 id="illustration-heading" className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight">
              An example before-and-after report
            </h2>
            <p className="mt-4 max-w-2xl rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm leading-relaxed text-foreground">
              This is an illustration of the shape of a report. It is not a client, not a real clinic, and not a result we are claiming.
            </p>
            <div className="mt-8 grid gap-4">
              {illustrationRows.map((row) => (
                <article key={row.topic} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <h3 className="font-semibold text-foreground">{row.topic}</h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-foreground">Before</span>
                      {row.before}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-teal-700 dark:text-teal-400">After the check</span>
                      {row.after}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border" aria-labelledby="work-heading">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <Eyebrow>How we work</Eyebrow>
            <h2 id="work-heading" className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight">
              Check, then safe deployment, then oversight
            </h2>
            <ol className="mt-10 grid gap-5 lg:grid-cols-3">
              {workSteps.map((step) => (
                <li key={step.step} className="rounded-2xl border border-border bg-card p-6">
                  <p className="text-sm font-semibold tabular-nums text-teal-700 dark:text-teal-400">{step.step}</p>
                  <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-b border-border bg-muted/30" aria-labelledby="check-heading">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <Eyebrow>Five questions</Eyebrow>
            <h2 id="check-heading" className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight">
              A self-check that stays in the browser
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Score one point for each “yes”. The answers are not sent with the form below.
            </p>
            <div className="mt-10">
              <SelfCheck />
            </div>
          </div>
        </section>

        <section className="border-b border-border" aria-labelledby="limits-heading">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <Eyebrow>What we do not do</Eyebrow>
            <h2 id="limits-heading" className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight">
              The boundaries of this work
            </h2>
            <ul className="mt-8 grid gap-3">
              {limits.map((item) => (
                <li key={item} className="rounded-xl border border-border bg-card px-5 py-4 text-sm leading-relaxed text-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-border bg-muted/30" aria-labelledby="faq-heading">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="faq-heading" className="mt-3 text-3xl font-semibold tracking-tight">Questions worth answering before you write</h2>
            <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card">
              {faqs.map((item) => (
                <details key={item.question} className="group px-5 py-4 sm:px-6">
                  <summary className="cursor-pointer list-none text-base font-medium text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 [&::-webkit-details-marker]:hidden">
                    <span className="flex items-start justify-between gap-4">
                      {item.question}
                      <span aria-hidden="true" className="text-muted-foreground group-open:rotate-45 transition-transform">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="enquiry" className="scroll-mt-24" aria-labelledby="enquiry-heading">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div>
                <Eyebrow>Talk to a person</Eyebrow>
                <h2 id="enquiry-heading" className="mt-3 text-3xl font-semibold tracking-tight">Request the two-week check</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Tell us the organisation and what you are worried about. A person replies by email. Do not include patient information. If you would rather not use the form, write to {sites.healthcare.contactEmail}.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                <ReadinessForm />
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-muted/30" aria-labelledby="sources-heading">
          <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
            <h2 id="sources-heading" className="text-sm font-semibold text-foreground">Sources checked on {FIGURES_CHECKED_ON_LABEL}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Figures, dates, cases and descriptions of the law on this page come from public sources and were checked on {FIGURES_CHECKED_ON_LABEL}. If a number is not linked here, it is not on the page.
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {sourceCatalogue.map((source) => (
                <li key={source.id} className="text-sm text-muted-foreground">
                  <a href={source.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">
                    {source.name}
                  </a>
                  <span> · {source.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <HealthcareFooter />
    </div>
  )
}
