"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { AiosHeader } from "@/components/aios/aios-header"
import { AiosCharacter, AiosCharacterDefs, type CharacterId } from "@/components/aios/characters"
import { trackEvent } from "@/lib/analytics"
import { testimonials } from "@/data/testimonials"
import { faqPageJsonLd, type FaqEntry } from "@/lib/structured-data"
import { FOUNDING_SPOTS, GUARANTEE, PLANS, START, TERMS_SUMMARY, usd } from "@/lib/aios-offer"
import styles from "./aios-home.module.css"

const HOME_FAQS: FaqEntry[] = [
  {
    question: "Do AI employees replace my team?",
    answer:
      "No. They take the first replies and follow-ups that slip when people are busy, so your team can focus on sales, client delivery and decisions that need people.",
  },
  {
    question: "What happens if something breaks?",
    answer:
      "If the AI is ever unavailable, a backup reply still goes out so no lead waits. We monitor every lead, get alerted on failures and fix them, all included in your monthly plan.",
  },
  {
    question: "What do I own?",
    answer: "Your prompts, reply templates and lead data are yours. If you ever leave, we hand them over.",
  },
  {
    question: "How fast can it be live?",
    answer:
      "Email replies go live 24 to 36 hours after kickoff, once we have your access and answers. Text replies switch on once US carrier registration clears, usually 1 to 3 weeks.",
  },
  {
    question: "What does it cost?",
    answer: `Plans start at ${usd(PLANS[0].monthly)} a month plus a one-time setup fee, backed by the 60-Second Guarantee. Founding clients pay half the setup fee in return for a short case study. Email replies go live 24 to 36 hours after kickoff.`,
  },
  {
    question: "What counts as a lead?",
    answer:
      "A genuine inquiry with a valid email address that reaches us through a form or inbox we connected during setup. Each one gets its first reply within 60 seconds, day or night, and that is what the guarantee measures. Spam and test submissions are not counted.",
  },
  {
    question: "What if I want to cancel?",
    answer:
      "Plans have a 3-month minimum, then run month to month. After that you can cancel with 30 days' written notice, and we hand over your prompts, reply templates and an export of your lead data.",
  },
  {
    question: "Do I need to be technical?",
    answer: "No. You bring the business context. We handle the build, connections, monitoring and ongoing operation.",
  },
]

const LEAD_TEAM: { id: CharacterId; tag: string; tint: string; body: string }[] = [
  { id: "lr", tag: "Starter", tint: "#FFE4D9", body: "Replies to every new lead by email in under 60 seconds, in your voice, with your booking link." },
  { id: "rp", tag: "Starter", tint: "#FFF0C2", body: "Alerts you the moment a lead arrives, shows the reply that went out, and sends a monthly response-time report." },
  { id: "fr", tag: "Full team", tint: "#DCEAFF", body: "Runs a 5-day follow-up sequence that stops the moment the lead books or texts back." },
  { id: "tr", tag: "Full team", tint: "#E9E0FF", body: "Texts US leads who opt in on your form, so they hear from you on the channel they check first." },
  { id: "cc", tag: "Full team", tint: "#FFE0EC", body: "Logs every lead and every reply to your CRM. HubSpot is built in, others are added during setup." },
]

const CHARACTER_NAMES: Record<CharacterId, string> = {
  lr: "Lead Responder",
  rp: "Reporter",
  fr: "Follow-up Rep",
  tr: "Text Responder",
  cc: "CRM Clerk",
}

const MORE_ROLES: { name: string; body: string }[] = [
  { name: "Social Media Manager", body: "Plans, writes and schedules posts for your channels." },
  { name: "SEO Specialist", body: "Finds the searches worth ranking for and drafts pages to match." },
  { name: "Sales Manager", body: "Keeps your pipeline moving and chases stalled deals." },
  { name: "Growth Coach", body: "Reviews your numbers each week and suggests the next move." },
  { name: "Website Builder", body: "Makes edits and new pages on your site when you ask." },
  { name: "Copywriter", body: "Writes ads, emails and web copy in your voice." },
  { name: "Data Analyst", body: "Turns your sales and marketing data into a plain weekly summary." },
  { name: "Recruiter", body: "Screens applicants and schedules interviews." },
  { name: "Executive Assistant", body: "Manages your inbox, calendar and reminders." },
  { name: "Business Strategist", body: "Researches competitors and markets before your next decision." },
  { name: "Email Marketer", body: "Builds and sends campaigns and newsletters to your list." },
  { name: "Customer Support", body: "Answers customer questions and hands the hard ones to you." },
]

const COMPARISON: { row: string; diy: string; aios: string }[] = [
  { row: "Setup", diy: "You configure it yourself", aios: "We build it for you in 24 to 36 hours" },
  { row: "Your tools", diy: "You connect each one", aios: "We connect your form, inbox and CRM" },
  { row: "Your voice", diy: "You write and adjust the prompts", aios: "We tune it to sound like you" },
  { row: "When it breaks", diy: "You find and fix the problem", aios: "We monitor it and fix it, with a backup reply so no lead waits" },
  { row: "Guarantee", diy: "Depends on the app", aios: "60-second reply guarantee, or your setup fee back" },
  { row: "Price", diy: "Low monthly subscription", aios: `From ${usd(PLANS[0].monthly)} a month plus setup` },
]

const TEAM_SIZE: Record<string, string> = { engine: "2 employees", pro: "5 employees" }

const H2 = "text-[clamp(30px,3.6vw,46px)] font-bold leading-[1.1] tracking-[-0.02em]"
const EYEBROW = "text-[13px] font-semibold uppercase tracking-[0.12em]"
const WRAP = "mx-auto max-w-[1208px] px-6"

function delay(seconds: number): CSSProperties {
  return { "--d": `${seconds}s` } as CSSProperties
}

/** Plays its children's entrance once when scrolled into view. Still and fully
 *  visible without JS or when the visitor prefers reduced motion. */
function Animated({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<"idle" | "armed" | "live">("idle")

  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return
    setState("armed")
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("live")
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const stateClass = state === "armed" ? styles.armed : state === "live" ? `${styles.armed} ${styles.live}` : ""
  return (
    <div ref={ref} className={`${stateClass} ${className}`}>
      {children}
    </div>
  )
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className={className}>
      <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Tick({ style }: { style?: CSSProperties }) {
  return (
    <span
      style={style}
      className={`${styles.tick} flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full bg-[#1D1B3A]`}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M3 7.5l2.6 2.6L11 4.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

function FitCallButton({ cta, label = "Book a 15-minute fit call", tone = "dark" }: { cta: string; label?: string; tone?: "dark" | "coral" }) {
  const colors = tone === "dark" ? "bg-[#1D1B3A] text-white" : "bg-[#FF6A4D] text-[#1D1B3A]"
  return (
    <Link
      href="/contact"
      onClick={() => trackEvent("cta_click", { cta, destination: "/contact" })}
      className={`inline-flex min-h-[56px] items-center gap-3 rounded-full px-7 text-[17px] font-semibold transition-transform duration-200 hover:scale-[1.03] ${colors}`}
    >
      {label}
      <Arrow />
    </Link>
  )
}

const FEATURED_ROLE_NAMES = [
  "Social Media Manager",
  "SEO Specialist",
  "Sales Manager",
  "Executive Assistant",
  "Customer Support",
  "Copywriter",
]
const FEATURED_ROLES = FEATURED_ROLE_NAMES.map((name) => {
  const role = MORE_ROLES.find((r) => r.name === name)
  if (!role) throw new Error(`Unknown featured role "${name}"`)
  return role
})
const OTHER_ROLES = MORE_ROLES.filter((r) => !FEATURED_ROLE_NAMES.includes(r.name))

const ROLE_GRID = "grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4"

const roleCard = (role: { name: string; body: string }) => (
  <div key={role.name} className="flex flex-col gap-2 rounded-[18px] border border-[#E4DAFA] bg-white p-5">
    <h3 className="text-[19px] font-semibold">{role.name}</h3>
    <p className="text-[15px] text-[#55536E]">{role.body}</p>
  </div>
)

export default function Home() {
  const carouselRef = useRef<HTMLDivElement>(null)
  const scrollCarousel = (direction: 1 | -1) => {
    carouselRef.current?.scrollBy({ left: direction * 340, behavior: "auto" })
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FFFBF5] text-[#1D1B3A]" style={{ colorScheme: "light" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(HOME_FAQS)) }} />
      <AiosCharacterDefs />
      <AiosHeader />

      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* Hero. Pulled up under the sticky header so the gradient sits behind it. */}
        <section className="-mt-[69px] bg-[linear-gradient(120deg,#FFE9DC_0%,#FFF1D6_38%,#EFE6FF_72%,#DDEBFF_100%)] pt-[69px]">
          <div className={`${WRAP} flex flex-col items-center pt-9`}>
            <div className="flex min-w-0 max-w-[960px] flex-col items-center gap-5 text-center">
              <div className={`${EYEBROW} text-[#B93A1E]`}>Managed AI employees for business owners</div>
              <h1 className="text-[clamp(36px,4.6vw,56px)] font-bold leading-[1.04] tracking-[-0.03em] text-balance">
                Your AI employee answers every lead in under 60 seconds.
              </h1>
              <p className="max-w-[640px] text-lg text-[#55536E] sm:text-xl">
                We build your AI employees, connect them to the tools you already use, and keep them running. You never
                open a prompt box.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                <FitCallButton cta="home_hero_start" />
                <Link
                  href="/demo"
                  onClick={() => trackEvent("cta_click", { cta: "home_hero_demo", destination: "/demo" })}
                  className="flex min-h-11 items-center font-semibold text-[#1D1B3A] underline decoration-[#1D1B3A]/30 underline-offset-4 hover:decoration-[#1D1B3A]"
                >
                  Send a test lead, see the reply
                </Link>
              </div>
              <p className="text-[15px] text-[#55536E]">Guaranteed for your first 30 live days, or your setup fee back.</p>
            </div>

            <div className="mt-5 flex w-full max-w-[860px] items-end justify-center">
              {LEAD_TEAM.map((member, i) => (
                <AiosCharacter
                  key={member.id}
                  id={member.id}
                  className={`${styles.float} h-auto flex-none ${i === 2 ? "w-[26%]" : i === 0 || i === 4 ? "w-[21%]" : "w-[23%]"} ${i === 0 ? "" : "-ml-[4%]"}`}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-[#EADFD3]">
          <div className={`${WRAP} flex flex-wrap items-center gap-x-9 gap-y-3 py-5 text-[15px] text-[#55536E]`}>
            <span className="font-semibold text-[#1D1B3A]">Works inside the tools you already use</span>
            <span>Gmail</span>
            <span>Slack</span>
            <span>HubSpot</span>
            <span>Notion</span>
            <span>Google Workspace</span>
            <span>Stripe</span>
          </div>
        </section>

        {/* Before and after */}
        <section className={`${WRAP} flex flex-col gap-10 py-24`}>
          <h2 className={`${H2} max-w-[760px]`}>You don&apos;t need another AI tool to babysit.</h2>
          <Animated className="flex flex-wrap items-start gap-x-10 gap-y-6">
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3">
              <div className={`${EYEBROW} text-[#55536E]`}>On your mind</div>
              {[
                "Did anyone reply to that inquiry from last night?",
                "I still haven't followed up on those three quotes.",
                "I have no idea how fast we answer leads.",
              ].map((worry) => (
                <div
                  key={worry}
                  className="flex items-center gap-4 rounded-[18px] border border-[#EADFD3] bg-white px-[22px] py-5 text-lg font-medium"
                >
                  <span className="h-[26px] w-[26px] flex-none rounded-full border-2 border-[#C9C6DA]" />
                  {worry}
                </div>
              ))}
            </div>
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3">
              <div className={`${EYEBROW} text-[#B93A1E]`}>Handled by your AI team</div>
              {(
                [
                  ["Replied to a new inquiry in under 60 seconds", "lr"],
                  ["Followed up with three leads who went quiet", "fr"],
                  ["Sent your monthly response-time report", "rp"],
                ] as [string, CharacterId][]
              ).map(([done, id], i) => (
                <div
                  key={done}
                  style={delay(0.15 + i * 0.35)}
                  className={`${styles.step} flex items-center gap-4 rounded-[18px] border border-[#EADFD3] bg-white py-3 pl-[22px] pr-4 text-lg font-medium`}
                >
                  <Tick style={delay(0.3 + i * 0.35)} />
                  <span className="min-w-0 flex-1">{done}</span>
                  <AiosCharacter id={id} decorative className="h-auto w-[46px] flex-none" />
                </div>
              ))}
            </div>
          </Animated>
          <p className="text-sm text-[#55536E]">Example activity.</p>
          <p className="max-w-[720px] text-[19px] text-[#55536E]">
            Most AI tools hand you the software and leave the setup, tuning and babysitting to you. We do all of it,
            and we stay on to keep it working.
          </p>
        </section>

        {/* Roster */}
        <section id="team" className="scroll-mt-20 bg-[#F3EEFF]">
          <div className={`${WRAP} flex flex-col gap-10 py-24`}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="flex max-w-[720px] flex-col gap-4">
                <div className={`${EYEBROW} text-[#B93A1E]`}>The team we run for you</div>
                <h2 className={H2}>Find the AI employee for the job.</h2>
                <p className="text-[19px] text-[#55536E]">
                  One team, one invoice. Start with the lead roles, which go live 24 to 36 hours after kickoff, then
                  add employees as your business needs them.
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  aria-label="Previous AI employees"
                  onClick={() => scrollCarousel(-1)}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9CFF5] bg-white text-[#1D1B3A] transition-colors hover:bg-[#1D1B3A] hover:text-white"
                >
                  <Arrow className="rotate-180" />
                </button>
                <button
                  type="button"
                  aria-label="Next AI employees"
                  onClick={() => scrollCarousel(1)}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9CFF5] bg-white text-[#1D1B3A] transition-colors hover:bg-[#1D1B3A] hover:text-white"
                >
                  <Arrow />
                </button>
              </div>
            </div>

            <div>
              <div className="mb-5 text-[22px] font-semibold">
                Your starting team <span className="text-[15px] font-medium text-[#B93A1E]">· live in 24 to 36 hours</span>
              </div>
              <div
                ref={carouselRef}
                tabIndex={0}
                role="group"
                aria-label="Your starting team of AI employees"
                className={`${styles.carousel} -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2`}
              >
                {LEAD_TEAM.map((member, i) => (
                  <article
                    key={member.id}
                    className="flex w-[300px] flex-none snap-start flex-col overflow-hidden rounded-[26px] bg-white"
                  >
                    <div className="flex h-[210px] items-end justify-center" style={{ background: member.tint }}>
                      <AiosCharacter id={member.id} decorative className="h-auto w-[150px]" />
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-6">
                      <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#55536E]">
                        AIOS-0{i + 1} · {member.tag}
                      </div>
                      <h3 className="text-2xl font-semibold">{CHARACTER_NAMES[member.id]}</h3>
                      <p className="text-[#55536E]">{member.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div id="roles" className="scroll-mt-24">
              <div className="mb-5 text-[22px] font-semibold">
                Add to your team{" "}
                <span className="text-[15px] font-medium text-[#55536E]">· any role below, scoped on your fit call</span>
              </div>
              <div className={ROLE_GRID}>{FEATURED_ROLES.map(roleCard)}</div>
              <details className="group mt-4">
                <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-[#E4DAFA] bg-white px-5 font-semibold [&::-webkit-details-marker]:hidden">
                  <span className="text-xl leading-none transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                  {OTHER_ROLES.length} more roles
                </summary>
                <div className={`${ROLE_GRID} mt-4`}>{OTHER_ROLES.map(roleCard)}</div>
              </details>
              <p className="mt-6 text-[#55536E]">
                Need a different role? Tell us the job on the fit call. If an AI employee can do it reliably, we&apos;ll
                scope it.
              </p>
            </div>
          </div>
        </section>

        {/* Explainer video */}
        <section className={`${WRAP} flex flex-wrap items-center gap-x-16 gap-y-10 pt-24`}>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
            <div className={`${EYEBROW} text-[#B93A1E]`}>Watch it in 44 seconds</div>
            <h2 className={H2}>What happens to a lead at 11:42 pm.</h2>
            <p className="text-[19px] text-[#55536E]">
              Ada, our AI content creator, walks through the two ways a late-night inquiry can go: a reply the next
              morning, or a reply in under 60 seconds.
            </p>
            <Link
              href="/demo"
              onClick={() => trackEvent("cta_click", { cta: "home_video_demo", destination: "/demo" })}
              className="font-semibold text-[#1D1B3A] underline decoration-[#1D1B3A]/30 underline-offset-4 hover:decoration-[#1D1B3A]"
            >
              Send a test lead, see the reply
            </Link>
            <p className="text-sm text-[#55536E]">Ada is an AI-generated presenter. Times shown are examples.</p>
          </div>
          <div className="mx-auto w-full max-w-[320px] flex-none overflow-hidden rounded-[32px] border-4 border-[#1D1B3A] bg-[#1D1B3A] shadow-2xl shadow-[#1D1B3A]/20">
            <video
              controls
              playsInline
              preload="none"
              poster="/videos/lead-at-1142-poster.jpg"
              className="block aspect-[9/16] w-full"
              aria-label="Explainer video: what happens to a lead at 11:42 pm"
              onPlay={() => trackEvent("video_play", { video: "lead_at_1142" })}
            >
              <source src="/videos/lead-at-1142.mp4" type="video/mp4" />
            </video>
          </div>
        </section>

        {/* Second explainer: app versus employee */}
        <section className={`${WRAP} flex flex-wrap-reverse items-center gap-x-16 gap-y-10 pt-24`}>
          <div className="mx-auto w-full max-w-[320px] flex-none overflow-hidden rounded-[32px] border-4 border-[#1D1B3A] bg-[#1D1B3A] shadow-2xl shadow-[#1D1B3A]/20">
            <video
              controls
              playsInline
              preload="none"
              poster="/videos/app-or-employee-poster.jpg"
              className="block aspect-[9/16] w-full"
              aria-label="Explainer video: an AI app or an AI employee"
              onPlay={() => trackEvent("video_play", { video: "app_or_employee" })}
            >
              <source src="/videos/app-or-employee.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
            <div className={`${EYEBROW} text-[#B93A1E]`}>Watch it in 40 seconds</div>
            <h2 className={H2}>An AI app, or an AI employee?</h2>
            <p className="text-[19px] text-[#55536E]">
              An app works when you sit down and use it. An employee has one job and is already on shift. Ada
              explains the difference, and who does the setting up.
            </p>
            <Link
              href="#team"
              onClick={() => trackEvent("cta_click", { cta: "home_video_team", destination: "#team" })}
              className="font-semibold text-[#1D1B3A] underline decoration-[#1D1B3A]/30 underline-offset-4 hover:decoration-[#1D1B3A]"
            >
              See the jobs you can hand over
            </Link>
            <p className="text-sm text-[#55536E]">Ada is an AI-generated presenter. Times shown are examples.</p>
          </div>
        </section>

        {/* A day on shift: animated example screens */}
        <section id="day" className={`${WRAP} flex scroll-mt-20 flex-col gap-10 pt-24`}>
          <div className="flex max-w-[720px] flex-col gap-3.5">
            <div className={`${EYEBROW} text-[#B93A1E]`}>A day on shift</div>
            <h2 className={H2}>What your team does while you sleep.</h2>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
            <Animated className="flex flex-col gap-4 rounded-[26px] bg-[#FFE4D9] p-[30px]">
              <div className="flex items-start justify-between gap-3">
                <div className={`${EYEBROW} text-[#55536E]`}>11:42 pm</div>
                <AiosCharacter id="lr" decorative className="-mb-2 -mr-1.5 -mt-2.5 h-auto w-[92px] flex-none" />
              </div>
              <h3 className="text-[25px] font-semibold leading-[1.15]">A new inquiry comes in.</h3>
              <p className="text-[#55536E]">
                Lead Responder replies in your voice, with your booking link, before the lead has moved on.
              </p>
              <div className="mt-auto flex flex-col gap-2 rounded-[18px] bg-white/55 p-4 text-sm">
                <div style={delay(0.2)} className={`${styles.step} max-w-[88%] self-start rounded-2xl bg-white px-3.5 py-2.5`}>
                  Hi, do you have availability next week?
                </div>
                <div
                  style={delay(1.1)}
                  className={`${styles.step} max-w-[88%] self-end rounded-2xl bg-[#1D1B3A] px-3.5 py-2.5 text-white`}
                >
                  Hi Sam, yes we do. You can pick a time here: [your booking link]
                </div>
                <div style={delay(1.7)} className={`${styles.step} self-end text-xs font-semibold text-[#55536E]`}>
                  Replied in under 60 seconds
                </div>
              </div>
            </Animated>

            <Animated className="flex flex-col gap-4 rounded-[26px] bg-[#DCEAFF] p-[30px]">
              <div className="flex items-start justify-between gap-3">
                <div className={`${EYEBROW} text-[#55536E]`}>Days 1, 3 and 5</div>
                <AiosCharacter id="fr" decorative className="-mb-2 -mr-1.5 -mt-2.5 h-auto w-[92px] flex-none" />
              </div>
              <h3 className="text-[25px] font-semibold leading-[1.15]">Three quotes have gone quiet.</h3>
              <p className="text-[#55536E]">
                Follow-up Rep checks in on a schedule and stops the moment the lead books or texts back.
              </p>
              <div className="mt-auto flex flex-wrap gap-2 rounded-[18px] bg-white/55 p-4 text-sm font-semibold">
                <span style={delay(0.2)} className={`${styles.step} rounded-full bg-[#1D1B3A] px-3.5 py-2 text-white`}>
                  Day 1 sent
                </span>
                <span style={delay(0.9)} className={`${styles.step} rounded-full bg-[#1D1B3A] px-3.5 py-2 text-white`}>
                  Day 3 sent
                </span>
                <span style={delay(1.6)} className={`${styles.step} rounded-full bg-white px-3.5 py-2`}>
                  Booked on day 4
                </span>
              </div>
            </Animated>

            <Animated className="flex flex-col gap-4 rounded-[26px] bg-[#FFF0C2] p-[30px]">
              <div className="flex items-start justify-between gap-3">
                <div className={`${EYEBROW} text-[#55536E]`}>First of the month</div>
                <AiosCharacter id="rp" decorative className="-mb-2 -mr-1.5 -mt-2.5 h-auto w-[92px] flex-none" />
              </div>
              <h3 className="text-[25px] font-semibold leading-[1.15]">Your report arrives.</h3>
              <p className="text-[#55536E]">
                Reporter shows how fast every lead was answered, so you can see the guarantee being kept.
              </p>
              <div className="mt-auto flex flex-col gap-2 rounded-[18px] bg-white/55 p-4">
                <div className="text-[13px] font-semibold text-[#55536E]">Response-time report</div>
                <div className="flex h-16 items-end gap-2" aria-hidden="true">
                  {[40, 62, 48, 80, 56, 70].map((height, i) => (
                    <span
                      key={i}
                      style={{ height: `${height}%`, ...delay(0.2 + i * 0.12) }}
                      className={`${styles.bar} flex-1 rounded-md ${i === 3 ? "bg-[#FF6A4D]" : "bg-[#1D1B3A]"}`}
                    />
                  ))}
                </div>
              </div>
            </Animated>
          </div>
          <p className="text-sm text-[#55536E]">Example activity.</p>
        </section>

        {/* How it works */}
        <section id="how" className={`${WRAP} flex scroll-mt-20 flex-col gap-10 py-24`}>
          <h2 className={H2}>On shift in 24 to 36 hours.</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
            {[
              { time: "15 minutes", title: "Fit call", body: "We check where your leads come in and whether we can help. If we can't, we say so." },
              { time: "Same day", title: "Kickoff", body: "You give us access to your form or inbox and answer a short questionnaire about your voice and offer. That starts the clock." },
              { time: "24 to 36 hours later", title: "On shift", body: "We build, test replies with you and go live. Then we monitor, fix and retune as your offer changes." },
            ].map((step) => (
              <div key={step.title} className="flex flex-col gap-2.5 rounded-[20px] border border-[#EADFD3] bg-white p-7">
                <div className={`${EYEBROW} text-[#B93A1E]`}>{step.time}</div>
                <h3 className="text-2xl font-semibold">{step.title}</h3>
                <p className="text-[#55536E]">{step.body}</p>
              </div>
            ))}
          </div>
          <p className="text-[15px] text-[#55536E]">
            The 24 to 36 hours applies to both the Starter and Full team. It covers email replies and starts once we
            have your access and answers. Text replies need US carrier registration, which takes 1 to 3 weeks.
          </p>
        </section>

        {/* Comparison */}
        <section className={`${WRAP} flex flex-col gap-8 pb-24`}>
          <h2 className={`${H2} max-w-[760px]`}>An app hands you AI employees. We hand you a managed team.</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-separate border-spacing-0 overflow-hidden rounded-[20px] border border-[#EADFD3] bg-white text-left">
              <thead>
                <tr>
                  <th scope="col" className="w-[28%] border-b border-[#F0E6DB] px-[22px] py-[18px]">
                    <span className="sr-only">Compared on</span>
                  </th>
                  <th scope="col" className={`${EYEBROW} w-[34%] border-b border-[#F0E6DB] px-[22px] py-[18px] text-[#55536E]`}>
                    Do-it-yourself AI apps
                  </th>
                  <th scope="col" className={`${EYEBROW} w-[38%] border-b border-[#F0E6DB] bg-[#FFE1D6] px-[22px] py-[18px]`}>
                    AIOS
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((line, i) => {
                  const border = i === COMPARISON.length - 1 ? "" : "border-b border-[#F0E6DB]"
                  return (
                    <tr key={line.row}>
                      <th scope="row" className={`${border} px-[22px] py-[18px] align-top font-semibold`}>
                        {line.row}
                      </th>
                      <td className={`${border} px-[22px] py-[18px] align-top text-[#55536E]`}>{line.diy}</td>
                      <td className={`${border} bg-[#FFF3EE] px-[22px] py-[18px] align-top font-medium`}>{line.aios}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="max-w-[720px] text-[#55536E]">
            If you enjoy setting up software, an app is cheaper. If you want the result without the setup, that&apos;s
            what we&apos;re for.
          </p>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-20 bg-[#E3EEFF]">
          <div className={`${WRAP} flex flex-col gap-10 py-24`}>
            <div className="flex max-w-[720px] flex-col gap-3.5">
              <h2 className={H2}>One team. Pick its size.</h2>
              <p className="text-[19px] text-[#55536E]">
                Founding clients pay half the setup fee in return for a short case study with their real numbers.{" "}
                {FOUNDING_SPOTS} founding spots.
              </p>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-start gap-6">
              {PLANS.map((plan) => {
                const dark = plan.highlight
                const muted = dark ? "text-[#C3C1DE]" : "text-[#55536E]"
                return (
                  <div
                    key={plan.id}
                    className={`flex flex-col gap-[18px] rounded-3xl p-[34px] ${dark ? "bg-[#1D1B3A] text-white" : "border border-[#EADFD3] bg-white"}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-[26px] font-semibold">{plan.name}</h3>
                      <span
                        className={`rounded-full px-3 py-1.5 text-[13px] font-semibold ${dark ? "bg-[#FF6A4D] text-[#1D1B3A]" : "bg-[#E3EEFF] text-[#1D1B3A]"}`}
                      >
                        {TEAM_SIZE[plan.id]}
                      </span>
                    </div>
                    <p className={muted}>{plan.tagline}</p>
                    <div>
                      <span className="text-5xl font-bold tracking-tight">{usd(plan.monthly)}</span>
                      <span className={muted}> / month</span>
                    </div>
                    <p className={`text-[15px] ${muted}`}>
                      {usd(plan.setup)} setup. Founding clients: {usd(plan.foundingSetup)}.
                    </p>
                    <ul className="flex list-disc flex-col gap-2 pl-5">
                      {plan.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      onClick={() => trackEvent("cta_click", { cta: `home_pricing_${plan.id}`, destination: "/contact" })}
                      className={`mt-1 flex min-h-[52px] items-center justify-center rounded-full px-6 font-semibold transition-transform duration-200 hover:scale-[1.02] ${dark ? "bg-[#FF6A4D] text-[#1D1B3A]" : "bg-[#1D1B3A] text-white"}`}
                    >
                      Book a fit call
                    </Link>
                  </div>
                )
              })}
            </div>

            <p className="py-2 text-center text-lg text-[#55536E]">
              Not ready for a plan?{" "}
              <Link
                href="/offer#start"
                onClick={() => trackEvent("cta_click", { cta: "home_pricing_start", destination: "/offer#start" })}
                className="font-semibold text-[#B93A1E] underline underline-offset-4"
              >
                {START.line}
              </Link>
            </p>

            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-3xl border border-dashed border-[#9DB4DA] bg-white px-[34px] py-7">
              <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-1.5">
                <h3 className="text-2xl font-semibold">Add an employee</h3>
                <p className="text-[#55536E]">
                  Any role from the list can join your team or be your first hire. Same team, same invoice. We quote
                  each one on your fit call, once we know the job.
                </p>
              </div>
              <Link
                href="/#roles"
                className="flex min-h-[52px] items-center rounded-full bg-[#1D1B3A] px-6 font-semibold text-white"
              >
                See all roles
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 text-[15px] text-[#55536E]">
              {TERMS_SUMMARY.map((term) => (
                <span key={term}>{term}</span>
              ))}
              <Link
                href="/offer"
                onClick={() => trackEvent("cta_click", { cta: "home_pricing", destination: "/offer" })}
                className="font-semibold text-[#1D1B3A] underline underline-offset-4"
              >
                See full pricing and the guarantee
              </Link>
            </div>
          </div>
        </section>

        {/* Guarantee and founder */}
        <section id="guarantee" className={`${WRAP} flex scroll-mt-20 flex-wrap items-center gap-12 py-24`}>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[18px]">
            <div className={`${EYEBROW} text-[#B93A1E]`}>{GUARANTEE.title}</div>
            <h2 className={H2}>{GUARANTEE.short}</h2>
            <p className="text-lg text-[#55536E]">{GUARANTEE.body}</p>
          </div>
          <figure className="flex min-w-0 flex-[1_1_360px] flex-col gap-5 rounded-3xl border border-[#EADFD3] bg-white p-7">
            <blockquote className="text-lg leading-relaxed">
              &ldquo;I design and run every system myself. You work directly with the person doing the build, not an
              account manager who hands it to someone junior. We agree what the workflow must do and how it will be
              measured before the build starts.&rdquo;
            </blockquote>
            <figcaption className="flex items-center gap-4">
              <img
                src="/ayo.png"
                alt="Ayokunle Ademola-John"
                width={64}
                height={64}
                className="h-16 w-16 flex-none rounded-full bg-[#E3EEFF] object-cover object-top"
              />
              <span>
                <span className="block font-semibold">Ayokunle Ademola-John</span>
                <span className="block text-[#55536E]">Founder of Ayothedoc</span>
              </span>
            </figcaption>
          </figure>
        </section>

        {/* Real testimonials render here automatically once data/testimonials.ts has entries. */}
        {testimonials.length > 0 ? (
          <section className={`${WRAP} grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5 pb-24`}>
            {testimonials.map((t) => (
              <figure key={t.name} className="flex flex-col gap-4 rounded-[20px] border border-[#EADFD3] bg-white p-7">
                {t.result ? <div className="font-bold text-[#B93A1E]">{t.result}</div> : null}
                <blockquote className="text-[#55536E]">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="font-semibold">
                  {t.name}
                  <span className="font-normal text-[#55536E]">, {t.title}</span>
                </figcaption>
              </figure>
            ))}
          </section>
        ) : null}

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-[868px] scroll-mt-20 px-6 pb-24">
          <h2 className={`${H2} mb-5`}>Common questions</h2>
          {HOME_FAQS.map((item, i) => (
            <details key={item.question} open={i === 0} className="group border-b border-[#EADFD3] py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-xl font-semibold [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden="true" className="text-2xl leading-none text-[#B93A1E] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-[#55536E]">{item.answer}</p>
            </details>
          ))}
        </section>

        {/* Final CTA and footer */}
        <section className="bg-[#1D1B3A] text-white">
          <div className={`${WRAP} flex flex-col items-start gap-6 py-[88px]`}>
            <h2 className="max-w-[760px] text-[clamp(32px,4vw,52px)] font-bold leading-[1.08] tracking-[-0.02em]">
              Put your first AI employee on shift this month.
            </h2>
            <FitCallButton cta="home_final_start" tone="coral" />
            <p className="text-[15px] text-[#C3C1DE]">
              Tell us where your leads come from. We reply within one business day with a fit check and a start date.
            </p>
          </div>

          <footer className="border-t border-[#3A3868]">
            <div className={`${WRAP} grid gap-8 py-12 text-[#C3C1DE] md:grid-cols-4`}>
              <div>
                <div className="text-xl font-bold text-white">AIOS</div>
                <p className="mt-2 text-sm">Managed AI employees for business owners, by Ayothedoc.</p>
              </div>
              <div>
                <h3 className="mb-3 font-semibold text-white">Offer</h3>
                <ul className="space-y-2">
                  <li><Link href="/audit" className="hover:text-white">Free AI Readiness Audit</Link></li>
                  <li><Link href="/offer" className="hover:text-white">Pricing</Link></li>
                  <li><Link href="/services" className="hover:text-white">What we install</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="mb-3 font-semibold text-white">Connect</h3>
                <ul className="space-y-2">
                  <li><Link href="/about" className="hover:text-white">About</Link></li>
                  <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                  <li><Link href="/automation" className="hover:text-white">Automation Library</Link></li>
                  <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="mb-3 font-semibold text-white">Legal</h3>
                <ul className="space-y-2">
                  <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
                  <li><a href="https://ayothedoc.com/privacy" className="hover:text-white">Privacy Policy</a></li>
                  <li><Link href="/refund" className="hover:text-white">Refund &amp; Cancellation</Link></li>
                </ul>
              </div>
            </div>
            <div className={`${WRAP} border-t border-[#3A3868] py-6 text-sm text-[#C3C1DE]`}>
              AIOS is an AI operations and automation service by Ayothedoc.{" "}
              <a href="https://ayothedoc.com/about" className="underline hover:text-white">
                About Ayothedoc
              </a>
            </div>
          </footer>
        </section>
      </main>
    </div>
  )
}
