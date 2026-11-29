"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import type { DoorAccess } from "@/lib/date"
import { getAllProgress } from "@/lib/storage"
import { settleSpring } from "@/lib/motion"
import Hut from "./Hut"

export type PathStation = {
  day: number
  token: string
  occasion?: string
  access: DoorAccess
}

type Props = {
  stations: PathStation[]
  todayDay: number | null
}

/*
 * Der Weg wird in Prozent der Spaltenbreite gerechnet (Breite = 100).
 * So passen Häuser und Lichterkette auf jedem Bildschirm exakt zusammen.
 */
const HUT_RATIO = 198 / 160
const HUT_W = 44
const HUT_H = HUT_W * HUT_RATIO
const STEP = HUT_H * 0.62
const FINALE_W = 62
const FINALE_H = FINALE_W * HUT_RATIO
const TOP_PAD = 4
/* Dachspitze im Haus: dort hängt die Kette */
const APEX_X = 0.5
const APEX_Y = 0.125

const BULB_T = [0.13, 0.255, 0.38, 0.505, 0.63, 0.755, 0.88]
const BULB_TONES = ["gold", "white", "green", "rose"]

type Slot = { x: number; y: number; w: number; h: number }

function buildPath(count: number) {
  const slots: Slot[] = []
  for (let i = 0; i < count - 1; i++) {
    // links, rechts, links … und dazu ein sanftes Pendeln, damit der Weg sich schlängelt
    const base = i % 2 === 0 ? 4 : 52
    slots.push({
      x: base + 3.5 * Math.sin(i * 0.62),
      y: TOP_PAD + i * STEP,
      w: HUT_W,
      h: HUT_H,
    })
  }
  const last = slots[slots.length - 1]
  slots.push({
    x: (100 - FINALE_W) / 2,
    y: last.y + HUT_H * 0.8,
    w: FINALE_W,
    h: FINALE_H,
  })
  const finale = slots[slots.length - 1]
  return { slots, height: finale.y + finale.h + 3 }
}

function apex(slot: Slot) {
  return { x: slot.x + slot.w * APEX_X, y: slot.y + slot.h * APEX_Y }
}

const r = (n: number) => Number(n.toFixed(2))

export default function PathView({ stations, todayDay }: Props) {
  const reduced = useReducedMotion()
  const todayRef = useRef<HTMLLIElement | null>(null)
  const [opened, setOpened] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const progress = getAllProgress()
    const map: Record<string, boolean> = {}
    for (const [k, v] of Object.entries(progress)) {
      map[k] = Boolean(v.unpacked)
    }
    setOpened(map)
  }, [])

  useEffect(() => {
    const el = todayRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top
    if (top > 80 && top < window.innerHeight * 0.72) return
    const t = window.setTimeout(() => {
      todayRef.current?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "center",
      })
    }, reduced ? 0 : 480)
    return () => window.clearTimeout(t)
  }, [todayDay, reduced])

  const { slots, height } = buildPath(stations.length)
  const pct = (y: number) => `${r((y / height) * 100)}%`

  return (
    <div className="path-wrap" style={{ aspectRatio: `100 / ${r(height)}` }}>
      <div className="chain" aria-hidden="true">
        {slots.slice(0, -1).map((slot, i) => {
          const a = apex(slot)
          const b = apex(slots[i + 1])
          const sag = 9
          const cx = (a.x + b.x) / 2
          const cy = (a.y + b.y) / 2 + sag
          const pad = 4
          const bx = Math.min(a.x, b.x) - pad
          const by = a.y - pad
          const bw = Math.abs(b.x - a.x) + pad * 2
          const bh = b.y - a.y + pad * 2 + sag / 2
          // Solange das Zielhaus noch zu ist, bleibt auch die Kette dorthin dunkel
          const lit = stations[i + 1].access !== "locked"

          return (
            <motion.svg
              key={stations[i].token}
              className={lit ? "chain-span" : "chain-span is-dark"}
              viewBox={`${r(bx)} ${r(by)} ${r(bw)} ${r(bh)}`}
              style={{
                left: `${r(bx)}%`,
                top: pct(by),
                width: `${r(bw)}%`,
                height: pct(bh),
              }}
              initial={reduced ? "on" : "off"}
              whileInView="on"
              viewport={{ once: true, margin: "0px 0px -70px 0px" }}
            >
              <motion.path
                className="chain-wire"
                d={`M${r(a.x)} ${r(a.y)}Q${r(cx)} ${r(cy)} ${r(b.x)} ${r(b.y)}`}
                variants={{
                  off: { pathLength: 0, opacity: 0 },
                  on: { pathLength: 1, opacity: 1 },
                }}
                transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
              />
              {BULB_T.map((t, k) => {
                const u = 1 - t
                const px = u * u * a.x + 2 * t * u * cx + t * t * b.x
                const py = u * u * a.y + 2 * t * u * cy + t * t * b.y
                const tone = BULB_TONES[(k + i) % BULB_TONES.length]
                return (
                  <motion.g
                    key={k}
                    variants={{ off: { opacity: 0 }, on: { opacity: 1 } }}
                    transition={{ duration: 0.25, delay: 0.3 + k * 0.08 }}
                  >
                    <g
                      className={`chain-bulb tone-${tone} ${
                        k % 2 === 0 ? "chain-a" : "chain-b"
                      }`}
                    >
                      <circle
                        className="chain-halo"
                        cx={r(px)}
                        cy={r(py + 1.7)}
                        r="3.4"
                        fill={`url(#halo-${tone})`}
                      />
                      <rect
                        className="chain-socket"
                        x={r(px - 0.42)}
                        y={r(py - 0.1)}
                        width="0.84"
                        height="0.9"
                        rx="0.2"
                      />
                      <ellipse
                        className="chain-glass"
                        cx={r(px)}
                        cy={r(py + 1.85)}
                        rx="0.9"
                        ry="1.28"
                      />
                    </g>
                  </motion.g>
                )
              })}
            </motion.svg>
          )
        })}
      </div>

      <ol className="path-list">
        {stations.map((station, i) => {
          const slot = slots[i]
          const isToday = station.access === "today"
          const isPast = station.access === "past"
          const isLocked = station.access === "locked"
          const done = opened[String(station.day)]
          const isFinale = i === stations.length - 1
          const side = isFinale ? 0 : i % 2 === 0 ? -24 : 24

          let status = "Wartet"
          let statusClass = "is-wait"
          if (isLocked) {
            status = "Noch zu"
            statusClass = "is-shut"
          } else if (done) {
            status = "Auf"
            statusClass = "is-done-label"
          } else if (isToday) {
            status = "Heute"
            statusClass = "is-now"
          }

          const hut = (
            <Hut
              day={station.day}
              occasion={station.occasion}
              status={status}
              statusClass={statusClass}
              tilt={isToday || isFinale ? "0" : i % 2 === 0 ? "l" : "r"}
              round={i % 2 === 1 && !isFinale}
              chimney={i % 3 === 0 || isToday}
              icicles={i % 2 === 0}
              star={isFinale}
              smoke={isToday}
              bow={isToday || isFinale || Boolean(done)}
              lights={!isLocked}
            />
          )

          return (
            <motion.li
              key={station.token}
              ref={isToday ? todayRef : undefined}
              className={[
                "path-station",
                isToday ? "is-today" : "",
                isPast ? "is-past" : "",
                isLocked ? "is-locked" : "",
                isFinale ? "is-finale" : "",
                done ? "is-done" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              style={{
                left: `${r(slot.x)}%`,
                top: pct(slot.y),
                width: `${slot.w}%`,
              }}
              initial={
                reduced
                  ? { opacity: 1, x: 0, y: 0, scale: 1 }
                  : { opacity: 0, x: side, y: 22, scale: 0.92 }
              }
              whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -32px 0px" }}
              transition={settleSpring}
            >
              {isLocked ? (
                <div className="hut-hit" aria-disabled="true">
                  {hut}
                </div>
              ) : (
                <Link
                  href={`/t/${station.token}`}
                  className="path-link hut-hit"
                  aria-current={isToday ? "date" : undefined}
                >
                  {hut}
                </Link>
              )}
            </motion.li>
          )
        })}
      </ol>
    </div>
  )
}
