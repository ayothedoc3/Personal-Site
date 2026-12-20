// Single source of truth for the AIOS paid offer. Every page that mentions
// prices, the guarantee or the founding-client rate reads from here.

export type Plan = {
  id: "engine" | "pro"
  name: string
  tagline: string
  setup: number
  monthly: number
  foundingSetup: number
  features: string[]
  highlight: boolean
}

export const PLANS: Plan[] = [
  {
    id: "engine",
    name: "Starter team",
    tagline: "Two AI employees: Lead Responder and Reporter. Every new lead gets a personal email reply in under 60 seconds.",
    setup: 1500,
    monthly: 750,
    foundingSetup: 750,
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
    foundingSetup: 1250,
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

export const FOUNDING_SPOTS = 3

export const GUARANTEE = {
  title: "The 60-Second Guarantee",
  short: "Every lead answered within 60 seconds, or your setup fee back.",
  body: "During your first 30 live days, every genuine inquiry that reaches us through a form or inbox we connected gets its first reply within 60 seconds, day or night. If one doesn't, we refund your full setup fee. You keep the system running while we fix it.",
}

// The 30-day start: the first 30 days of the Starter team on one form, with no
// minimum term. Not a third plan. Terms mirror app/refund/page.tsx.
export const START = {
  days: 30,
  price: 750,
  line: "Put one employee on one form for 30 days for $750, credited toward setup.",
  covers: [
    "Email replies to one form, in your voice, with your booking link",
    "One lead source",
    "Email only: no texts, no follow-up sequence, no CRM logging",
    "The 60-Second Guarantee: if a genuine inquiry waits longer than 60 seconds for its first reply, we refund the $750",
  ],
  ifYouContinue:
    "The $750 is credited toward your setup fee and you move to the Starter team at $750 a month. The 3-month minimum starts when the plan starts. The credit cannot be combined with the founding-client setup rate; whichever saves you more applies.",
  ifYouDont: "Nothing further is owed, and you keep your prompts, reply templates and lead data.",
}

export const TERMS_SUMMARY = [
  "Prices in USD, invoiced monthly",
  "3-month minimum, then month to month",
  "AI and email costs included",
  "You own your prompts, templates and lead data",
]

export function usd(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`
}
