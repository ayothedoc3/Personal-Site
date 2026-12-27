import Link from "next/link"
import type { CSSProperties, ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { HealthcareHeader } from "./healthcare-header"
import { HealthcareFooter } from "./healthcare-footer"
import {
  audiences,
  healthcareFaqs,
  methodSteps,
  pillars,
  primaryCta,
  sprintDeliverables,
} from "@/lib/healthcare-content"
import { verifiedCaseStudies } from "@/lib/case-studies"
import { faqPageJsonLd } from "@/lib/structured-data"
import { TrackedLink } from "@/components/tracked-link"
import { Reveal } from "@/components/motion/reveal"
import motion from "@/components/motion/reveal.module.css"
import { HealthcareArtDefs, ServiceScreen, SpotArt, type SpotId } from "./visuals"

const AUDIENCE_ART: Record<string, SpotId> = {
  "healthtech-startups": "rocket",
  "healthcare-organisations": "hospital",
  "medtech-robotics-companies": "device",
  "africa-market-entry": "globe",
}

const problems = [
  "AI ideas with no use-case priority",
  "Workflows and owners left undefined",
  "Data and integrations not ready",
  "Human review added too late",
  "Demos mistaken for production systems",
  "Evaluation criteria missing",
  "Failure paths not designed",
  "No monitoring or adoption plan",
]

const differentiators = [
  "Healthcare workflow context",
  "Public-health systems thinking",
  "Agentic AI delivery",
  "Product and technical project leadership",
  "Human-oversight design",
  "Rapid, testable prototyping",
]

const sprintFacts = [
  "One defined use case",
  "Seven-part decision pack",
  "Five-business-day target after complete kickoff inputs",
  "Scope-completion commitment on agreed deliverables",
]

// Pastel chip colours, cycled across cards: peach, butter, sky, lilac, pink.
const PASTELS = ["#FFE1D2", "#FFEDB5", "#D9E8FF", "#E9E0FF", "#FFD9E6"]
const pastel = (i: number) => PASTELS[i % PASTELS.length]

const SECTION = "mx-auto max-w-[1208px] px-6"
const H2 = "text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-tight text-balance"
const EYEBROW = "text-[13px] font-semibold uppercase tracking-[0.12em]"
const CARD = "rounded-3xl border border-[#EADFD3] bg-white"
const PRIMARY =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#1D1B3A] px-7 text-base font-semibold text-white transition-transform duration-200 hover:scale-[1.03]"

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties

function Tick({ style }: { style?: CSSProperties }) {
  return (
    <span
      style={style}
      className={`${motion.tick} grid h-[26px] w-[26px] flex-none place-items-center rounded-full bg-[#1D1B3A]`}
      aria-hidden
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M3 7.5l2.6 2.6L11 4.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

function Eyebrow({ children, tone = "accent" }: { children: ReactNode; tone?: "accent" | "muted" }) {
  return <div className={`${EYEBROW} ${tone === "accent" ? "text-[#B93A1E]" : "text-[#55536E]"}`}>{children}</div>
}

export function HealthcareHome() {
  const work = verifiedCaseStudies()
  return (
    <div className="min-h-screen bg-[#FFFBF5] text-[#1D1B3A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(healthcareFaqs)) }}
      />
      <HealthcareArtDefs />
      <HealthcareHeader />

      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section
          className="-mt-[69px] pt-[69px]"
          style={{ background: "linear-gradient(120deg,#FFE9DC,#FFF1D6 38%,#EFE6FF 72%,#DDEBFF)" }}
        >
          <div className={`${SECTION} flex flex-wrap items-center gap-x-14 gap-y-12 pb-20 pt-14 lg:pb-24 lg:pt-20`}>
            <div className="min-w-0 flex-[1_1_480px]">
              <Eyebrow>Healthcare AI design and implementation</Eyebrow>
              <h1 className="mt-5 text-[clamp(2.5rem,5.6vw,4.5rem)] font-bold leading-[1.02] tracking-tight text-balance">
                Practical AI systems for real healthcare workflows
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#3D3B57] sm:text-xl">
                Ayothedoc helps healthtech teams and healthcare organisations choose, design, prototype and implement
                focused AI workflows with human oversight, privacy and clear acceptance criteria.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <TrackedLink
                  href={primaryCta.href}
                  eventParams={{ site: "healthcare", cta: "home_hero_project", destination: primaryCta.href }}
                  className={PRIMARY}
                >
                  {primaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </TrackedLink>
                <Link href="/method" className="font-semibold text-[#1D1B3A] underline-offset-4 hover:underline">
                  See the method
                </Link>
              </div>
            </div>

            {/* Animated decision pack */}
            <Reveal className="min-w-0 flex-[1_1_400px]">
              <div className={`${CARD} p-6 shadow-2xl shadow-[#1D1B3A]/10 sm:p-7`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Eyebrow tone="muted">Pilot Readiness Sprint</Eyebrow>
                    <div className="mt-1 text-xl font-bold">Your decision pack</div>
                  </div>
                  <span className="flex-none whitespace-nowrap rounded-full bg-[#FFE1D2] px-3 py-1 text-sm font-semibold text-[#B93A1E]">
                    7 outputs
                  </span>
                </div>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {sprintDeliverables.map((item, i) => (
                    <li
                      key={item}
                      style={delay(0.2 + i * 0.28)}
                      className={`${motion.step} flex items-center gap-3 rounded-2xl bg-[#FBF7F1] px-4 py-3 text-[15px] font-medium`}
                    >
                      <Tick style={delay(0.35 + i * 0.28)} />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-[#EADFD3] pt-4 text-sm text-[#55536E]">
                  Five-business-day target after complete kickoff inputs.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Founder, shown early beside his credentials */}
        <section className={`${SECTION} -mt-8 relative`}>
          <div className={`${CARD} flex flex-wrap items-center gap-x-6 gap-y-4 px-6 py-5 shadow-xl shadow-[#1D1B3A]/5 sm:px-8`}>
            <img
              src="/ayo.png"
              alt="Ayokunle Ademola-John"
              width={72}
              height={72}
              className="h-[72px] w-[72px] flex-none rounded-full bg-[#FFE1D2] object-cover object-top"
            />
            <div className="min-w-0 flex-[1_1_260px]">
              <div className="text-lg font-bold leading-tight">Ayokunle Ademola-John</div>
              <div className="mt-0.5 text-[15px] text-[#55536E]">
                Founder. A medical doctor and agentic AI practitioner, based in Vilnius.
              </div>
            </div>
            <ul className="flex flex-wrap gap-2">
              {["MD, 2018", "MPH, 2026", "Agentic AI delivery"].map((c) => (
                <li key={c} className="rounded-full bg-[#F3EEFF] px-3.5 py-1.5 text-sm font-semibold">
                  {c}
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 font-semibold text-[#B93A1E] underline-offset-4 hover:underline"
            >
              About <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>

        {/* Audiences */}
        <section className={`${SECTION} py-20 lg:py-24`}>
          <h2 className={`${H2} max-w-3xl`}>Built for teams putting AI into healthcare products and operations</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a) => (
              <Link
                key={a.slug}
                href={`/who-we-help/${a.slug}`}
                className={`${CARD} group flex flex-col p-6 transition-transform duration-200 hover:-translate-y-1`}
              >
                <SpotArt id={AUDIENCE_ART[a.slug]} className="h-20 w-20" />
                <h3 className="mt-4 text-lg font-bold">{a.title}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[#55536E]">{a.blurb}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B93A1E]">
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Problem */}
        <section className="bg-[#F3EEFF]">
          <div className={`${SECTION} py-20 lg:py-24`}>
            <div className="max-w-3xl">
              <h2 className={H2}>Healthcare AI fails when the workflow is treated as an afterthought</h2>
              <p className="mt-5 text-lg leading-relaxed text-[#3D3B57]">
                A capable model is not a complete system. Useful healthcare AI also needs the right problem, data path,
                integrations, review points, failure handling and evidence.
              </p>
            </div>
            <Reveal>
              <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {problems.map((p, i) => (
                  <li
                    key={p}
                    style={delay(i * 0.08)}
                    className={`${motion.step} flex items-center gap-3 rounded-2xl border border-[#E0D6F5] bg-white px-4 py-4 text-[15px] font-medium`}
                  >
                    <span className="h-5 w-5 flex-none rounded-full border-2 border-[#C9C6DA]" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Flagship entry offer */}
        <section className={`${SECTION} py-20 lg:py-24`}>
          <div className={`${CARD} grid gap-10 p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:p-12`}>
            <div>
              <Eyebrow>Focused entry engagement</Eyebrow>
              <h2 className={`${H2} mt-4`}>Healthcare AI Pilot Readiness Sprint</h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#55536E]">
                Turn one healthcare AI use case into a decision-ready pilot plan with the workflow, data needs, human
                oversight, risks, evaluation criteria and implementation path made explicit.
              </p>
              <TrackedLink
                href="/healthcare-ai-pilot-readiness"
                eventParams={{
                  site: "healthcare",
                  cta: "home_readiness_sprint",
                  destination: "/healthcare-ai-pilot-readiness",
                }}
                className={`${PRIMARY} mt-8`}
              >
                Review the complete sprint
                <ArrowRight className="h-4 w-4" aria-hidden />
              </TrackedLink>
            </div>
            <ul className="grid gap-3">
              {sprintFacts.map((item, i) => (
                <li
                  key={item}
                  className="flex items-center gap-4 rounded-2xl px-5 py-4 text-[15px] font-semibold"
                  style={{ background: pastel(i) }}
                >
                  <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-white text-sm font-bold">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Service pillars */}
        <section className="bg-[#FFF4E6]">
          <div className={`${SECTION} py-20 lg:py-24`}>
            <Eyebrow>Solutions</Eyebrow>
            <h2 className={`${H2} mt-4`}>Four healthcare AI services</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {pillars.map((p) => (
                <Link
                  key={p.slug}
                  href={`/solutions/${p.slug}`}
                  className={`${CARD} group flex flex-col p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-7`}
                >
                  <Reveal className="flex min-h-[188px] flex-col justify-center rounded-2xl bg-[#FBF7F1] p-4 sm:p-5">
                    <ServiceScreen slug={p.slug} />
                  </Reveal>
                  <span className="mt-6 flex items-start justify-between gap-4">
                    <h3 className="text-xl font-bold">{p.title}</h3>
                    <ArrowRight
                      className="mt-1 h-5 w-5 flex-none text-[#55536E] transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                  <span className="mt-2 block text-[15px] leading-relaxed text-[#55536E]">{p.positioning}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Method preview */}
        <section className={`${SECTION} py-20 lg:py-24`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Method</Eyebrow>
              <h2 className={`${H2} mt-4`}>From healthcare need to evaluated AI workflow</h2>
            </div>
            <Link href="/method" className="font-semibold text-[#B93A1E] underline-offset-4 hover:underline">
              See the full method
            </Link>
          </div>
          <Reveal className="relative mt-12">
            <div
              className={`${motion.line} absolute left-0 right-0 top-6 hidden h-0.5 bg-[#1D1B3A]/15 lg:block`}
              aria-hidden
            />
            <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {methodSteps.map((s, i) => (
                <li key={s.n} style={delay(0.15 + i * 0.25)} className={motion.step}>
                  <span
                    className="grid h-12 w-12 place-items-center rounded-full border-4 border-[#FFFBF5] text-lg font-bold"
                    style={{ background: pastel(i) }}
                  >
                    {s.n}
                  </span>
                  <h3 className="mt-4 flex items-center gap-2 text-lg font-bold">
                    {s.title}
                    <s.icon className="h-4 w-4 text-[#55536E]" aria-hidden />
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#55536E]">{s.points[0]}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        {/* Explainer video */}
        <section className={`${SECTION} flex flex-wrap items-center gap-x-16 gap-y-10 pb-20 lg:pb-24`}>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
            <Eyebrow>Watch it in 43 seconds</Eyebrow>
            <h2 className={H2}>Where AI helps in a clinic, and where it stays out.</h2>
            <p className="text-[19px] leading-relaxed text-[#55536E]">
              Ada, our AI presenter, covers the paperwork AI can draft, the decisions that stay with clinicians,
              why identifiers come out first, and the three things to write down before a pilot.
            </p>
            <Link
              href="/healthcare-ai-pilot-readiness"
              className="inline-flex items-center gap-1.5 font-semibold text-[#B93A1E] underline-offset-4 hover:underline"
            >
              See the Pilot Readiness Sprint <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <p className="text-sm text-[#55536E]">
              Ada is an AI-generated presenter. The patient details shown are invented examples. This video is
              general information, not medical advice.
            </p>
          </div>
          <div className="mx-auto w-full max-w-[320px] flex-none overflow-hidden rounded-[32px] border-4 border-[#1D1B3A] bg-[#1D1B3A] shadow-2xl shadow-[#1D1B3A]/20">
            <video
              controls
              playsInline
              preload="none"
              poster="/videos/ai-in-a-clinic-poster.jpg"
              className="block aspect-[9/16] w-full"
              aria-label="Explainer video: where AI helps in a clinic and where it stays out"
            >
              <source src="/videos/ai-in-a-clinic.mp4" type="video/mp4" />
            </video>
          </div>
        </section>

        {/* On-device tool teaser */}
        <section className={`${SECTION} pb-20 lg:pb-24`}>
          <Link
            href="/tools/de-identify"
            className="group flex flex-col gap-6 rounded-3xl bg-[#E3EEFF] p-8 transition-transform duration-200 hover:-translate-y-1 sm:flex-row sm:items-center sm:justify-between lg:p-10"
          >
            <div>
              <Eyebrow tone="muted">Try it</Eyebrow>
              <h2 className="mt-2 text-2xl font-bold tracking-tight">On-device clinical de-identification demo</h2>
              <p className="mt-3 max-w-xl leading-relaxed text-[#3D3B57]">
                Paste clinical text and review common identifiers masked entirely in your browser. The pasted text is
                not uploaded.
              </p>
            </div>
            <span className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 font-semibold">
              Open the demo <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </Link>
        </section>

        {/* Differentiation and founder */}
        <section className="bg-[#F3EEFF]">
          <div className={`${SECTION} grid gap-12 py-20 lg:grid-cols-2 lg:items-center lg:py-24`}>
            <div>
              <h2 className={H2}>Healthcare context combined with hands-on AI delivery</h2>
              <p className="mt-5 text-lg leading-relaxed text-[#3D3B57]">
                Ayothedoc connects healthcare workflow understanding, public-health thinking, agentic AI and technical
                project delivery. The goal is not an AI slide deck. It is a system or plan your team can inspect, test
                and move forward responsibly.
              </p>
              <ul className="mt-8 flex flex-wrap gap-2.5">
                {differentiators.map((d) => (
                  <li key={d} className="rounded-full border border-[#E0D6F5] bg-white px-4 py-2 text-sm font-semibold">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${CARD} p-8`}>
              <div className="flex items-center gap-5">
                <img
                  src="/ayo.png"
                  alt="Ayokunle Ademola-John"
                  width={96}
                  height={96}
                  className="h-24 w-24 flex-none rounded-full bg-[#FFE1D2] object-cover object-top"
                />
                <div>
                  <div className="text-xl font-bold">Ayokunle Ademola-John</div>
                  <div className="text-[#55536E]">Founder</div>
                </div>
              </div>
              <p className="mt-6 leading-relaxed text-[#3D3B57]">
                A technical project manager and agentic AI practitioner based in Vilnius. Healthcare credentials
                include an MD (2018) and an MPH completed in 2026.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-1.5 font-semibold text-[#B93A1E] underline-offset-4 hover:underline"
              >
                About Ayothedoc <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        {/* Selected work (only verified case studies are shown) */}
        {work.length > 0 ? (
          <section className={`${SECTION} py-20 lg:py-24`}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>Selected work</Eyebrow>
                <h2 className={`${H2} mt-4`}>Real prototypes and public demonstrations</h2>
              </div>
              <Link href="/case-studies" className="font-semibold text-[#B93A1E] underline-offset-4 hover:underline">
                View case studies
              </Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {work.slice(0, 3).map((w, i) => (
                <Link
                  key={w.slug}
                  href={`/case-studies/${w.slug}`}
                  className={`${CARD} p-7 transition-transform duration-200 hover:-translate-y-1`}
                >
                  <span
                    className="inline-flex rounded-full px-3 py-1 text-xs font-semibold"
                    style={{ background: pastel(i) }}
                  >
                    {w.status}
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{w.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#55536E]">{w.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {/* FAQ */}
        <section className="bg-[#FFF4E6]">
          <div className="mx-auto max-w-4xl px-6 py-20 lg:py-24">
            <Eyebrow>Frequently asked questions</Eyebrow>
            <h2 className={`${H2} mt-4`}>What a healthcare AI engagement involves</h2>
            <div className="mt-10 space-y-3">
              {healthcareFaqs.map((item) => (
                <details key={item.question} className="group rounded-2xl border border-[#EADFD3] bg-white p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <span
                      className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[#F3EEFF] text-xl leading-none transition-transform group-open:rotate-45"
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-4 leading-relaxed text-[#55536E]">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className={`${SECTION} py-20 lg:py-24`}>
          <div className="rounded-[32px] bg-[#1D1B3A] px-8 py-16 text-center text-white">
            <h2 className={`${H2} mx-auto max-w-3xl`}>Need a decision-ready plan for one healthcare AI use case?</h2>
            <div className="mt-9">
              <TrackedLink
                href="/healthcare-ai-pilot-readiness"
                eventParams={{
                  site: "healthcare",
                  cta: "home_final_readiness_sprint",
                  destination: "/healthcare-ai-pilot-readiness",
                }}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-white px-7 text-base font-semibold text-[#1D1B3A] transition-transform duration-200 hover:scale-[1.03]"
              >
                Start with the Pilot Readiness Sprint
                <ArrowRight className="h-4 w-4" aria-hidden />
              </TrackedLink>
            </div>
          </div>
        </section>
      </main>

      <HealthcareFooter />
    </div>
  )
}
