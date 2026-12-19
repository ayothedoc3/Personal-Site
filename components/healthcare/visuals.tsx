import type { CSSProperties, ReactNode } from "react"
import motion from "@/components/motion/reveal.module.css"

/* Original illustrations for the healthcare site: soft-gradient objects for the
   audience cards and small example "screens" for the four services. */

const INK = "#1D1B3A"
const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties

const TONES = {
  peach: ["#FFE9DC", "#FFB3A1", "#F0876C"],
  butter: ["#FFF6D6", "#FFD45C", "#E8B63A"],
  sky: ["#E6F0FF", "#8FC0FF", "#5E97E6"],
  lilac: ["#F1EAFF", "#C9B6FF", "#9C82EA"],
} as const
type Tone = keyof typeof TONES

/** Shared gradients. Render once per page, before any SpotArt. */
export function HealthcareArtDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        {(Object.keys(TONES) as Tone[]).map((tone) => (
          <radialGradient key={tone} id={`hc-g-${tone}`} cx="32%" cy="26%" r="85%">
            <stop offset="0" stopColor={TONES[tone][0]} />
            <stop offset="0.55" stopColor={TONES[tone][1]} />
            <stop offset="1" stopColor={TONES[tone][2]} />
          </radialGradient>
        ))}
      </defs>
    </svg>
  )
}

export type SpotId = "rocket" | "hospital" | "device" | "globe"

const SPOT_TONE: Record<SpotId, Tone> = { rocket: "peach", hospital: "butter", device: "sky", globe: "lilac" }

export function SpotArt({ id, className = "" }: { id: SpotId; className?: string }) {
  const fill = `url(#hc-g-${SPOT_TONE[id]})`
  const line = { stroke: INK, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
      <ellipse cx="48" cy="86" rx="26" ry="5" fill={INK} opacity="0.08" />
      {id === "rocket" ? (
        <>
          <path d="M30 60l-10 14 16-4zM66 60l10 14-16-4z" fill={TONES.peach[2]} {...line} />
          <path d="M48 10c14 10 20 26 18 48H30C28 36 34 20 48 10z" fill={fill} {...line} />
          <circle cx="48" cy="36" r="8" fill="#fff" {...line} />
          <path d="M40 66c2 8 5 12 8 16 3-4 6-8 8-16z" fill="#FFD45C" {...line} />
        </>
      ) : null}
      {id === "hospital" ? (
        <>
          <rect x="14" y="40" width="22" height="40" rx="4" fill={TONES.butter[0]} {...line} />
          <rect x="60" y="40" width="22" height="40" rx="4" fill={TONES.butter[0]} {...line} />
          <rect x="28" y="16" width="40" height="64" rx="6" fill={fill} {...line} />
          <path d="M48 28v16M40 36h16" {...line} stroke="#fff" strokeWidth="6" />
          <rect x="41" y="60" width="14" height="20" rx="3" fill="#fff" {...line} />
        </>
      ) : null}
      {id === "device" ? (
        <>
          <rect x="12" y="18" width="72" height="50" rx="8" fill={fill} {...line} />
          <rect x="20" y="26" width="56" height="34" rx="4" fill="#fff" {...line} />
          <path d="M26 44h10l5-10 8 20 6-14 4 4h11" fill="none" {...line} />
          <path d="M40 68v10M56 68v10M32 80h32" {...line} />
        </>
      ) : null}
      {id === "globe" ? (
        <>
          <circle cx="46" cy="50" r="30" fill={fill} {...line} />
          <path d="M16 50h60M46 20c-12 9-12 51 0 60M46 20c12 9 12 51 0 60" fill="none" {...line} strokeWidth="2.5" />
          <path d="M70 12c-8 0-13 6-13 12 0 9 13 20 13 20s13-11 13-20c0-6-5-12-13-12z" fill="#FF6A4D" {...line} />
          <circle cx="70" cy="24" r="4" fill="#fff" />
        </>
      ) : null}
    </svg>
  )
}

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-[#EADFD3] bg-white p-4 shadow-lg shadow-[#1D1B3A]/5">
      <div className="flex items-center justify-between gap-3 pb-3">
        <span className="text-[13px] font-semibold">{label}</span>
        <span className="rounded-full bg-[#F3EEFF] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#55536E]">
          Example
        </span>
      </div>
      {children}
    </div>
  )
}

function ShortlistScreen() {
  const rows: [string, number, boolean][] = [
    ["Referral letter triage", 86, true],
    ["Discharge summary drafting", 62, false],
    ["Patient FAQ assistant", 44, false],
  ]
  return (
    <Frame label="Use-case shortlist">
      <ul className="flex flex-col gap-2.5">
        {rows.map(([name, score, pick], i) => (
          <li key={name} style={delay(0.15 + i * 0.25)} className={`${motion.step} text-[13px]`}>
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium">{name}</span>
              {pick ? (
                <span className="rounded-full bg-[#1D1B3A] px-2 py-0.5 text-[11px] font-semibold text-white">
                  Start here
                </span>
              ) : null}
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#F3EEFF]">
              <div
                style={{ width: `${score}%`, ...delay(0.3 + i * 0.25) }}
                className={`${motion.line} h-full rounded-full ${pick ? "bg-[#FF6A4D]" : "bg-[#C9B6FF]"}`}
              />
            </div>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

function WorkflowScreen() {
  const steps: [string, string, boolean][] = [
    ["Intake", "#FFE1D2", false],
    ["AI draft", "#FFEDB5", false],
    ["Clinician review", "#1D1B3A", true],
    ["Sent", "#D9E8FF", false],
  ]
  return (
    <Frame label="Supervised workflow">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
        {steps.map(([name, bg, review], i) => (
          <li key={name} style={delay(0.15 + i * 0.3)} className={`${motion.step} flex items-center gap-1.5`}>
            <span
              className={`rounded-full px-3 py-1.5 text-[13px] font-semibold ${review ? "text-white" : ""}`}
              style={{ background: bg }}
            >
              {name}
            </span>
            {i < steps.length - 1 ? (
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path d="M1 5h11M8 1l4 4-4 4" stroke="#55536E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : null}
          </li>
        ))}
      </ol>
      <p style={delay(1.4)} className={`${motion.step} mt-3 text-[13px] text-[#55536E]`}>
        Nothing is sent until a named reviewer approves it.
      </p>
    </Frame>
  )
}

function EvaluationScreen() {
  const rows: [string, string, boolean][] = [
    ["Expected cases", "Pass", true],
    ["Edge cases", "2 to fix", false],
    ["Failure paths", "Pass", true],
  ]
  return (
    <Frame label="Evaluation scenarios">
      <ul className="flex flex-col gap-2">
        {rows.map(([name, result, ok], i) => (
          <li
            key={name}
            style={delay(0.15 + i * 0.3)}
            className={`${motion.step} flex items-center justify-between gap-3 rounded-xl bg-[#FBF7F1] px-3 py-2 text-[13px] font-medium`}
          >
            {name}
            <span
              style={delay(0.35 + i * 0.3)}
              className={`${motion.tick} rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
                ok ? "bg-[#1D1B3A] text-white" : "bg-[#FFE1D2] text-[#B93A1E]"
              }`}
            >
              {result}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

function Mask({ children, d }: { children: ReactNode; d: number }) {
  return (
    <span
      style={delay(d)}
      className={`${motion.tick} mx-0.5 inline-block rounded-md bg-[#1D1B3A] px-1.5 py-px text-[11px] tracking-wide font-semibold text-white`}
    >
      {children}
    </span>
  )
}

function DeidentifyScreen() {
  return (
    <Frame label="De-identified note">
      <p className="text-[13px] leading-7 text-[#3D3B57]">
        <Mask d={0.3}>NAME</Mask> attended clinic on <Mask d={0.6}>DATE</Mask> for a blood pressure review. Record{" "}
        <Mask d={0.9}>ID</Mask> updated and follow-up booked.
      </p>
    </Frame>
  )
}

/** One example screen per service pillar, keyed by the pillar slug. */
export function ServiceScreen({ slug }: { slug: string }) {
  if (slug === "healthcare-ai-consulting") return <ShortlistScreen />
  if (slug === "ai-intelligent-automation") return <WorkflowScreen />
  if (slug === "healthcare-ai-product-development") return <EvaluationScreen />
  if (slug === "healthcare-ai-governance") return <DeidentifyScreen />
  throw new Error(`No service screen for pillar "${slug}"`)
}
