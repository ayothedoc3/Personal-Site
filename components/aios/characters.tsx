// Original AIOS robot characters, drawn as shaded SVG so they stay sharp at any
// size and add almost nothing to page weight. Render <AiosCharacterDefs /> once
// per page; every <AiosCharacter /> reuses its gradients.

export type CharacterId = "lr" | "rp" | "fr" | "tr" | "cc"

type CharacterSpec = {
  id: CharacterId
  name: string
  initials: string
  base: string
  light: string
  dark: string
  antenna: "bolt" | "ball" | "twin" | "ring" | "cap"
  eyes: "round" | "tall" | "happy"
  prop: "envelope" | "chart" | "clock" | "bubble" | "folder"
}

const INK = "#1D1B3A"

export const CHARACTERS: Record<CharacterId, CharacterSpec> = {
  lr: { id: "lr", name: "Lead Responder", initials: "LR", base: "#FF6A4D", light: "#FFB3A1", dark: "#D4411F", antenna: "bolt", eyes: "round", prop: "envelope" },
  rp: { id: "rp", name: "Reporter", initials: "RP", base: "#FFD45C", light: "#FFEDB5", dark: "#DDA21F", antenna: "ball", eyes: "tall", prop: "chart" },
  fr: { id: "fr", name: "Follow-up Rep", initials: "FR", base: "#8FC0FF", light: "#CFE3FF", dark: "#4F8BE0", antenna: "twin", eyes: "happy", prop: "clock" },
  tr: { id: "tr", name: "Text Responder", initials: "TR", base: "#C9B6FF", light: "#E9E0FF", dark: "#8E72E3", antenna: "ring", eyes: "round", prop: "bubble" },
  cc: { id: "cc", name: "CRM Clerk", initials: "CC", base: "#FFA8C8", light: "#FFD6E5", dark: "#E36A9B", antenna: "cap", eyes: "tall", prop: "folder" },
}

export const CHARACTER_ORDER: CharacterId[] = ["lr", "rp", "fr", "tr", "cc"]

export function AiosCharacterDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        {CHARACTER_ORDER.map((id) => {
          const c = CHARACTERS[id]
          return (
            <radialGradient key={id} id={`aios-g-${id}`} cx="0.32" cy="0.24" r="0.95">
              <stop offset="0" stopColor={c.light} />
              <stop offset="0.5" stopColor={c.base} />
              <stop offset="1" stopColor={c.dark} />
            </radialGradient>
          )
        })}
        <radialGradient id="aios-g-visor" cx="0.3" cy="0.2" r="1">
          <stop offset="0" stopColor="#3B3870" />
          <stop offset="1" stopColor="#15132B" />
        </radialGradient>
      </defs>
    </svg>
  )
}

function Antenna({ c }: { c: CharacterSpec }) {
  const fill = `url(#aios-g-${c.id})`
  switch (c.antenna) {
    case "bolt":
      return (
        <>
          <path d="M100 34 L100 16" stroke={c.dark} strokeWidth="5" strokeLinecap="round" />
          <path d="M104 0 L92 12 L100 12 L95 22 L109 9 L101 9 Z" fill="#FFD45C" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
        </>
      )
    case "ball":
      return (
        <>
          <path d="M100 34 L100 14" stroke={c.dark} strokeWidth="5" strokeLinecap="round" />
          <circle cx="100" cy="10" r="9" fill={fill} />
          <circle cx="97" cy="7" r="2.5" fill="#FFFFFF" opacity="0.7" />
        </>
      )
    case "twin":
      return (
        <>
          <path d="M84 34 L78 16 M116 34 L122 16" stroke={c.dark} strokeWidth="5" strokeLinecap="round" />
          <circle cx="77" cy="12" r="7" fill={fill} />
          <circle cx="123" cy="12" r="7" fill={fill} />
        </>
      )
    case "ring":
      return (
        <>
          <path d="M100 34 L100 22" stroke={c.dark} strokeWidth="5" strokeLinecap="round" />
          <circle cx="100" cy="12" r="9" fill="none" stroke={c.base} strokeWidth="5" />
        </>
      )
    default:
      return (
        <>
          <path d="M72 34 Q100 6 128 34 Z" fill={c.dark} />
          <rect x="92" y="8" width="16" height="8" rx="4" fill={c.base} />
        </>
      )
  }
}

function Eyes({ c }: { c: CharacterSpec }) {
  if (c.eyes === "round") {
    return (
      <>
        <circle cx="80" cy="78" r="10" fill="#FFFFFF" />
        <circle cx="120" cy="78" r="10" fill="#FFFFFF" />
        <circle cx="83" cy="75" r="3.5" fill={INK} />
        <circle cx="123" cy="75" r="3.5" fill={INK} />
      </>
    )
  }
  if (c.eyes === "tall") {
    return (
      <>
        <rect x="72" y="64" width="16" height="26" rx="8" fill="#FFFFFF" />
        <rect x="112" y="64" width="16" height="26" rx="8" fill="#FFFFFF" />
        <circle cx="82" cy="73" r="3" fill={INK} />
        <circle cx="122" cy="73" r="3" fill={INK} />
      </>
    )
  }
  return (
    <>
      <path d="M70 80 Q80 66 90 80" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      <path d="M110 80 Q120 66 130 80" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
    </>
  )
}

function Prop({ c }: { c: CharacterSpec }) {
  switch (c.prop) {
    case "envelope":
      return (
        <g transform="rotate(-10 168 128)">
          <rect x="146" y="112" width="46" height="32" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <path d="M148 115 L169 131 L190 115" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        </g>
      )
    case "chart":
      return (
        <g transform="rotate(8 168 124)">
          <rect x="148" y="100" width="40" height="50" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="160" y="96" width="16" height="8" rx="3" fill={INK} />
          <rect x="155" y="130" width="7" height="12" rx="2" fill="#8FC0FF" />
          <rect x="165" y="122" width="7" height="20" rx="2" fill="#FF6A4D" />
          <rect x="175" y="114" width="7" height="28" rx="2" fill="#C9B6FF" />
        </g>
      )
    case "clock":
      return (
        <>
          <circle cx="170" cy="124" r="22" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <path d="M170 110 L170 124 L180 130" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="170" cy="124" r="2.5" fill="#FF6A4D" />
        </>
      )
    case "bubble":
      return (
        <>
          <path
            d="M148 102 h40 a8 8 0 0 1 8 8 v20 a8 8 0 0 1 -8 8 h-18 l-10 10 v-10 h-12 a8 8 0 0 1 -8 -8 v-20 a8 8 0 0 1 8 -8 z"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="158" cy="120" r="3" fill={INK} />
          <circle cx="168" cy="120" r="3" fill={INK} />
          <circle cx="178" cy="120" r="3" fill={INK} />
        </>
      )
    default:
      return (
        <g transform="rotate(-6 168 126)">
          <path
            d="M146 110 h16 l5 6 h23 a4 4 0 0 1 4 4 v24 a4 4 0 0 1 -4 4 h-40 a4 4 0 0 1 -4 -4 z"
            fill="#FFF1CC"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M150 124 h40" stroke={INK} strokeWidth="2" />
        </g>
      )
  }
}

export function AiosCharacter({
  id,
  className,
  decorative = false,
}: {
  id: CharacterId
  className?: string
  /** Set when the role name is already in the text beside the character. */
  decorative?: boolean
}) {
  const c = CHARACTERS[id]
  const fill = `url(#aios-g-${id})`
  const a11y = decorative
    ? ({ "aria-hidden": true } as const)
    : ({ role: "img", "aria-label": `${c.name} robot character` } as const)

  return (
    <svg viewBox="0 0 200 262" className={className} {...a11y}>
      <ellipse cx="100" cy="250" rx="60" ry="9" fill={INK} opacity="0.16" />
      <rect x="68" y="196" width="26" height="42" rx="13" fill={c.dark} />
      <rect x="106" y="196" width="26" height="42" rx="13" fill={c.dark} />
      <rect x="58" y="228" width="40" height="22" rx="11" fill={fill} />
      <rect x="102" y="228" width="40" height="22" rx="11" fill={fill} />
      <path d="M58 152 L36 186" stroke={c.dark} strokeWidth="20" strokeLinecap="round" />
      <circle cx="34" cy="190" r="12" fill={fill} />
      <rect x="50" y="126" width="100" height="86" rx="36" fill={fill} />
      <ellipse cx="78" cy="146" rx="18" ry="9" fill="#FFFFFF" opacity="0.28" transform="rotate(-18 78 146)" />
      <path d="M92 132 L100 150 L108 132" fill="none" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="82" y="148" width="36" height="44" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <rect x="88" y="155" width="24" height="5" rx="2.5" fill={c.base} />
      <text x="100" y="181" textAnchor="middle" fontWeight="700" fontSize="14" fill={INK}>
        {c.initials}
      </text>
      <path d="M142 152 L168 158" stroke={c.dark} strokeWidth="20" strokeLinecap="round" />
      <Prop c={c} />
      <circle cx="172" cy="156" r="12" fill={fill} />
      <rect x="86" y="114" width="28" height="18" rx="6" fill={c.dark} />
      <Antenna c={c} />
      <circle cx="34" cy="78" r="11" fill={c.dark} />
      <circle cx="166" cy="78" r="11" fill={c.dark} />
      <rect x="34" y="30" width="132" height="96" rx="42" fill={fill} />
      <ellipse cx="74" cy="44" rx="26" ry="8" fill="#FFFFFF" opacity="0.42" transform="rotate(-12 74 44)" />
      <rect x="50" y="50" width="100" height="58" rx="26" fill="url(#aios-g-visor)" />
      <Eyes c={c} />
      <path d="M90 96 Q100 104 110 96" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="64" cy="92" r="5" fill={c.base} opacity="0.75" />
      <circle cx="136" cy="92" r="5" fill={c.base} opacity="0.75" />
    </svg>
  )
}
