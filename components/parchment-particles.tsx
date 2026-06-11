"use client"

import { useEffect, useState } from "react"

/** Subtle floating parchment particles. Disabled for reduced motion. */
export function ParchmentParticles({ count = 14 }: { count?: number }) {
  const [enabled, setEnabled] = useState(false)
  const [seeds, setSeeds] = useState<
    { left: number; size: number; duration: number; delay: number }[]
  >([])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    setEnabled(true)
    setSeeds(
      Array.from({ length: count }).map(() => ({
        left: Math.random() * 100,
        size: 4 + Math.random() * 8,
        duration: 8 + Math.random() * 10,
        delay: Math.random() * 10,
      })),
    )
  }, [count])

  if (!enabled) return null

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {seeds.map((s, i) => (
        <span
          key={i}
          className="animate-float absolute bottom-0 rounded-full bg-accent/30"
          style={{
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
