"use client"

import { useInView } from "motion/react"
import { useId, useMemo, useRef, useSyncExternalStore } from "react"
import {
  openedDays,
  progressSnapshot,
  subscribeProgress,
} from "@/lib/storage"

type Props = {
  /** Diese Kugel (oder am 24. der Stern) fällt gerade frisch an den Baum. */
  dropDay?: number
  /** Am Wegende: die Kugeln erscheinen nacheinander, sobald der Baum sichtbar ist. */
  cascade?: boolean
}

const CX = 120
const STAR_DAY = 24

/* Vier Etagen: Spitze, Unterkante, halbe Breite, Anzahl der Zweigspitzen */
const TIERS = [
  { top: 40, base: 104, hw: 44, tips: 3 },
  { top: 72, base: 150, hw: 66, tips: 4 },
  { top: 112, base: 198, hw: 88, tips: 5 },
  { top: 154, base: 248, hw: 106, tips: 6 },
]

function sideEdge(top: number, base: number, hw: number, dir: 1 | -1) {
  const x = CX + dir * hw
  // leicht eingezogene Flanke, wie bei einer echten Tanne
  return `M${CX} ${top}Q${CX + dir * hw * 0.42} ${top + (base - top) * 0.64} ${x} ${base}`
}

function tierPath({ top, base, hw, tips }: (typeof TIERS)[number]) {
  const step = (2 * hw) / tips
  let d = sideEdge(top, base, hw, 1)
  for (let i = 0; i < tips; i++) {
    const x0 = CX + hw - i * step
    const x1 = x0 - step
    d += `Q${(x0 + x1) / 2} ${base - 11} ${x1} ${base}`
  }
  return `${d}Q${CX - hw * 0.42} ${top + (base - top) * 0.64} ${CX} ${top}Z`
}

const TIER_PATHS = TIERS.map(tierPath)

/* 23 Plätze für die Kugeln, von oben nach unten: 3 + 5 + 7 + 8 */
const SLOTS: [number, number][] = [
  [120, 66],
  [104, 90],
  [137, 92],
  [94, 120],
  [147, 119],
  [120, 132],
  [80, 142],
  [161, 142],
  [86, 165],
  [121, 167],
  [155, 165],
  [64, 188],
  [100, 187],
  [141, 188],
  [177, 188],
  [78, 213],
  [120, 212],
  [163, 213],
  [46, 238],
  [84, 237],
  [121, 239],
  [157, 237],
  [195, 238],
]

/** Verteilt die Tage quer über den Baum, damit er gleichmäßig voll wird. */
function slotFor(day: number) {
  return SLOTS[(day * 7) % SLOTS.length]
}

const TONES = ["red", "gold", "pearl"] as const
const TONE_STOPS: Record<(typeof TONES)[number], [string, string, string]> = {
  red: ["#ff7a78", "#d8232f", "#8c111c"],
  gold: ["#fff0b8", "#e9b84f", "#a8731c"],
  pearl: ["#ffffff", "#f6e8cf", "#cdb692"],
}

const STAR =
  "M120 11l4.4 10.3 11.2 1-8.5 7.4 2.6 10.9L120 34.8l-9.7 5.8 2.6-10.9-8.5-7.4 11.2-1z"

function caption(baubles: number, star: boolean, dropDay?: number) {
  if (dropDay === STAR_DAY) return "Der Stern leuchtet."
  if (dropDay) return `Die Kugel vom ${dropDay}. hängt.`
  const hung =
    baubles === 0
      ? ""
      : baubles === 1
        ? "1 Kugel hängt."
        : baubles === SLOTS.length
          ? "Alle Kugeln hängen."
          : `${baubles} Kugeln hängen.`
  if (star) return `${hung} Der Stern leuchtet.`.trim()
  return hung || "Der Baum wartet noch."
}

export default function AdventTree({ dropDay, cascade = false }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "")
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.45 })
  const snapshot = useSyncExternalStore(
    subscribeProgress,
    progressSnapshot,
    () => "",
  )
  const opened = useMemo(() => new Set(openedDays(snapshot)), [snapshot])

  const days = Array.from({ length: SLOTS.length }, (_, i) => i + 1)
  const hung = days.filter((d) => opened.has(d))
  const star = opened.has(STAR_DAY)

  const className = [
    "xmas",
    cascade ? "is-cascade" : "",
    inView ? "is-inview" : "",
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <div className={className} ref={ref}>
      <svg className="xmas-svg" viewBox="0 0 240 284" aria-hidden="true">
        <defs>
          {TONES.map((tone) => (
            <radialGradient key={tone} id={`${uid}-${tone}`} cx="36%" cy="30%" r="80%">
              <stop offset="0" stopColor={TONE_STOPS[tone][0]} />
              <stop offset="0.5" stopColor={TONE_STOPS[tone][1]} />
              <stop offset="1" stopColor={TONE_STOPS[tone][2]} />
            </radialGradient>
          ))}
          {TIER_PATHS.map((d, i) => (
            <clipPath key={i} id={`${uid}-tier-${i}`}>
              <path d={d} />
            </clipPath>
          ))}
        </defs>

        <ellipse className="xmas-ground-shadow" cx="120" cy="272" rx="100" ry="9" />
        <rect className="xmas-trunk" x="111" y="236" width="18" height="34" rx="2" />

        {/* von unten nach oben, damit jede Etage auf die darunter fällt */}
        {[3, 2, 1, 0].map((i) => {
          const tier = TIERS[i]
          return (
            <g key={i}>
              <path className={`xmas-tier xmas-tier-${i}`} d={TIER_PATHS[i]} />
              {i > 0 && (
                <path
                  className="xmas-shade"
                  d={TIER_PATHS[i - 1]}
                  transform="translate(0 9)"
                  clipPath={`url(#${uid}-tier-${i})`}
                />
              )}
              <path
                className="xmas-snow"
                d={sideEdge(tier.top, tier.base, tier.hw, -1)}
                pathLength={1}
              />
              <path
                className="xmas-snow"
                d={sideEdge(tier.top, tier.base, tier.hw, 1)}
                pathLength={1}
              />
            </g>
          )
        })}

        <path className="xmas-mound" d="M18 276C40 262 70 268 96 265S150 262 176 266S212 264 224 276Z" />

        {/* zwei Päckchen unter dem Baum */}
        <g className="xmas-gift xmas-gift-a">
          <rect x="54" y="250" width="28" height="22" rx="2.5" />
          <rect className="xmas-gift-band" x="65" y="250" width="6" height="22" />
          <path className="xmas-gift-band" d="M68 250c-7-9-14-4-9 0zM68 250c7-9 14-4 9 0z" />
        </g>
        <g className="xmas-gift xmas-gift-b">
          <rect x="158" y="254" width="24" height="18" rx="2.5" />
          <rect className="xmas-gift-band" x="167.5" y="254" width="5" height="18" />
          <path className="xmas-gift-band" d="M170 254c-6-8-12-3-8 0zM170 254c6-8 12-3 8 0z" />
        </g>

        {days.map((day) => {
          const [x, y] = slotFor(day)
          if (!opened.has(day)) {
            return <circle key={day} className="xmas-hook" cx={x} cy={y} r="2" />
          }
          const tone = TONES[day % TONES.length]
          const isDrop = day === dropDay
          const order = hung.indexOf(day)
          return (
            <g key={day}>
              {isDrop && <circle className="xmas-ping" cx={x} cy={y} r="8" />}
              <g
                className={isDrop ? "xmas-bauble is-drop" : "xmas-bauble"}
                style={{ ["--i" as string]: order }}
              >
                <path className="xmas-thread" d={`M${x} ${y - 13}V${y - 8}`} />
                <rect className="xmas-cap" x={x - 2.4} y={y - 9.2} width="4.8" height="3.4" rx="1" />
                <circle cx={x} cy={y} r="7" fill={`url(#${uid}-${tone})`} />
                <ellipse className="xmas-shine" cx={x - 2.4} cy={y - 2.6} rx="1.5" ry="2.4" />
              </g>
            </g>
          )
        })}

        {star && (
          <g className={dropDay === STAR_DAY ? "xmas-star-glow is-drop" : "xmas-star-glow"}>
            <circle cx="120" cy="27" r="36" fill="url(#glow-warm)" />
            <path
              className="xmas-rays"
              d="M120 -9V3M120 51V63M84 27H96M144 27H156M94.5 1.5L103 10M137 44L145.5 52.5M145.5 1.5L137 10M103 44L94.5 52.5"
            />
          </g>
        )}
        <path
          className={[
            "xmas-star",
            star ? "is-lit" : "",
            dropDay === STAR_DAY ? "is-drop" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          d={STAR}
        />
      </svg>
      <p className="xmas-caption">{caption(hung.length, star, dropDay)}</p>
    </div>
  )
}
