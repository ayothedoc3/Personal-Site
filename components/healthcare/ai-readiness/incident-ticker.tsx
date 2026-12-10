import { tickerItems } from "@/lib/ai-readiness-content"

function TickerList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className={hidden ? "ai-readiness-marquee-copy flex w-max" : "ai-readiness-marquee-list flex w-max"}
      aria-hidden={hidden || undefined}
    >
      {tickerItems.map((item) => (
        <li key={`${item.isoDate}-${hidden ? "copy" : "live"}`} className="ai-readiness-marquee-item px-3">
          <a
            href={item.source.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={hidden ? -1 : undefined}
            className="ai-readiness-marquee-card flex w-[22rem] items-start gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-left hover:border-teal-600/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 sm:w-[28rem]"
          >
            <time dateTime={item.isoDate} className="shrink-0 text-xs font-semibold text-teal-700 dark:text-teal-400">
              {item.source.date.replace("Decision of ", "")}
            </time>
            <span className="text-sm leading-snug text-foreground">{item.text}</span>
            <span className="sr-only"> Source: {item.source.name}. Opens in a new tab.</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function IncidentTicker() {
  return (
    <div className="ai-readiness-marquee relative overflow-hidden">
      <div className="ai-readiness-marquee-track flex w-max">
        <TickerList />
        <TickerList hidden />
      </div>
    </div>
  )
}
