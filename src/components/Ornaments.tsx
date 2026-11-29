import type { ReactNode } from "react"

/** Vierzackiger Stern, wie mit der Feder gesetzt. */
export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.5-10.2-12-12 7.5-1.8 11.1-5.4 12-12z"
      />
    </svg>
  )
}

/** Kalligrafischer Schwung mit Stern in der Mitte. */
export function Flourish({ className = "" }: { className?: string }) {
  const swash =
    "M110 14C94 14 86 6 70 8C56 10 54 21 63 21C71 21 70 11 58 11C40 11 28 15 6 14"
  return (
    <svg
      className={`flourish ${className}`}
      viewBox="0 0 240 28"
      aria-hidden="true"
    >
      <path className="flourish-line" d={swash} pathLength={1} />
      <path
        className="flourish-line"
        d={swash}
        pathLength={1}
        transform="translate(240 0) scale(-1 1)"
      />
      <path
        className="flourish-star"
        d="M120 5c.6 4.6 3.2 7.3 8.2 8.5-5 1.2-7.6 3.9-8.2 8.5-.6-4.6-3.2-7.3-8.2-8.5 5-1.2 7.6-3.9 8.2-8.5z"
      />
    </svg>
  )
}

/** Schleife. Farben kommen über --bow, --bow-dark, --bow-light. */
export function Bow({ transform }: { transform?: string }) {
  return (
    <g className="bow" transform={transform}>
      <path className="bow-tail" d="M-4 3L-21 25L-11.5 23.5L-9 32L3 6Z" />
      <path className="bow-tail" d="M4 3L21 25L11.5 23.5L9 32L-3 6Z" />
      <path className="bow-loop" d="M0 0C-10-17-36-19-36-4C-36 11-12 8 0 0Z" />
      <path className="bow-loop" d="M0 0C10-17 36-19 36-4C36 11 12 8 0 0Z" />
      <path className="bow-fold" d="M-7-2C-13-10-28-12-28-4C-28 3-15 3-7-2Z" />
      <path className="bow-fold" d="M7-2C13-10 28-12 28-4C28 3 15 3 7-2Z" />
      <rect className="bow-knot" x="-6.5" y="-7" width="13" height="13" rx="4.5" />
    </g>
  )
}

const LEAF = "M0 0C7-7.5 20-7.5 28 0C20 7.5 7 7.5 0 0Z"
const LEAVES = Array.from({ length: 44 }, (_, i) => {
  const outer = i % 2 === 0
  return {
    angle: (i / 44) * 360,
    lean: outer ? -30 - (i % 3) * 4 : 32 + (i % 4) * 3,
    radius: outer ? 88 : 79,
    scale: 0.86 + ((i * 7) % 5) * 0.06,
    tone: i % 3,
  }
})
const BERRIES = [14, 52, 96, 128, 232, 264, 306, 338]

/** Adventskranz, der sich beim Erscheinen Blatt für Blatt schließt. */
export function Wreath({ children }: { children?: ReactNode }) {
  return (
    <div className="wreath">
      <svg className="wreath-svg" viewBox="0 0 220 236" aria-hidden="true">
        {LEAVES.map((leaf, i) => (
          <g
            key={i}
            transform={`rotate(${leaf.angle} 110 110) translate(110 ${
              110 - leaf.radius
            }) rotate(${leaf.lean}) scale(${leaf.scale.toFixed(2)})`}
          >
            <path
              className={`wreath-leaf tone-${leaf.tone}`}
              d={LEAF}
              style={{ animationDelay: `${0.12 + i * 0.018}s` }}
            />
          </g>
        ))}
        {BERRIES.map((angle, i) => (
          <g
            key={angle}
            className="wreath-berries"
            transform={`rotate(${angle} 110 110) translate(110 ${
              i % 2 === 0 ? 24 : 31
            })`}
          >
            <g
              className="wreath-berry-pop"
              style={{ animationDelay: `${0.95 + i * 0.05}s` }}
            >
              <circle className="wreath-berry" cx="-4" cy="0" r="4.6" />
              <circle className="wreath-berry" cx="4.5" cy="-2" r="4.2" />
              <circle className="wreath-berry" cx="1" cy="5.5" r="3.8" />
              <circle className="wreath-berry-shine" cx="-5.2" cy="-1.4" r="1.2" />
              <circle className="wreath-berry-shine" cx="3.4" cy="-3.2" r="1.1" />
            </g>
          </g>
        ))}
        <g transform="translate(110 196)">
          <g className="wreath-bow">
            <Bow transform="scale(1.12)" />
          </g>
        </g>
      </svg>
      <div className="wreath-center">{children}</div>
    </div>
  )
}

/** Christbaumkugel, die am Faden pendelt. */
export function Bauble() {
  return (
    <div className="bauble" aria-hidden="true">
      <svg className="bauble-svg" viewBox="0 0 120 176">
        <defs>
          <radialGradient id="bauble-fill" cx="36%" cy="30%" r="78%">
            <stop offset="0" stopColor="#e2434b" />
            <stop offset="0.55" stopColor="#b3141f" />
            <stop offset="1" stopColor="#6d0b15" />
          </radialGradient>
          <clipPath id="bauble-clip">
            <circle cx="60" cy="118" r="46" />
          </clipPath>
        </defs>
        <path className="bauble-thread" d="M60 0V56" />
        <circle className="bauble-ring" cx="60" cy="58" r="5" />
        <rect className="bauble-cap" x="51" y="62" width="18" height="12" rx="2.5" />
        <circle cx="60" cy="118" r="46" fill="url(#bauble-fill)" />
        <g clipPath="url(#bauble-clip)">
          <path className="bauble-band" d="M10 104H110M10 134H110" />
          <path
            className="bauble-zig"
            d="M6 126l9-14 9 14 9-14 9 14 9-14 9 14 9-14 9 14 9-14 9 14 9-14 9 14"
          />
        </g>
        <ellipse
          className="bauble-shine"
          cx="42"
          cy="98"
          rx="8"
          ry="15"
          transform="rotate(28 42 98)"
        />
      </svg>
    </div>
  )
}

const SEAL_DRIPS = [
  [50, 8, 9],
  [82, 22, 10],
  [92, 54, 8],
  [76, 84, 10],
  [44, 92, 8],
  [14, 72, 10],
  [9, 38, 8],
  [24, 16, 9],
] as const

/** Rotes Wachssiegel mit Initiale. */
export function WaxSeal({ letter = "V" }: { letter?: string }) {
  return (
    <svg className="seal" viewBox="0 0 100 100" aria-hidden="true">
      <g className="seal-wax">
        <circle cx="50" cy="50" r="41" />
        {SEAL_DRIPS.map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <circle className="seal-well" cx="50" cy="50" r="31" />
      <path className="seal-light" d="M24 40a28 28 0 0 1 30-18" />
      <text className="seal-letter seal-letter-light" x="50.8" y="64.8" textAnchor="middle">
        {letter}
      </text>
      <text className="seal-letter" x="50" y="64" textAnchor="middle">
        {letter}
      </text>
    </svg>
  )
}
