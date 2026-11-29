import type { ReactNode } from "react"
import type { Motif } from "@/content/days"

const KRAULI_ARMS = [-22, -15, -7.5, 0, 7.5, 15, 22]

const STAR5 =
  "M12 1l3.1 7.4 8 .7-6.1 5.2 1.9 7.8L12 17.9 5.1 22.1l1.9-7.8L.9 9.1l8-.7z"
const SPARK =
  "M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.5-10.2-12-12 7.5-1.8 11.1-5.4 12-12z"

const ART: Record<Motif, ReactNode> = {
  krauli: (
    <>
      <path className="motif-bold" d="M32 5v13" />
      {KRAULI_ARMS.map((dx) => (
        <g key={dx}>
          <path
            d={`M32 18C${32 + dx * 0.9} 23 ${32 + dx} 36 ${32 + dx * 0.86} 53`}
          />
          <circle className="motif-fill" cx={32 + dx * 0.86} cy={55} r="2.4" />
        </g>
      ))}
    </>
  ),
  lupe: (
    <>
      <circle cx="27" cy="27" r="16" />
      <path d="M18 25a10 10 0 0 1 8-7" />
      <path className="motif-bold" d="M39.5 39.5L56 56" />
    </>
  ),
  flasche: (
    <>
      <path d="M24 9h15M32 9v9M24 9v4" />
      <rect x="27" y="18" width="10" height="8" rx="1.5" />
      <rect x="19" y="26" width="26" height="33" rx="6" />
      <path d="M32 33c-5 2-5 4.5 0 6.5s5 4.5 0 6.5-5 4.5 0 6.5" />
    </>
  ),
  schaeumer: (
    <>
      <rect x="26.5" y="4" width="11" height="27" rx="5.5" />
      <path d="M32 31v18" />
      <ellipse cx="32" cy="53" rx="10" ry="4.5" />
      <path d="M25 51.5l2 3M30.5 50.5l1 4M36 50.5l-.5 4M40 52l-2 2.5" />
      <circle cx="13" cy="44" r="3.2" />
      <circle cx="51" cy="40" r="2.6" />
      <circle cx="50" cy="52" r="1.8" />
      <circle cx="16" cy="54" r="1.6" />
    </>
  ),
  socken: (
    <>
      <path
        className="motif-ghost"
        d="M33 6h13v22l9 8a6.5 6.5 0 0 1-4 11.5H42a9 9 0 0 1-9-9z"
      />
      <path d="M14 12h14v22l11 9a6.5 6.5 0 0 1-4 11.5H23a9 9 0 0 1-9-9z" />
      <path d="M14 20h14M31 51c1-4 4-6 7.5-6.5" />
      <path d="M17 26l3 3 3-3 3 3" />
    </>
  ),
  zauberhut: (
    <>
      <path d="M17 47L30 12c1.2-3 4.6-3.6 7-1.6l-3.6 4.8L47 47" />
      <ellipse cx="32" cy="49" rx="25" ry="6.5" />
      <path d="M20 40c7 3 17 3 24 0" />
      <path className="motif-fill" transform="translate(27 25) scale(.42)" d={SPARK} />
      <path className="motif-fill" transform="translate(50 12) scale(.3)" d={SPARK} />
      <path className="motif-fill" transform="translate(7 20) scale(.24)" d={SPARK} />
    </>
  ),
  tee: (
    <>
      <path d="M11 28h35v8a17.5 17.5 0 0 1-35 0z" />
      <path d="M46 31h3.5a6 6 0 0 1 0 12H44" />
      <path d="M12 59h33" />
      <path d="M22 20c-3-4 3-6 0-10M33 20c-3-4 3-6 0-10" />
      <path d="M40 28v-7l7-5" />
      <rect className="motif-fill" x="45" y="11" width="7" height="7" rx="1" transform="rotate(-36 48.5 14.5)" />
    </>
  ),
  dusche: (
    <>
      <rect x="26" y="7" width="12" height="11" rx="2.5" />
      <path d="M21 18h22v34a6 6 0 0 1-6 6H27a6 6 0 0 1-6-6z" />
      <path
        className="motif-fill"
        d="M32 29c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"
      />
      <circle cx="51" cy="18" r="4" />
      <circle cx="55" cy="31" r="2.4" />
      <circle cx="11" cy="33" r="3.2" />
      <circle cx="9" cy="20" r="2" />
    </>
  ),
  schuerze: (
    <>
      <path d="M24 16c0-12 16-12 16 0" />
      <path d="M24 16h16l3 11 7 4v27H14V31l7-4z" />
      <rect x="24" y="38" width="16" height="11" rx="2" />
      <path d="M14 34H6M50 34h8" />
    </>
  ),
  paragraf: (
    <text
      className="motif-glyph"
      x="32"
      y="52"
      textAnchor="middle"
      fontSize="58"
    >
      §
    </text>
  ),
  ticket: (
    <g transform="rotate(-9 32 32)">
      <path d="M9 17h46a3 3 0 0 1 3 3v6a6 6 0 0 0 0 12v6a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3v-6a6 6 0 0 0 0-12v-6a3 3 0 0 1 3-3z" />
      <path className="motif-dash" d="M43 19v26" />
      <path className="motif-fill" transform="translate(14 21) scale(.92)" d={STAR5} />
    </g>
  ),
  zitrone: (
    <>
      <circle cx="32" cy="32" r="24" />
      <circle cx="32" cy="32" r="18.5" />
      <path d="M32 32V16M32 32l11.3-11.3M32 32h16M32 32l11.3 11.3M32 32v16M32 32L20.7 43.3M32 32H16M32 32L20.7 20.7" />
    </>
  ),
  riegel: (
    <g transform="rotate(-16 32 32)">
      <rect x="5" y="16" width="54" height="13" rx="6.5" />
      <rect x="5" y="35" width="54" height="13" rx="6.5" />
      <path d="M12 22.5q4-4 8 0t8 0 8 0 8 0 8 0M12 41.5q4-4 8 0t8 0 8 0 8 0 8 0" />
    </g>
  ),
  bagel: (
    <>
      <ellipse cx="32" cy="33" rx="26" ry="20" />
      <ellipse cx="32" cy="31" rx="8.5" ry="5.5" />
      <path d="M15 27l2.5 2M22 20l2.5 1.5M33 17h3M43 21l-2.5 1.5M49 29l-2 2.2M19 42l2.5-1.2M30 46l.5 2.6M42 43l-2.4-1.4" />
    </>
  ),
  tube: (
    <>
      <path d="M19 6h26l-3 38H22z" />
      <path d="M19 11h26" />
      <rect x="23" y="44" width="18" height="13" rx="2.5" />
      <path d="M32 18c-4 1.6-4 3.8 0 5.4s4 3.8 0 5.4-4 3.8 0 5.4" />
    </>
  ),
  maske: (
    <>
      <path d="M32 5c12.5 0 21 9.5 21 23 0 16.5-9.5 31-21 31S11 44.500 11 28C11 14.500 19.500 5 32 5z" />
      <ellipse cx="23.500" cy="27" rx="5" ry="3.200" />
      <ellipse cx="40.500" cy="27" rx="5" ry="3.200" />
      <path d="M32 32v6" />
      <ellipse cx="32" cy="46.500" rx="6.500" ry="2.600" />
    </>
  ),
  dose: (
    <>
      <ellipse cx="32" cy="11" rx="12" ry="4" />
      <path d="M20 11v41c0 3 5.400 5 12 5s12-2 12-5V11" />
      <path d="M20 46c0 3 5.400 5 12 5s12-2 12-5" />
      <path d="M20 22l24 10M20 32l24 10" />
      <path d="M29 10.500h6" />
    </>
  ),
  karte: (
    <g transform="rotate(7 32 32)">
      <rect x="15" y="5" width="34" height="54" rx="5" />
      <path
        className="motif-fill"
        d="M32 19c6 8 9.500 12.500 9.500 17.500a9.500 9.500 0 0 1-19 0C22.500 31.500 26 27 32 19z"
      />
    </g>
  ),
  glaeser: (
    <>
      <path d="M8 12h20l-2.800 42H10.800z" />
      <path d="M36 12h20l-2.800 42H38.800z" />
      <path d="M9.400 30h17.200M37.400 26h17.200" />
      <path d="M14 38v9M42 34v10" />
    </>
  ),
  untersetzer: (
    <>
      <ellipse cx="32" cy="22" rx="24" ry="10" />
      <path d="M8 22v9c0 5.500 10.700 10 24 10s24-4.500 24-10v-9" />
      <path d="M8 31v9c0 5.500 10.700 10 24 10s24-4.500 24-10v-9" />
      <ellipse className="motif-dash" cx="32" cy="22" rx="11" ry="4.500" />
    </>
  ),
  shaker: (
    <>
      <rect x="27" y="5" width="10" height="8" rx="2" />
      <path d="M21 23c0-5.500 4.500-10 11-10s11 4.500 11 10" />
      <path d="M19 23h26l-4 36H23z" />
      <path d="M27 31l1.500 19" />
      <path className="motif-fill" transform="translate(48 8) scale(.34)" d={SPARK} />
      <path className="motif-fill" transform="translate(6 30) scale(.26)" d={SPARK} />
    </>
  ),
  topf: (
    <>
      <path d="M12 33h40v16a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z" />
      <path d="M12 39H5M52 39h7" />
      <path d="M9 33c2-8 12-12 23-12s21 4 23 12" />
      <circle cx="32" cy="18" r="3" />
      <path d="M22 11c-2.500-3 2.500-4.500 0-7.500M42 11c-2.500-3 2.500-4.500 0-7.500" />
    </>
  ),
  tasche: (
    <>
      <path d="M20 27C20 3 44 3 44 27" />
      <path d="M11 27h42a2 2 0 0 1 2 2.300l-3.600 26.200A3 3 0 0 1 48.400 58H15.600a3 3 0 0 1-3-2.500L9 29.300A2 2 0 0 1 11 27z" />
      <rect x="27.500" y="34" width="9" height="7" rx="1.800" />
      <path d="M10 33.500h17.500M36.500 33.500H54" />
    </>
  ),
}

/** Gezeichnetes Bildzeichen fürs Geschenk, in der Akzentfarbe der Karte. */
export default function GiftMotif({ motif }: { motif: Motif }) {
  return (
    <svg className="motif" viewBox="0 0 64 64" aria-hidden="true">
      {ART[motif]}
    </svg>
  )
}
