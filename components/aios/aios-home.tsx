"use client"

import { WorkflowArt } from "@/components/motion/workflow-art"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import { trackEvent } from "@/lib/analytics"
import { testimonials } from "@/data/testimonials"
import { faqPageJsonLd, type FaqEntry } from "@/lib/structured-data"
import { GUARANTEE, PLANS, REACTIVATION, SETUP_WAIVER, usd } from "@/lib/aios-offer"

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
      "A reactivation campaign starts within 7 days of kickoff and runs for 14 days. The Lead Engine goes live within 7 days of its own kickoff.",
  },
  {
    question: "What does it cost?",
    answer: `The reactivation campaign has no setup fee and no monthly fee: ${usd(REACTIVATION.perBooking)} per booked consultation, and nothing if it books none. The Lead Engine afterwards is ${usd(PLANS[0].monthly)} a month, month to month.`,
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
              Old inquiries turned into
              <br />{" "}
              <span className="bg-gradient-to-r from-lime-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                booked consultations.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
              Every clinic has a list of people who asked about a treatment and never booked. We run a{" "}
              {REACTIVATION.days}-day campaign to that list in your clinic&apos;s voice. No setup fee, no monthly fee:{" "}
              <strong className="text-foreground">{usd(REACTIVATION.perBooking)} per booked consultation</strong>, and
              nothing if it books none.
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
              Want to see how it replies?{" "}
              <Link
                href="/demo"
                onClick={() => trackEvent("cta_click", { cta: "home_hero_demo", destination: "/demo" })}
                className="font-medium text-lime-400 hover:underline"
              >
                Watch the live demo
              </Link>
              .
            </p>

            <p className="text-sm text-muted-foreground -mt-8 mb-14">{REACTIVATION.short}</p>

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
            <h2 className="text-3xl md:text-5xl font-bold mb-6">You already paid for these leads.</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Each person who filled in your form cost you ad spend or a referral. Some booked. Many got a slow reply,
              went quiet and are still sitting in your inbox or CRM. They already know your clinic and already wanted
              the treatment.
            </p>
            <p className="text-xl font-semibold">
              We bring them back and put consultations on your calendar. You pay only when one books.
            </p>
          </div>
        </section>

        {/* How the campaign works */}
        <section id="pillars" className="py-20 px-6 lg:px-12 relative" data-animate>
          <div className={`max-w-6xl mx-auto ${reveal("pillars")}`}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">How the campaign works</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Done for you from start to finish. Your front desk only handles the people who book.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Your list",
                  body: "You export first names and emails of people who asked in the last 12 months and never booked. No health details needed.",
                },
                {
                  title: "Your clinic's voice",
                  body: "We write three short emails from replies your team has already sent. You approve every word before anything goes out.",
                },
                {
                  title: "Replies answered in 60 seconds",
                  body: "When someone writes back, they get a personal answer and your booking link within a minute. Booking questions only, never clinical advice.",
                },
                {
                  title: "You pay per booking",
                  body: "We count consultations booked through the campaign link and share the log. That number is your invoice.",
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
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">Start with one campaign</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                No setup fee and no monthly fee. {REACTIVATION.short}
              </p>
            </div>
            <div className="mx-auto max-w-2xl rounded-2xl border border-lime-400/60 bg-lime-400/5 p-8 text-center">
              <h3 className="text-2xl font-bold">{REACTIVATION.name}</h3>
              <div className="mt-6 flex items-end justify-center gap-2">
                <span className="text-4xl font-bold">{usd(REACTIVATION.perBooking)}</span>
                <span className="pb-1 text-muted-foreground">per booked consultation</span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{REACTIVATION.body}</p>
            </div>

            <h3 className="mt-16 mb-2 text-center text-2xl font-bold">Then keep new inquiries from going cold</h3>
            <p className="mb-8 text-center text-muted-foreground">
              After your campaign, the Lead Engine answers every new inquiry in under 60 seconds. {GUARANTEE.short}
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {PLANS.map((plan) => (
                <div key={plan.id} className="rounded-2xl border border-border/50 bg-card/50 p-8">
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p className="mt-2 text-muted-foreground">{plan.tagline}</p>
                  <div className="mt-6 flex items-end gap-2">
                    <span className="text-4xl font-bold">{usd(plan.monthly)}</span>
                    <span className="pb-1 text-muted-foreground">/month</span>
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    + {usd(plan.setup)} one-time setup ({SETUP_WAIVER})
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
                  See full pricing
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="py-20 px-6 lg:px-12 relative" data-animate>
          <div className={`max-w-5xl mx-auto ${reveal("how")}`}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">First bookings inside 3 weeks</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: "01", title: "Fit call", time: "15 minutes", body: "We look at how many people asked and never booked, what your front desk says today and where patients should book." },
                { step: "02", title: "Build", time: "Days 1 to 7", body: "You export the list. We write the three emails in your clinic's voice and you approve them." },
                { step: "03", title: "Campaign", time: "Days 8 to 21", body: "The emails go out, every reply is answered within 60 seconds and you get a log of every booking." },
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
                <h3 className="text-xl font-bold mb-3 text-lime-400">Nothing upfront</h3>
                <p className="text-muted-foreground leading-relaxed">{REACTIVATION.body}</p>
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
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Find out what your old inquiries are worth</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Tell us roughly how many people asked in the last year and never booked. Our own contact form runs on the Lead Engine, so you can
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
              <h3 className="text-2xl font-bold mb-4">Booked consultations from the inquiries you already have</h3>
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
