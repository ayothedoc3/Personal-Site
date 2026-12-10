import type { SourceRef } from "@/lib/ai-readiness-content"

export function SourceCite({ source }: { source: SourceRef }) {
  return (
    <li>
      <a
        href={source.href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-border underline-offset-2 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
      >
        {source.name}
      </a>
      <span aria-hidden="true"> · </span>
      <span>{source.date}</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </li>
  )
}

export function SourceList({ sources }: { sources: readonly SourceRef[] }) {
  return (
    <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-muted-foreground">
      {sources.map((source) => (
        <SourceCite key={source.id} source={source} />
      ))}
    </ul>
  )
}
