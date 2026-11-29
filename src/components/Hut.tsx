import { Bow } from "./Ornaments"

type Props = {
  day: number
  occasion?: string
  status: string
  statusClass: string
  tilt: "l" | "r" | "0"
  round: boolean
  chimney: boolean
  icicles: boolean
  star: boolean
  smoke: boolean
  bow: boolean
  lights: boolean
}

/** Schneedecke mit runden Zapfen, entlang der Dachkante berechnet. */
function roofSnow() {
  const steps = 5
  const dx = 12
  const dy = 12.72
  let d = "M6 100Q3 94 10 89L74 24Q80 18 86 24L150 89Q157 94 154 100L140 101.6"
  for (let k = 0; k < steps; k++) {
    const x0 = 140 - dx * k
    const y0 = 101.6 - dy * k
    d += `Q${(x0 - dx / 2 - 3.6).toFixed(1)} ${(y0 - dy / 2 + 3.4).toFixed(1)} ${(x0 - dx).toFixed(1)} ${(y0 - dy).toFixed(1)}`
  }
  for (let k = 0; k < steps; k++) {
    const x0 = 80 - dx * k
    const y0 = 38 + dy * k
    d += `Q${(x0 - dx / 2 + 3.6).toFixed(1)} ${(y0 + dy / 2 + 3.4).toFixed(1)} ${(x0 - dx).toFixed(1)} ${(y0 + dy).toFixed(1)}`
  }
  return `${d}Z`
}

const ROOF_SNOW = roofSnow()

/* Lämpchen unter der Dachkante, links und rechts gespiegelt */
const EAVE_BULBS: [number, number][] = [
  [42.5, 95],
  [53.5, 83.2],
  [64.5, 71.5],
  [95.5, 71.5],
  [106.5, 83.2],
  [117.5, 95],
]
const EAVE_TONES = ["red", "gold", "green", "green", "gold", "red"]

export default function Hut({
  day,
  occasion,
  status,
  statusClass,
  tilt,
  round,
  chimney,
  icicles,
  star,
  smoke,
  bow,
  lights,
}: Props) {
  return (
    <div className="hut" data-tilt={tilt}>
      <svg className="hut-svg" viewBox="0 0 160 198" aria-hidden="true">
        <ellipse className="hut-shadow" cx="80" cy="191" rx="56" ry="5" />
        {chimney && (
          <g>
            <rect className="hut-chimney" x="108" y="44" width="14" height="32" rx="1.5" />
            <rect className="hut-snow" x="105.5" y="39.5" width="19" height="7.5" rx="3.7" />
          </g>
        )}
        <path
          className="hut-wall"
          d="M30 99L80 49L130 99V178a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6Z"
        />
        <path className="hut-plank" d="M30 121H130M30 139H130M30 157H130" />
        <path className="hut-eave" d="M30 99L80 47L130 99V107L80 56L30 107Z" />
        <path
          className="hut-roof-face"
          d="M14 100L80 30L146 100L130 100L80 47L30 100Z"
        />
        <path className="hut-snow" d={ROOF_SNOW} />
        {icicles && (
          <g className="hut-icicle">
            <path d="M17 100l2.6 11 2.6-11z" />
            <path d="M24.5 100l1.8 7 1.8-7z" />
            <path d="M136 100l2.8 12 2.8-12z" />
          </g>
        )}
        {lights && (
          <g className="hut-lights">
            <path
              className="hut-lights-wire"
              d="M36 96L80 50L124 96"
            />
            {EAVE_BULBS.map(([cx, cy], i) => (
              <circle
                key={i}
                className={`hut-bulb tone-${EAVE_TONES[i]}`}
                cx={cx}
                cy={cy}
                r="3.1"
                style={{ animationDelay: `${(i * 0.45 + (day % 5) * 0.3).toFixed(2)}s` }}
              />
            ))}
          </g>
        )}
        {star && (
          <path
            className="hut-star"
            d="M80 2l3 7.8 8.3.5-6.4 5.3 2.1 8.1L80 19.2l-7 4.5 2.1-8.1-6.4-5.3 8.3-.5z"
          />
        )}
        <g className="hut-window">
          <circle className="hut-glow" cx="80" cy="103" r="30" fill="url(#glow-warm)" />
          {round ? (
            <>
              <circle className="hut-frame" cx="80" cy="103" r="15.5" />
              <circle className="hut-glass" cx="80" cy="103" r="12.3" />
              <path className="hut-muntin" d="M80 91v24M68 103h24" />
            </>
          ) : (
            <>
              <rect className="hut-frame" x="64.5" y="87.5" width="31" height="31" rx="5" />
              <rect className="hut-glass" x="67.7" y="90.7" width="24.6" height="24.6" rx="2.8" />
              <path className="hut-muntin" d="M80 91v24M68 103h24" />
              <rect className="hut-sill" x="62" y="117.5" width="36" height="4.2" rx="2.1" />
              <ellipse className="hut-snow" cx="80" cy="117.6" rx="15" ry="2.3" />
            </>
          )}
          <path className="hut-glint" d="M72 97l5-5M72 102l10-10" />
        </g>
        {bow && (
          <g className="hut-bow">
            <Bow transform="translate(80 70) scale(0.36)" />
          </g>
        )}
        <path
          className="hut-snow"
          d="M20 187C30 177 46 181 60 179.5S92 176 108 179.5S134 178 140 187Z"
        />
      </svg>
      {smoke && (
        <span className="hut-smoke" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      )}
      <div className="hut-label">
        <span className="hut-num">{day}</span>
        <span className="hut-occasion">{occasion ?? "Türchen"}</span>
        <span className={`hut-status ${statusClass}`}>{status}</span>
      </div>
    </div>
  )
}
