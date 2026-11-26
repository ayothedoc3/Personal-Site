"use client"

import { WorkflowArt } from "@/components/motion/workflow-art"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import { trackEvent } from "@/lib/analytics"
import { testimonials } from "@/data/testimonials"
import { faqPageJsonLd, type FaqEntry } from "@/lib/structured-data"
import { FOUNDING, GUARANTEE, PLANS, usd } from "@/lib/aios-offer"

const HOME_FAQS: FaqEntry[] = [
  {
    question: "Does this replace my team?",
    answer:
      "No. It sends the first reply and the booking link. Your front desk handles everything after that, and anything it should not answer.",
  },
  {
    question: "What about patient health information?",
    answer:
      "The first reply only handles booking and general questions. It never gives clinical advice and never asks for health details. If your form collects health details, tell us on the fit call and we agree the data handling in writing before anything goes live.",
  },
  {
    question: "What happens if something breaks?",
    answer:
      "If the AI is ever unavailable, a backup reply still goes out so no one waits. We monitor every inquiry, get alerted on failures and fix them, all included in your monthly plan.",
  },
  {
    question: "What do I own?",
    answer:
      "Your prompts, reply templates and inquiry data are yours. If you ever leave, we hand them over.",
  },
  {
    question: "How fast can it be live?",
    answer:
      "Email replies go live within 7 days of kickoff. Text replies switch on once US carrier registration clears, usually 1 to 3 weeks.",
  },
  {
    question: "What does it cost?",
    answer: `Lead Engine is ${usd(PLANS[0].monthly)} a month, month to month. Setup is ${usd(PLANS[0].setup)}, waived for our first ${FOUNDING.spots} founding clinics. Backed by the 60-Second Guarantee.`,
  },
  {
    question: "Do I need to be technical?",
    answer:
      "No. You tell us how your clinic books patients. We handle the build, connections, monitoring, and ongoing operation.",
  },
]

export default function Home() {
  const [visibleSections, setVisibleSections] = useState(new Set<string>())

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Tab") {
      document.body.classList.add("keyboard-navigation")
    }
  }, [])

  const handleMouseDown = useCallback(() => {
    document.body.classList.remove("keyboard-navigation")
  }, [])

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("mousedown", handleMouseDown)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]))
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "50px 0px -50px 0px",
      },
    )

    const sections = document.querySelectorAll("[data-animate]")
    sections.forEach((section) => observer.observe(section))

    return () => {
      observer.disconnect()
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("mousedown", handleMouseDown)
    }
  }, [handleKeyDown, handleMouseDown])

  const reveal = (id: string) =>
    `transition-all duration-1000 ${visibleSections.has(id) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background text-foreground overflow-x-clip relative transition-colors duration-500">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(HOME_FAQS)) }}
      />
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-lime-400/10 to-emerald-400/5 rounded-full blur-3xl"
        ></div>
        <div
          className="absolute top-1/2 -left-40 w-80 h-80 bg-gradient-to-tr from-lime-400/8 to-cyan-400/4 rounded-full blur-3xl"
        ></div>
      </div>

      {/* Header */}
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="relative z-10">
        {/* Hero, visible by default (no JS dependency) for users and crawlers */}
        <section className="min-h-[88vh] flex items-center justify-center px-6 lg:px-12 pt-16">
          <div className="text-center max-w-5xl mx-auto">
            <div className="inline-block bg-card/30 backdrop-blur-xl px-4 py-2 rounded-full border border-border mb-8">
              <span className="text-lime-400 text-sm font-semibold tracking-wider uppercase">
                For private clinics
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Every patient inquiry answered
              <br />{" "}
              <span className="bg-gradient-to-r from-lime-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                in under 60 seconds.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
              A personal reply in your clinic&apos;s voice, with your booking link, day or night, while they are
              still deciding where to book. Done for you, from <strong className="text-foreground">{usd(PLANS[0].monthly)}/month</strong>.
            </p>

            <div className="flex justify-center items-center mb-6">
              <Link href="/contact">
                <Button
                  onClick={() => trackEvent("cta_click", { cta: "home_hero_start", destination: "/contact" })}
                  className="bg-gradient-to-r from-lime-400 to-emerald-400 hover:from-lime-500 hover:to-emerald-500 text-gray-900 px-12 py-4 rounded-full text-lg font-semibold transition-all duration-500 hover:scale-110 shadow-2xl hover:shadow-lime-400/50"
                >
                  Get started
                </Button>
              </Link>
            </div>

            <p className="text-sm text-muted-foreground mb-14">
              Want to see it reply first?{" "}
              <Link
                href="/demo"
                onClick={() => trackEvent("cta_click", { cta: "home_hero_demo", destination: "/demo" })}
                className="font-medium text-lime-400 hover:underline"
              >
                Watch the live demo
              </Link>
              .
            </p>

            <p className="text-sm text-muted-foreground -mt-8 mb-14">{GUARANTEE.short}</p>

            <WorkflowArt />

            <p className="text-muted-foreground mb-6">Works with your existing website form and inbox</p>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 opacity-70 text-lg font-semibold">
              <span>Gmail</span>
              <span>Google Workspace</span>
              <span>HubSpot</span>
            </div>
          </div>
        </section>

        {/* Problem framing */}
        <section id="problem" className="py-20 px-6 lg:px-12 relative" data-animate>
          <div className={`max-w-4xl mx-auto text-center ${reveal("problem")}`}>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">A slow reply is a lost booking.</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Someone looking for a treatment rarely asks just one clinic. They fill in two or three forms and go
              with whoever answers while they still care. If your front desk replies the next morning, that person
              has often booked somewhere else.
            </p>
            <p className="text-xl font-semibold">
              We make sure your clinic answers first, every time, without adding work for your front desk.
            </p>
          </div>
        </section>

        {/* What happens when an inquiry comes in */}
        <section id="pillars" className="py-20 px-6 lg:px-12 relative" data-animate>
          <div className={`max-w-6xl mx-auto ${reveal("pillars")}`}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">What happens when an inquiry comes in</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We set it up on your existing website form or inbox, then run and monitor it for you.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Answered at any hour",
                  body: "Inquiries that arrive when the front desk is closed or busy with a patient get a reply within 60 seconds.",
                },
                {
                  title: "In your clinic's voice",
                  body: "Written from replies your team has already sent, and it answers what the person actually asked. You approve samples first.",
                },
                {
                  title: "Straight to booking",
                  body: "Every reply carries your booking link, so the next step is one tap while they are still deciding.",
                },
                {
                  title: "Booking questions only",
                  body: "It handles scheduling and general questions. It never gives clinical advice or asks for health details. Anything else goes to your team.",
                },
              ].map((p) => (
                <div
                  key={p.title}
                  className="group p-8 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border/50 hover:border-lime-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-lime-400/10"
                >
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-lime-400 transition-colors duration-300">
                    {p.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing teaser */}
        <section id="pricing" className="py-20 px-6 lg:px-12 relative" data-animate>
          <div className={`max-w-6xl mx-auto ${reveal("pricing")}`}>
            <div className="text-center mb-12">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-lime-400">Simple pricing</div>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">Start with the Lead Engine</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                One clear system, done for you and monitored by a real person. {GUARANTEE.short}
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-2xl border p-8 ${plan.highlight ? "border-lime-400/60 bg-lime-400/5" : "border-border/50 bg-card/50"}`}
                >
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p className="mt-2 text-muted-foreground">{plan.tagline}</p>
                  <div className="mt-6 flex items-end gap-2">
                    <span className="text-4xl font-bold">{usd(plan.monthly)}</span>
                    <span className="pb-1 text-muted-foreground">/month</span>
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    + {usd(plan.setup)} one-time setup
                    {plan.id === FOUNDING.planId ? (
                      <span className="font-semibold text-lime-400"> (waived for founding clinics)</span>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-center gap-4 text-center">
              <Link href="/offer">
                <Button
                  onClick={() => trackEvent("cta_click", { cta: "home_pricing", destination: "/offer" })}
                  className="rounded-full bg-gradient-to-r from-lime-400 to-emerald-400 px-10 py-4 text-lg font-bold text-gray-900 hover:from-lime-500 hover:to-emerald-500"
                >
                  See full pricing and the guarantee
                </Button>
              </Link>
              <p className="text-sm text-muted-foreground">
                First {FOUNDING.spots} founding clinics: Lead Engine setup waived. Month to month, cancel anytime.
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="py-20 px-6 lg:px-12 relative" data-animate>
          <div className={`max-w-5xl mx-auto ${reveal("how")}`}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Live in 7 days</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: "01", title: "Fit call", time: "15 minutes", body: "We look at where your inquiries come from, what your front desk says today and where patients should book." },
                { step: "02", title: "Build", time: "Days 1 to 6", body: "We capture your voice from real emails, connect your form or inbox and test on sample inquiries you approve." },
                { step: "03", title: "Live", time: "Day 7", body: "Every new inquiry gets a reply in under 60 seconds. We monitor it and send you a monthly report." },
              ].map((s) => (
                <div key={s.step} className="p-8 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border/50">
                  <div className="text-lime-400 text-sm font-bold tracking-widest mb-2">STEP {s.step}</div>
                  <h3 className="text-2xl font-bold mb-1">{s.title}</h3>
                  <div className="text-sm text-muted-foreground mb-4">{s.time}</div>
                  <p className="text-muted-foreground leading-relaxed">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why us / trust, honest signals, no fabricated testimonials */}
        <section id="trust" className="py-20 px-6 lg:px-12 relative" data-animate>
          <div className={`max-w-6xl mx-auto ${reveal("trust")}`}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Why it is low risk</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border/50">
                <h3 className="text-xl font-bold mb-3 text-lime-400">Guaranteed speed</h3>
                <p className="text-muted-foreground leading-relaxed">{GUARANTEE.body}</p>
              </div>
              <div className="p-8 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border/50">
                <h3 className="text-xl font-bold mb-3 text-lime-400">Sounds like you</h3>
                <p className="text-muted-foreground leading-relaxed">Replies are built from real emails your clinic has sent and answer what each person actually asked. You approve samples before go-live.</p>
              </div>
              <div className="p-8 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border/50">
                <h3 className="text-xl font-bold mb-3 text-lime-400">Run by a person</h3>
                <p className="text-muted-foreground leading-relaxed">We monitor every reply, get alerted on failures and fix them. Your front desk gets a copy of every message that goes out.</p>
              </div>
            </div>

            {/* Founder credential: a fact, not a quote. Real client quotes go in data/testimonials.ts. */}
            <div className="mt-12 p-8 md:p-10 rounded-3xl bg-gradient-to-br from-lime-400/10 to-emerald-400/10 border border-lime-400/30">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <img
                  src="/ayo.png"
                  alt="Ayokunle Ademola-John"
                  width={80}
                  height={80}
                  className="shrink-0 w-20 h-20 rounded-full bg-muted object-cover object-top shadow-lg"
                />
                <div className="text-center sm:text-left">
                  <h3 className="text-xl font-bold mb-2">Built and run by a doctor</h3>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    Ayokunle Ademola-John trained as a medical doctor (MD, 2018) and holds a Master of Public Health
                    (2026). He designs, builds and monitors every Lead Engine himself, so the person on your fit call
                    is the person running your system.
                  </p>
                </div>
              </div>
            </div>

            {/* Real testimonials render here automatically once data/testimonials.ts has entries. */}
            {testimonials.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                {testimonials.map((t) => (
                  <div
                    key={t.name}
                    className="p-8 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border/50"
                  >
                    {t.result ? <div className="text-lime-400 font-bold mb-3">{t.result}</div> : null}
                    <p className="text-muted-foreground mb-6 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                    <div className="font-semibold">
                      {t.name}
                      <span className="text-muted-foreground font-normal">, {t.title}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 px-6 lg:px-12 relative" data-animate>
          <div className={`max-w-3xl mx-auto ${reveal("faq")}`}>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Common questions</h2>
            </div>
            <div className="space-y-4">
              {HOME_FAQS.map((item) => (
                <details key={item.question} className="group p-6 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border/50">
                  <summary className="cursor-pointer font-semibold text-lg list-none flex justify-between items-center">
                    {item.question}
                    <span className="text-lime-400 transition-transform group-open:rotate-45 text-2xl leading-none">+</span>
                  </summary>
                  <p className="text-muted-foreground leading-relaxed mt-4">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 px-6 lg:px-12 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="p-12 rounded-3xl bg-gradient-to-br from-lime-400/10 to-emerald-400/10 border border-lime-400/30 backdrop-blur-sm">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Stop losing patients to slow replies</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Tell us where your inquiries come from. Our own contact form runs on the Lead Engine, so you can
                time the reply yourself.
              </p>
              <div className="flex justify-center items-center">
                <Link href="/contact">
                  <Button
                    onClick={() => trackEvent("cta_click", { cta: "home_final_start", destination: "/contact" })}
                    className="bg-gradient-to-r from-lime-400 to-emerald-400 hover:from-lime-500 hover:to-emerald-500 text-gray-900 px-12 py-4 rounded-full text-lg font-bold transition-all duration-500 hover:scale-110 shadow-2xl hover:shadow-lime-400/50"
                  >
                    Get started
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 lg:px-12 border-t border-border/50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-4">60-second inquiry replies for private clinics</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
              <div>
                <h4 className="font-bold mb-4">Offer</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link href="/audit" className="hover:text-lime-400">Free AI Readiness Audit</Link></li>
                  <li><Link href="/offer" className="hover:text-lime-400">Pricing</Link></li>
                  <li><Link href="/services" className="hover:text-lime-400">What we install</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Connect</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link href="/about" className="hover:text-lime-400">About</Link></li>
                  <li><Link href="/contact" className="hover:text-lime-400">Contact</Link></li>
                  <li><Link href="/automation" className="hover:text-lime-400">Automation Library</Link></li>
                  <li><Link href="/blog" className="hover:text-lime-400">Blog</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Legal</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link href="/terms" className="hover:text-lime-400">Terms of Service</Link></li>
                  <li><a href="https://ayothedoc.com/privacy" className="hover:text-lime-400">Privacy Policy</a></li>
                  <li><Link href="/refund" className="hover:text-lime-400">Refund &amp; Cancellation</Link></li>
                </ul>
              </div>
            </div>
            <div className="mt-10 border-t border-border/50 pt-6 text-center text-sm text-muted-foreground">
              AIOS is an AI operations and automation service by Ayothedoc.{" "}
              <a href="https://ayothedoc.com/about" className="underline hover:text-lime-400">
                About Ayothedoc
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
