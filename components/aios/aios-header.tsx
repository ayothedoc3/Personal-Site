"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { trackEvent } from "@/lib/analytics"
import { AiosCharacter, CHARACTERS, CHARACTER_ORDER } from "@/components/aios/characters"

type MenuLink = { href: string; label: string; note?: string }

const HOW_LINKS: MenuLink[] = [
  { href: "/#how", label: "How setup works", note: "Fit call to live in 24 to 36 hours" },
  { href: "/#day", label: "A day on shift", note: "What your team does while you work" },
  { href: "/demo", label: "Watch the live demo", note: "See a lead answered in real time" },
  { href: "/#guarantee", label: "The 60-Second Guarantee", note: "Or your setup fee back" },
]

const RESOURCE_LINKS: MenuLink[] = [
  { href: "/blog", label: "Blog" },
  { href: "/automation", label: "Automation library" },
  { href: "/audit", label: "Free AI readiness audit" },
  { href: "/about", label: "About" },
]

const MORE_ROLES = [
  "Social Media Manager",
  "SEO Specialist",
  "Sales Manager",
  "Copywriter",
  "Executive Assistant",
  "Customer Support",
]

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

export function AiosHeader() {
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

  const menuProps = (id: string) => ({
    onMouseEnter: () => setOpenMenu(id),
    onMouseLeave: () => setOpenMenu((current) => (current === id ? null : current)),
    onBlur: (e: React.FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenMenu((current) => (current === id ? null : current))
    },
  })

  const trigger = (id: string, label: string) => (
    <button
      type="button"
      aria-expanded={openMenu === id}
      aria-controls={`aios-menu-${id}`}
      onClick={() => setOpenMenu((current) => (current === id ? null : id))}
      className="flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[15px] font-medium text-[#1D1B3A] transition-colors hover:bg-[#1D1B3A]/5"
    >
      {label}
      <Chevron open={openMenu === id} />
    </button>
  )

  const panelClass = (id: string) =>
    `absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 ${openMenu === id ? "block" : "hidden"}`

  const linkList = (links: MenuLink[]) => (
    <ul className="flex flex-col gap-1">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} onClick={close} className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F3EEFF]">
            <span className="block font-semibold text-[#1D1B3A]">{l.label}</span>
            {l.note ? <span className="block text-sm text-[#55536E]">{l.note}</span> : null}
          </Link>
        </li>
      ))}
    </ul>
  )

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[#EADFD3] bg-white/90 shadow-sm shadow-[#1D1B3A]/5 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1208px] items-center justify-between gap-4 px-6 py-3">
        <Link href="/" onClick={close} className="flex items-baseline gap-2 text-[#1D1B3A]">
          <span className="text-[22px] font-bold tracking-tight">AIOS</span>
          <span className="hidden text-sm font-medium text-[#55536E] sm:inline">by Ayothedoc</span>
        </Link>

        <nav ref={navRef} aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <div className="relative" {...menuProps("team")}>
            {trigger("team", "AI employees")}
            <div id="aios-menu-team" className={panelClass("team")}>
              <div className="grid w-[640px] grid-cols-2 gap-6 rounded-3xl border border-[#EADFD3] bg-white p-5 shadow-xl shadow-[#1D1B3A]/10">
                <div>
                  <div className="px-3 pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#B93A1E]">
                    Your starting team
                  </div>
                  <ul className="flex flex-col gap-1">
                    {CHARACTER_ORDER.map((id) => (
                      <li key={id}>
                        <Link
                          href="/#team"
                          onClick={close}
                          className="flex items-center gap-3 rounded-xl px-3 py-1.5 font-semibold text-[#1D1B3A] transition-colors hover:bg-[#F3EEFF]"
                        >
                          <AiosCharacter id={id} decorative className="h-auto w-9 flex-none" />
                          {CHARACTERS[id].name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="px-3 pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#55536E]">
                    Add to your team
                  </div>
                  <ul className="flex flex-col gap-1">
                    {MORE_ROLES.map((role) => (
                      <li key={role}>
                        <Link
                          href="/#roles"
                          onClick={close}
                          className="block rounded-xl px-3 py-2 text-[#1D1B3A] transition-colors hover:bg-[#F3EEFF]"
                        >
                          {role}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href="/#roles" onClick={close} className="block rounded-xl px-3 py-2 font-semibold text-[#B93A1E] hover:bg-[#F3EEFF]">
                        See all roles
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="relative" {...menuProps("how")}>
            {trigger("how", "How it works")}
            <div id="aios-menu-how" className={panelClass("how")}>
              <div className="w-[340px] rounded-3xl border border-[#EADFD3] bg-white p-3 shadow-xl shadow-[#1D1B3A]/10">
                {linkList(HOW_LINKS)}
              </div>
            </div>
          </div>

          <div className="relative" {...menuProps("resources")}>
            {trigger("resources", "Resources")}
            <div id="aios-menu-resources" className={panelClass("resources")}>
              <div className="w-[260px] rounded-3xl border border-[#EADFD3] bg-white p-3 shadow-xl shadow-[#1D1B3A]/10">
                {linkList(RESOURCE_LINKS)}
              </div>
            </div>
          </div>

          <Link
            href="/#pricing"
            onClick={close}
            className="flex min-h-11 items-center rounded-full px-3 text-[15px] font-medium text-[#1D1B3A] transition-colors hover:bg-[#1D1B3A]/5"
          >
            Pricing
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://ayothedoc.com"
            className="hidden text-sm font-medium text-[#55536E] transition-colors hover:text-[#1D1B3A] xl:inline"
          >
            Ayothedoc Healthcare
          </a>
          <Link
            href="/contact"
            onClick={() => {
              close()
              trackEvent("cta_click", { cta: "header_fit_call", destination: "/contact" })
            }}
            className="flex min-h-11 items-center whitespace-nowrap rounded-full bg-[#1D1B3A] px-4 text-[15px] font-semibold text-white transition-transform duration-200 hover:scale-[1.03] sm:px-5"
          >
            Book a fit call
          </Link>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="aios-mobile-menu"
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

      <div id="aios-mobile-menu" className={`${mobileOpen ? "block" : "hidden"} border-t border-[#EADFD3] bg-white lg:hidden`}>
        <div className="mx-auto flex max-h-[calc(100vh-72px)] max-w-[1208px] flex-col gap-6 overflow-y-auto px-6 py-6">
          <div>
            <div className="pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#B93A1E]">AI employees</div>
            <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {CHARACTER_ORDER.map((id) => (
                <li key={id}>
                  <Link href="/#team" onClick={close} className="flex min-h-11 items-center gap-3 font-semibold text-[#1D1B3A]">
                    <AiosCharacter id={id} decorative className="h-auto w-9 flex-none" />
                    {CHARACTERS[id].name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#roles" onClick={close} className="flex min-h-11 items-center font-semibold text-[#B93A1E]">
                  See all roles
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#55536E]">How it works</div>
            <ul>
              {HOW_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={close} className="flex min-h-11 items-center font-medium text-[#1D1B3A]">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#pricing" onClick={close} className="flex min-h-11 items-center font-medium text-[#1D1B3A]">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#55536E]">Resources</div>
            <ul>
              {RESOURCE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={close} className="flex min-h-11 items-center font-medium text-[#1D1B3A]">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href="https://ayothedoc.com" className="flex min-h-11 items-center font-medium text-[#55536E]">
                  Ayothedoc Healthcare
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  )
}
