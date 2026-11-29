"use client"

import { motion } from "motion/react"

const COLORS = ["#f6dc9c", "#e6b65a", "#fff8ec", "#cf2a33", "#2f7a58"]

const PARTICLES = Array.from({ length: 26 }, (_, i) => {
  // goldener Winkel: gleichmäßig verteilt, ohne nach Raster auszusehen
  const angle = i * 2.39996 - Math.PI / 2
  const reach = 70 + ((i * 37) % 80)
  return {
    id: i,
    x: Math.cos(angle) * reach,
    y: Math.sin(angle) * reach * 0.9,
    fall: 40 + ((i * 13) % 50),
    spin: (i % 2 === 0 ? 1 : -1) * (120 + ((i * 29) % 200)),
    size: 7 + ((i * 5) % 9),
    color: COLORS[i % COLORS.length],
    kind: i % 3,
    delay: (i % 6) * 0.018,
    duration: 1.05 + ((i * 7) % 5) * 0.11,
  }
})

/** Sternenregen aus der Mitte des Elternelements. Einmalig, dann unsichtbar. */
export default function Burst() {
  return (
    <span className="burst" aria-hidden="true">
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="burst-bit"
          style={{ width: p.size, height: p.size, color: p.color }}
          initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
          animate={{
            x: [0, p.x, p.x * 1.12],
            y: [0, p.y, p.y + p.fall],
            scale: [0, 1.15, 0.7],
            rotate: [0, p.spin * 0.6, p.spin],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            times: [0, 0.38, 1],
            ease: ["easeOut", "easeIn"],
          }}
        >
          {p.kind === 0 ? (
            <svg viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.5-10.2-12-12 7.5-1.8 11.1-5.4 12-12z"
              />
            </svg>
          ) : p.kind === 1 ? (
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="6" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M12 1l3.1 7.4 8 .7-6.1 5.2 1.9 7.8L12 17.9 5.1 22.1l1.9-7.8L.9 9.1l8-.7z"
              />
            </svg>
          )}
        </motion.span>
      ))}
    </span>
  )
}
