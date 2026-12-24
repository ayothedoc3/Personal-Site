import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { sites } from "@/lib/site-config"
import { TrackedLink } from "@/components/tracked-link"

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#B93A1E]">
      {children}
    </div>
  )
}

export interface Crumb {
  label: string
  href?: string
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${sites.healthcare.url}${c.href}` } : {}),
    })),
  }
  return (
    <nav aria-label="Breadcrumb" className="mb-7">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ol className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#55536E]">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {c.href ? (
              <Link href={c.href} className="underline-offset-4 hover:text-[#1D1B3A] hover:underline">
                {c.label}
              </Link>
            ) : (
              <span className="text-[#1D1B3A]" aria-current="page">
                {c.label}
              </span>
            )}
            {i < items.length - 1 ? <span aria-hidden>/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string
  title: string
  intro?: string
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h1 className="mt-4 text-[clamp(2.25rem,4.6vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-[#1D1B3A] text-balance">
        {title}
      </h1>
      {intro ? <p className="mt-5 text-lg leading-relaxed text-[#3D3B57] sm:text-xl">{intro}</p> : null}
    </div>
  )
}

export function CheckList({ items, columns = 2 }: { items: string[]; columns?: 1 | 2 | 3 }) {
  const cols = columns === 3 ? "sm:grid-cols-3" : columns === 1 ? "" : "sm:grid-cols-2"
  return (
    <ul className={`grid gap-3 ${cols}`}>
      {items.map((it) => (
        <li key={it} className="flex items-start gap-3 rounded-2xl border border-[#EADFD3] bg-white px-4 py-3.5">
          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#1D1B3A]" aria-hidden>
            <Check className="h-3 w-3 text-white" strokeWidth={3} />
          </span>
          <span className="text-[15px] font-medium text-[#1D1B3A]">{it}</span>
        </li>
      ))}
    </ul>
  )
}

export function CTASection({
  heading,
  label,
  href = "/contact",
}: {
  heading: string
  label: string
  href?: string
}) {
  return (
    <section>
      <div className="mx-auto max-w-[1208px] px-6 py-20 lg:py-24">
        <div className="rounded-[32px] bg-[#1D1B3A] px-8 py-16 text-center text-white">
          <h2 className="mx-auto max-w-3xl text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-tight text-balance">
            {heading}
          </h2>
          <div className="mt-8">
            <TrackedLink
              href={href}
              eventParams={{ site: "healthcare", cta: label, destination: href }}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-white px-7 text-base font-semibold text-[#1D1B3A] transition-transform duration-200 hover:scale-[1.03]"
            >
              {label}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  )
}

export function StatusLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex rounded-full bg-[#FFE1D2] px-3 py-1 text-xs font-semibold text-[#B93A1E]">
      {children}
    </span>
  )
}
