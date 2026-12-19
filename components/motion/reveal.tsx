"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import styles from "./reveal.module.css"

/** Plays its children's step, tick and line animations once, when scrolled into view. */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<"idle" | "armed" | "live">("idle")

  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return
    setState("armed")
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("live")
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const stateClass = state === "armed" ? styles.armed : state === "live" ? `${styles.armed} ${styles.live}` : ""
  return (
    <div ref={ref} className={`${stateClass} ${className}`}>
      {children}
    </div>
  )
}
