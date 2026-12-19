"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { trackEvent } from "@/lib/analytics"

type MenuLink = { href: string; label: string; note?: string }

const SERVICE_LINKS: MenuLink[] = [
  { href: "/healthcare-ai-pilot-readiness", label: "Pilot Readiness Sprint", note: "One use case, one decision-ready plan" },
  { href: "/solutions/healthcare-ai-consulting", label: "AI Readiness and Strategy", note: "Choose and prioritise the right use cases" },
  { href: "/solutions/ai-intelligent-automation", label: "AI Workflow Automation", note: "Human-supervised agents and automations" },
  { href: "/solutions/healthcare-ai-product-development", label: "AI Product and Prototype Delivery", note: "From idea to a testable prototype" },
  { href: "/solutions/healthcare-ai-governance", label: "AI Safety, Privacy and Governance", note: "Controls, evaluation and monitoring" },
]

const AUDIENCE_LINKS: MenuLink[] = [
  { href: "/who-we-help/healthtech-startups", label: "Healthtech startups" },
  { href: "/who-we-help/healthcare-organisations", label: "Healthcare organisations" },
  { href: "/who-we-help/medtech-robotics-companies", label: "MedTech and digital health teams" },
  { href: "/who-we-help/africa-market-entry", label: "Teams entering African markets" },
]

const RESOURCE_LINKS: MenuLink[] = [
  { href: "/case-studies", label: "Case studies" },
  { href: "/method", label: "Method" },
  { href: "/insights", label: "Insights" },
  { href: "/tools/de-identify", label: "De-identification demo" },
  { href: "/ai-readiness", label: "Safe AI for clinics" },
]

const MENUS: { id: string; label: string; links: MenuLink[]; all: MenuLink; width: string }[] = [
  { id: "services", label: "Services", links: SERVICE_LINKS, all: { href: "/solutions", label: "All services" }, width: "w-[380px]" },
  { id: "audiences", label: "Who we help", links: AUDIENCE_LINKS, all: { href: "/who-we-help", label: "Everyone we help" }, width: "w-[300px]" },
  { id: "resources", label: "Resources", links: RESOURCE_LINKS, all: { href: "/about", label: "About Ayothedoc" }, width: "w-[260px]" },
]

const SPRINT = "/healthcare-ai-pilot-readiness"

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function HealthcareHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("pointerdown", onPointer)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onPointer)
    }
  }, [])

  const close = () => {
    setOpenMenu(null)
    setMobileOpen(false)
  }

  const navLink =
    "flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[15px] font-medium text-[#1D1B3A] transition-colors hover:bg-[#1D1B3A]/5"

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[#EADFD3] bg-white/90 shadow-sm shadow-[#1D1B3A]/5 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1208px] items-center justify-between gap-4 px-6 py-3">
        <Link href="/" onClick={close} aria-label="Ayothedoc home" className="flex items-baseline gap-2 text-[#1D1B3A]">
          <span className="text-[22px] font-bold tracking-tight">Ayothedoc</span>
          <span className="hidden text-sm font-medium text-[#55536E] sm:inline">Healthcare AI</span>
        </Link>

        <nav ref={navRef} aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {MENUS.map((menu) => (
            <div
              key={menu.id}
              className="relative"
              onMouseEnter={() => setOpenMenu(menu.id)}
              onMouseLeave={() => setOpenMenu((current) => (current === menu.id ? null : current))}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node))
                  setOpenMenu((current) => (current === menu.id ? null : current))
              }}
            >
              <button
                type="button"
                aria-expanded={openMenu === menu.id}
                aria-controls={`hc-menu-${menu.id}`}
                onClick={() => setOpenMenu((current) => (current === menu.id ? null : menu.id))}
                className={navLink}
              >
                {menu.label}
                <Chevron open={openMenu === menu.id} />
              </button>
              <div
                id={`hc-menu-${menu.id}`}
                className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 ${openMenu === menu.id ? "block" : "hidden"}`}
              >
                <div className={`${menu.width} rounded-3xl border border-[#EADFD3] bg-white p-3 shadow-xl shadow-[#1D1B3A]/10`}>
                  <ul className="flex flex-col gap-1">
                    {menu.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} onClick={close} className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F3EEFF]">
                          <span className="block font-semibold text-[#1D1B3A]">{l.label}</span>
                          {l.note ? <span className="block text-sm text-[#55536E]">{l.note}</span> : null}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href={menu.all.href}
                        onClick={close}
                        className="block rounded-xl px-3 py-2.5 font-semibold text-[#B93A1E] transition-colors hover:bg-[#F3EEFF]"
                      >
                        {menu.all.label}
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ))}
          <Link href="/contact" onClick={close} className={navLink}>
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://aios.ayothedoc.com"
            className="hidden text-sm font-medium text-[#55536E] transition-colors hover:text-[#1D1B3A] xl:inline"
          >
            AIOS
          </a>
          <Link
            href={SPRINT}
            onClick={() => {
              close()
              trackEvent("cta_click", { site: "healthcare", cta: "header_readiness_sprint", destination: SPRINT })
            }}
            className="flex min-h-11 items-center whitespace-nowrap rounded-full bg-[#1D1B3A] px-4 text-[15px] font-semibold text-white transition-transform duration-200 hover:scale-[1.03] sm:px-5"
          >
            <span className="sm:hidden">Start a sprint</span>
            <span className="hidden sm:inline">Start a Readiness Sprint</span>
          </Link>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="hc-mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#1D1B3A] hover:bg-[#1D1B3A]/5 lg:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              {mobileOpen ? (
                <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div id="hc-mobile-menu" className={`${mobileOpen ? "block" : "hidden"} border-t border-[#EADFD3] bg-white lg:hidden`}>
        <div className="mx-auto flex max-h-[calc(100vh-72px)] max-w-[1208px] flex-col gap-6 overflow-y-auto px-6 py-6">
          {MENUS.map((menu, i) => (
            <div key={menu.id}>
              <div
                className={`pb-2 text-xs font-semibold uppercase tracking-[0.12em] ${i === 0 ? "text-[#B93A1E]" : "text-[#55536E]"}`}
              >
                {menu.label}
              </div>
              <ul>
                {[...menu.links, menu.all].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={close} className="flex min-h-11 items-center font-medium text-[#1D1B3A]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link href="/contact" onClick={close} className="flex min-h-11 items-center font-semibold text-[#1D1B3A]">
            Contact
          </Link>
        </div>
      </div>
    </header>
  )
}
