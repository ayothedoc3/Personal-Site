// Single source of truth for the AIOS paid offer. Every page that mentions
// prices, the guarantee or the reactivation offer reads from here.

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
    name: "Lead Engine",
    tagline: "Every new patient inquiry gets a personal email reply in under 60 seconds.",
    setup: 1500,
    monthly: 750,
    highlight: false,
    features: [
      "Email reply to every new inquiry in under 60 seconds, day or night",
      "Written in your clinic's voice, with your booking link in every reply",
      "Booking and general questions only: no clinical advice, no requests for health details",
      "Instant alert to your front desk with the inquiry and the reply that went out",
      "Backup reply if the AI is ever unavailable, so no lead waits",
      "1 lead source: your website form or inbox",
      "Monitoring, fixes and voice tuning as your offer changes",
      "Monthly response-time report",
    ],
  },
  {
    id: "pro",
    name: "Lead Engine Pro",
    tagline: "Reply by email and text, follow up until they book, log it all to your CRM.",
    setup: 2500,
    monthly: 1500,
    highlight: true,
    features: [
      "Everything in Lead Engine",
      "Text message reply to US leads who opt in on your form",
      "5-day follow-up sequence that stops the moment they book or text back",
      "Every lead logged to your CRM (HubSpot built in, others during setup)",
      "Up to 3 lead sources",
      "Up to 1,000 texts a month included",
      "Same-business-day support",
    ],
  },
]

// Front-end offer: a one-off campaign to a clinic's old inquiries, billed per
// booked consultation. This is what a new clinic buys first.
export const REACTIVATION = {
  name: "14-Day Reactivation Campaign",
  days: 14,
  perBooking: 75,
  short: "No bookings, no bill.",
  body: "You pay only for consultations booked through the campaign's booking link during the 14 days and the 7 days after. If it books none, you owe nothing.",
}

// Lead Engine setup is waived for clinics that have run a reactivation campaign.
export const SETUP_WAIVER = "waived after a reactivation campaign"

export const GUARANTEE = {
  title: "The 60-Second Guarantee",
  short: "Every inquiry answered in 60 seconds, or your first month is free.",
  body: "During your first 30 live days, every eligible inquiry gets its first reply within 60 seconds of reaching us. If one doesn't, we refund your first month's fee. You keep the system running while we fix it.",
}

export const TERMS_SUMMARY = [
  "Prices in USD, invoiced monthly",
  "Month to month, cancel anytime",
  "AI and email costs included",
  "You own your prompts, templates and lead data",
]

export function usd(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`
}
