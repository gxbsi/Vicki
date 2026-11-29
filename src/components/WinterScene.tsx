"use client"

import { useEffect, useRef } from "react"

type Flake = {
  id: string
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  spin: number
  opacity: number
  rest: number
  crystal: boolean
}

type Star = {
  id: number
  left: number
  top: number
  size: number
  opacity: number
  duration: number
  delay: number
  bright: boolean
}

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeFlakes(count: number, seed: number, large: boolean): Flake[] {
  const rand = mulberry32(seed)
  return Array.from({ length: count }, (_, i) => ({
    id: `${seed}-${i}`,
    left: rand() * 100,
    size: large ? 12 + rand() * 14 : 2.5 + rand() * 5.5,
    duration: (large ? 16 : 12) + rand() * 16,
    delay: -rand() * 28,
    drift: (rand() - 0.5) * (large ? 90 : 48),
    spin: (rand() - 0.5) * 320,
    opacity: large ? 0.34 + rand() * 0.3 : 0.45 + rand() * 0.5,
    rest: 8 + rand() * 84,
    crystal: large || rand() > 0.74,
  }))
}

function makeStars(count: number): Star[] {
  return Array.from({ length: count }, (_, i) => {
    const rand = mulberry32(900 + i * 17)
    const bright = rand() > 0.78
    return {
      id: i,
      left: rand() * 100,
      top: 6 + rand() * 54,
      size: bright ? 9 + rand() * 6 : 1.6 + rand() * 1.2,
      opacity: 0.4 + rand() * 0.6,
      duration: 2.2 + rand() * 3.4,
      delay: rand() * 5,
      bright,
    }
  })
}

const BACK_FLAKES = makeFlakes(42, 12, false)
const FRONT_FLAKES = makeFlakes(9, 88, true)
const STARS = makeStars(30)

/* Lichterkette: Girlanden zu je 180px, fünf Birnen pro Bogen */
const SWAG_COUNT = 12
const BULB_T = [0.12, 0.31, 0.5, 0.69, 0.88]
const BULB_TONES = ["gold", "white", "green", "gold", "rose"]
const HALOS = [
  ["gold", "#ffd36b"],
  ["white", "#fff4d6"],
  ["green", "#7fdc98"],
  ["rose", "#ff9d8c"],
] as const

const PINES: { x: number; y: number; s: number; tone: number }[] = [
  { x: -8, y: 208, s: 1.05, tone: 0 },
  { x: 34, y: 214, s: 0.72, tone: 1 },
  { x: 62, y: 206, s: 1.28, tone: 2 },
  { x: 118, y: 212, s: 0.84, tone: 0 },
  { x: 214, y: 214, s: 0.7, tone: 1 },
  { x: 246, y: 206, s: 1.18, tone: 2 },
  { x: 300, y: 212, s: 0.9, tone: 0 },
  { x: 338, y: 202, s: 1.36, tone: 1 },
  { x: 386, y: 210, s: 0.78, tone: 2 },
]

const PINE_TONES = [
  ["#1c5139", "#164430", "#113726"],
  ["#184832", "#133b29", "#0e2f20"],
  ["#205a40", "#194a34", "#133c2a"],
]

function Crystal() {
  const arm = "M12 1.5V22.5M12 5.6l-2.6-2.6M12 5.6l2.6-2.6M12 18.4l-2.6 2.6M12 18.4l2.6 2.6"
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round">
        <path d={arm} />
        <path d={arm} transform="rotate(60 12 12)" />
        <path d={arm} transform="rotate(120 12 12)" />
      </g>
    </svg>
  )
}

function FlakeShape({ flake }: { flake: Flake }) {
  const style = {
    left: `${flake.left}%`,
    width: flake.size,
    height: flake.size,
    opacity: flake.opacity,
    animationDuration: `${flake.duration}s`,
    animationDelay: `${flake.delay}s`,
    ["--drift" as string]: `${flake.drift}px`,
    ["--spin" as string]: `${flake.spin}deg`,
    ["--rest" as string]: `${flake.rest}%`,
  }

  if (!flake.crystal) {
    return <span className="flake flake-dot" style={style} />
  }

  return (
    <span className="flake flake-crystal" style={style}>
      <Crystal />
    </span>
  )
}

function Pine({ x, y, s, tone }: { x: number; y: number; s: number; tone: number }) {
  const h = 86 * s
  const w = 48 * s
  const top = y - h
  const mid = x + w / 2
  const [a, b, c] = PINE_TONES[tone]
  return (
    <g>
      <rect
        x={mid - 3.2 * s}
        y={top + h * 0.84}
        width={6.4 * s}
        height={14 * s}
        rx={1.2}
        fill="#3b1a12"
      />
      <polygon
        points={`${mid},${top + h * 0.46} ${x + w * 1.12},${top + h * 0.9} ${x - w * 0.12},${top + h * 0.9}`}
        fill={c}
      />
      <polygon
        points={`${mid},${top + h * 0.26} ${x + w * 1.08},${top + h * 0.66} ${x - w * 0.08},${top + h * 0.66}`}
        fill={b}
      />
      <polygon
        points={`${mid},${top + 2} ${x + w},${top + h * 0.46} ${x},${top + h * 0.46}`}
        fill={a}
      />
      <polygon
        points={`${mid},${top} ${mid + 8 * s},${top + h * 0.2} ${mid - 1.5 * s},${top + h * 0.16}`}
        fill="#fff8ec"
      />
      <polygon
        points={`${x + w * 0.1},${top + h * 0.46} ${x + w * 0.52},${top + h * 0.34} ${x + w * 0.4},${top + h * 0.46}`}
        fill="rgba(255,248,236,0.82)"
      />
      <polygon
        points={`${x + w * 0.02},${top + h * 0.66} ${x + w * 0.5},${top + h * 0.52} ${x + w * 0.38},${top + h * 0.66}`}
        fill="rgba(255,248,236,0.7)"
      />
    </g>
  )
}

/** Der geschmückte Christbaum mitten im Dorf. */
function ChristmasTree() {
  const x = 154
  const y = 204
  const s = 1.48
  const h = 86 * s
  const w = 48 * s
  const top = y - h
  const mid = x + w / 2
  const lights: [number, number, string][] = [
    [mid - 3, top + h * 0.22, "gold"],
    [mid + 6, top + h * 0.34, "rose"],
    [mid - 9, top + h * 0.4, "white"],
    [mid + 14, top + h * 0.52, "gold"],
    [mid - 2, top + h * 0.55, "green"],
    [mid - 18, top + h * 0.6, "rose"],
    [mid + 22, top + h * 0.74, "white"],
    [mid + 4, top + h * 0.76, "gold"],
    [mid - 14, top + h * 0.8, "white"],
    [mid - 28, top + h * 0.84, "gold"],
  ]
  return (
    <g>
      <Pine x={x} y={y} s={s} tone={2} />
      {lights.map(([cx, cy, tone], i) => (
        <circle
          key={i}
          className={`tree-light tone-${tone}`}
          cx={cx}
          cy={cy}
          r={1.9}
          style={{ animationDelay: `${(i * 0.37) % 2.4}s` }}
        />
      ))}
      <path
        className="tree-star"
        transform={`translate(${mid} ${top - 3})`}
        d="M0-9l2.4 6.2 6.6.4-5.1 4.2 1.7 6.4L0 4.6-5.6 8.2l1.7-6.4-5.1-4.2 6.6-.4z"
      />
    </g>
  )
}

function Cabin({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <g>
      <rect x={x + 5} y={y} width={22} height={13} fill="#3a0d12" />
      <polygon points={`${x},${y + 1} ${x + 16},${y - 12} ${x + 32},${y + 1}`} fill="#2a070c" />
      <path
        d={`M${x - 1} ${y + 1}L${x + 16} ${y - 13}L${x + 33} ${y + 1}L${x + 28} ${y + 1}L${x + 16} ${y - 9}L${x + 4} ${y + 1}Z`}
        fill="#fff8ec"
      />
      <rect
        className="cabin-window"
        x={x + 13}
        y={y + 4}
        width={5.5}
        height={5.5}
        rx={0.8}
        style={{ animationDelay: `${delay}s` }}
      />
    </g>
  )
}

function Lichterkette() {
  return (
    <div className="lights">
      {Array.from({ length: SWAG_COUNT }, (_, s) => (
        <svg key={s} className="lights-swag" viewBox="0 0 180 60" aria-hidden="true">
          <path className="lights-wire" d="M0 8Q90 46 180 8" />
          <circle className="lights-nail" cx="0" cy="8" r="2.2" />
          <circle className="lights-nail" cx="180" cy="8" r="2.2" />
          {BULB_T.map((t, i) => {
            const cx = 180 * t
            const cy = 8 + 76 * t * (1 - t)
            const tone = BULB_TONES[(i + s * 2) % BULB_TONES.length]
            const delay = ((s * 5 + i) * 0.43) % 3.2
            return (
              <g
                key={i}
                className={`bulb tone-${tone}`}
                style={{ animationDelay: `${delay.toFixed(2)}s` }}
              >
                <circle
                  className="bulb-halo"
                  cx={cx}
                  cy={cy + 9}
                  r="15"
                  fill={`url(#halo-${tone})`}
                />
                <rect className="bulb-socket" x={cx - 2.4} y={cy - 0.5} width="4.8" height="4.6" rx="1" />
                <ellipse className="bulb-glass" cx={cx} cy={cy + 9.4} rx="4.3" ry="6.2" />
                <ellipse className="bulb-spark" cx={cx - 1.3} cy={cy + 7.4} rx="1" ry="1.9" />
              </g>
            )
          })}
        </svg>
      ))}
    </div>
  )
}

export default function WinterScene() {
  const moonRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const moon = moonRef.current
    if (!moon) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduce.matches) return

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const y = window.scrollY
        moon.style.transform = `translate3d(0, ${y * 0.08}px, 0)`
      })
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return (
    <>
      <svg className="scene-defs" width="0" height="0" aria-hidden="true">
        <defs>
          <radialGradient id="glow-warm">
            <stop offset="0" stopColor="#ffdf9a" stopOpacity="0.95" />
            <stop offset="0.45" stopColor="#ffc35c" stopOpacity="0.42" />
            <stop offset="1" stopColor="#ffc35c" stopOpacity="0" />
          </radialGradient>
          {HALOS.map(([tone, color]) => (
            <radialGradient key={tone} id={`halo-${tone}`}>
              <stop offset="0" stopColor={color} stopOpacity="0.75" />
              <stop offset="0.4" stopColor={color} stopOpacity="0.26" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>
      </svg>
      <div className="winter-scene" aria-hidden="true">
        <div className="winter-sky" />
        <div className="stars">
          {STARS.map((star) =>
            star.bright ? (
              <svg
                key={star.id}
                className="star is-bright"
                viewBox="0 0 24 24"
                style={{
                  left: `${star.left}%`,
                  top: `${star.top}%`,
                  width: star.size,
                  height: star.size,
                  ["--o" as string]: String(star.opacity),
                  ["--d" as string]: `${star.duration}s`,
                  animationDelay: `${star.delay}s`,
                }}
              >
                <path
                  fill="currentColor"
                  d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.5-10.2-12-12 7.5-1.8 11.1-5.4 12-12z"
                />
              </svg>
            ) : (
              <span
                key={star.id}
                className="star"
                style={{
                  left: `${star.left}%`,
                  top: `${star.top}%`,
                  width: star.size,
                  height: star.size,
                  ["--o" as string]: String(star.opacity),
                  ["--d" as string]: `${star.duration}s`,
                  animationDelay: `${star.delay}s`,
                }}
              />
            ),
          )}
        </div>
        <div className="shoot">
          <i />
        </div>
        <div className="moon" ref={moonRef}>
          <span className="moon-glow" />
          <span className="moon-disc">
            <i className="crater c1" />
            <i className="crater c2" />
            <i className="crater c3" />
          </span>
        </div>
        <div className="flakes">
          {BACK_FLAKES.map((flake) => (
            <FlakeShape key={flake.id} flake={flake} />
          ))}
        </div>
        <svg
          className="horizon"
          viewBox="0 0 400 240"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            fill="#5a0a14"
            d="M0 158C48 136 86 146 128 132C176 116 214 130 258 120C312 108 348 132 400 116V240H0Z"
          />
          <path
            fill="#f6dccf"
            d="M0 156C48 134 86 144 128 130C176 114 214 128 258 118C312 106 348 130 400 114V132C348 146 312 124 258 136C214 146 176 132 128 148C86 160 48 150 0 170Z"
          />
          <Cabin x={78} y={136} delay={0} />
          <Cabin x={292} y={124} delay={1.3} />
          {PINES.map((pine) => (
            <Pine key={`${pine.x}-${pine.s}`} {...pine} />
          ))}
          <ChristmasTree />
          <path
            fill="#f7e3d6"
            d="M0 198C36 184 72 194 112 186C158 176 196 196 244 186C292 176 328 194 364 184C382 180 392 186 400 182V240H0Z"
          />
          <path
            fill="#fff8ee"
            d="M0 216C54 206 96 214 150 208C206 202 248 216 304 208C348 202 376 212 400 206V240H0Z"
          />
        </svg>
      </div>
      <div className="winter-snow-front" aria-hidden="true">
        {FRONT_FLAKES.map((flake) => (
          <FlakeShape key={flake.id} flake={flake} />
        ))}
      </div>
      <div className="lights-layer" aria-hidden="true">
        <Lichterkette />
      </div>
    </>
  )
}
