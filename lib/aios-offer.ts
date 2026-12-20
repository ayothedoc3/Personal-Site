// Single source of truth for the AIOS paid offer. Every page that mentions
// prices, the guarantee, the first 30 days or add-on employees reads from here.

export type Plan = {
  id: "engine" | "pro"
  name: string
  tagline: string
  setup: number
  monthly: number
  features: string[]
  highlight: boolean
}

export const PLANS: Plan[] = [
  {
    id: "engine",
    name: "Starter team",
    tagline: "Two AI employees: Lead Responder and Reporter. Every new lead gets a personal email reply in under 60 seconds.",
    setup: 750,
    monthly: 750,
    highlight: false,
    features: [
      "AI-written email reply to every new lead in under 60 seconds",
      "Written in your voice, with your booking link in every reply",
      "Instant alert to you with the lead and the reply that went out",
      "Backup reply if the AI is ever unavailable, so no lead waits",
      "1 lead source: your website form or inbox",
      "Monitoring, fixes and voice tuning as your offer changes",
      "Monthly response-time report",
    ],
  },
  {
    id: "pro",
    name: "Full team",
    tagline: "Five AI employees. Reply by email and text, follow up until they book, log it all to your CRM.",
    setup: 2500,
    monthly: 1500,
    highlight: true,
    features: [
      "Everything in the Starter team",
      "Text message reply to US leads who opt in on your form",
      "5-day follow-up sequence that stops the moment they book or text back",
      "Every lead logged to your CRM (HubSpot built in, others during setup)",
      "Up to 3 lead sources",
      "Up to 1,000 texts a month included",
      "Same-business-day support",
    ],
  },
]

export const GUARANTEE = {
  title: "The 60-Second Guarantee",
  short: "Every lead answered within 60 seconds, or your setup fee back.",
  body: "During your first 30 live days, every genuine inquiry that reaches us through a form or inbox we connected gets its first reply within 60 seconds, day or night. If one doesn't, we refund your full setup fee. You keep the system running while we fix it.",
}

// How every plan begins. The setup fee pays for setup and the first 30 live
// days; the monthly fee starts on day 31. Terms mirror app/refund/page.tsx.
export const START = {
  days: 30,
  line: "Every plan starts with 30 days. Pay the setup, go live in 24 to 36 hours, and decide on day 30.",
  covers: [
    "Your setup fee covers the build and your first 30 live days. No monthly fee until day 31.",
    "The 60-Second Guarantee: if a genuine inquiry waits longer than 60 seconds for its first reply, we refund the setup fee",
    "No commitment until day 30",
  ],
  ifYouContinue: "Your monthly plan starts on day 31, with a 3-month minimum from then.",
  ifYouDont: "Tell us before day 30. Nothing further is owed, and you keep your prompts, reply templates and lead data.",
}

// Any role from the roster, added to either plan. No extra setup fee.
const ADD_ON_MONTHLY = 300

export const ADD_ON = {
  monthly: ADD_ON_MONTHLY,
  line: `Add any role from the list to your team for ${usd(ADD_ON_MONTHLY)} a month each. No extra setup fee, same invoice.`,
}

export const TERMS_SUMMARY = [
  "Prices in USD, invoiced monthly",
  "Setup covers your first 30 days",
  "3-month minimum from day 31, then month to month",
  "AI and email costs included",
  "You own your prompts, templates and lead data",
]

export function usd(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`
}
