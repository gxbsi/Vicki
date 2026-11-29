// Weihnachtliche QR-Karte fürs Päckchen: Kranz mit Türchen-Nummer, darunter
// der Code. Was drin ist, steht hier bewusst nirgends.
// Ohne Projekt-Importe, damit auch scripts/qr.mjs die Datei direkt laden kann.
import QRCode from "qrcode"

export const QR_CARD_WIDTH = 900
export const QR_CARD_HEIGHT = 1200

const PAPER = "#fbf1de"
const PANEL = "#fffdf8"
const INK = "#113726"
const RED = "#a51822"
const GOLD = "#e6b65a"
const GOLD_DEEP = "#b9832b"
const LEAF_TONES = ["#1f5a41", "#2d7856", "#164430"]

const FONT_NUM = "Didot, 'Bodoni 72', Georgia, serif"
const FONT_SCRIPT = "'Snell Roundhand', 'Savoye LET', 'Apple Chancery', cursive"
const FONT_CAPTION = "'Avenir Next', 'Helvetica Neue', Arial, sans-serif"

const n = (value: number) => String(Math.round(value * 100) / 100)

/* ── Kranz: dieselbe Zeichnung wie <Wreath> in components/Ornaments.tsx ── */

const WREATH_LEAF = "M0 0C7-7.5 20-7.5 28 0C20 7.5 7 7.5 0 0Z"
const WREATH_LEAVES = Array.from({ length: 44 }, (_, i) => {
  const outer = i % 2 === 0
  return {
    angle: (i / 44) * 360,
    lean: outer ? -30 - (i % 3) * 4 : 32 + (i % 4) * 3,
    radius: outer ? 88 : 79,
    scale: 0.86 + ((i * 7) % 5) * 0.06,
    tone: i % 3,
  }
})
const WREATH_BERRIES = [14, 52, 96, 128, 232, 264, 306, 338]

function wreath(cx: number, cy: number, scale: number) {
  const leaves = WREATH_LEAVES.map(
    (leaf) =>
      `<path fill="${LEAF_TONES[leaf.tone]}" d="${WREATH_LEAF}" transform="rotate(${n(
        leaf.angle,
      )} 110 110) translate(110 ${110 - leaf.radius}) rotate(${leaf.lean}) scale(${n(
        leaf.scale,
      )})"/>`,
  ).join("")

  const berries = WREATH_BERRIES.map(
    (angle, i) =>
      `<g transform="rotate(${angle} 110 110) translate(110 ${i % 2 === 0 ? 24 : 31})">` +
      `<circle fill="#dc2832" cx="-4" cy="0" r="4.6"/>` +
      `<circle fill="#dc2832" cx="4.5" cy="-2" r="4.2"/>` +
      `<circle fill="#dc2832" cx="1" cy="5.5" r="3.8"/>` +
      `<circle fill="#fff" fill-opacity=".7" cx="-5.2" cy="-1.4" r="1.2"/>` +
      `<circle fill="#fff" fill-opacity=".7" cx="3.4" cy="-3.2" r="1.1"/>` +
      `</g>`,
  ).join("")

  const bow =
    `<g transform="translate(110 196) scale(1.12)">` +
    `<path fill="${GOLD_DEEP}" d="M-4 3L-21 25L-11.5 23.5L-9 32L3 6Z"/>` +
    `<path fill="${GOLD_DEEP}" d="M4 3L21 25L11.5 23.5L9 32L-3 6Z"/>` +
    `<path fill="${GOLD}" d="M0 0C-10-17-36-19-36-4C-36 11-12 8 0 0Z"/>` +
    `<path fill="${GOLD}" d="M0 0C10-17 36-19 36-4C36 11 12 8 0 0Z"/>` +
    `<path fill="${GOLD_DEEP}" d="M-7-2C-13-10-28-12-28-4C-28 3-15 3-7-2Z"/>` +
    `<path fill="${GOLD_DEEP}" d="M7-2C13-10 28-12 28-4C28 3 15 3 7-2Z"/>` +
    `<rect fill="#f6dc9c" x="-6.500" y="-7" width="13" height="13" rx="4.500"/>` +
    `</g>`

  return `<g transform="translate(${n(cx - 110 * scale)} ${n(
    cy - 110 * scale,
  )}) scale(${scale})">${leaves}${berries}${bow}</g>`
}

/* ── Stechpalme für die oberen Ecken ── */

const HOLLY_LEAF =
  "M0 0Q12-4 18-16Q26-10 36-22Q46-12 58-22Q66-10 76-14Q84-6 100 0" +
  "Q84 6 76 14Q66 10 58 22Q46 12 36 22Q26 10 18 16Q12 4 0 0Z"

function holly() {
  const leaf = (angle: number, scale: number, tone: number) =>
    `<g transform="rotate(${angle}) translate(10 0) scale(${scale})">` +
    `<path fill="${LEAF_TONES[tone]}" d="${HOLLY_LEAF}"/>` +
    `<path fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2" stroke-linecap="round" d="M8 0H88"/>` +
    `</g>`

  return (
    leaf(84, 1.1, 2) +
    leaf(8, 1.25, 0) +
    leaf(46, 1.4, 1) +
    `<circle fill="${RED}" cx="6" cy="16" r="12"/>` +
    `<circle fill="#c41f2b" cx="20" cy="2" r="11"/>` +
    `<circle fill="#dc2832" cx="0" cy="-4" r="10"/>` +
    `<circle fill="#fff" fill-opacity=".6" cx="-3.500" cy="-7.500" r="2.600"/>` +
    `<circle fill="#fff" fill-opacity=".5" cx="16.500" cy="-2" r="2.600"/>` +
    `<circle fill="#fff" fill-opacity=".45" cx="2" cy="11.500" r="2.800"/>`
  )
}

/* ── Sterne ── */

const SPARK =
  "M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.5-10.2-12-12 7.5-1.8 11.1-5.400 12-12z"

/** Vierzackiger Stern, mittig auf x/y, Kantenlänge size. */
function spark(x: number, y: number, size: number, fill = GOLD, opacity = 1) {
  const s = size / 24
  return `<path fill="${fill}" fill-opacity="${opacity}" transform="translate(${n(
    x - size / 2,
  )} ${n(y - size / 2)}) scale(${n(s)})" d="${SPARK}"/>`
}

/* ── QR-Code mit runden Punkten und roten Augen ── */

function qrArt(url: string, x: number, y: number, size: number) {
  const qr = QRCode.create(url, { errorCorrectionLevel: "Q" })
  const count = qr.modules.size
  const m = size / count
  const r = m * 0.36
  const side = m - 2 * r

  const inEye = (row: number, col: number) =>
    (row < 7 && col < 7) ||
    (row < 7 && col >= count - 7) ||
    (row >= count - 7 && col < 7)

  let dots = ""
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (!qr.modules.get(row, col) || inEye(row, col)) continue
      const px = x + col * m
      const py = y + row * m
      dots +=
        `M${n(px + r)} ${n(py)}h${n(side)}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(r)}` +
        `v${n(side)}a${n(r)} ${n(r)} 0 0 1 ${n(-r)} ${n(r)}` +
        `h${n(-side)}a${n(r)} ${n(r)} 0 0 1 ${n(-r)} ${n(-r)}` +
        `v${n(-side)}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(-r)}z`
    }
  }

  const eye = (col: number, row: number) => {
    const ex = x + col * m
    const ey = y + row * m
    return (
      `<rect fill="${INK}" x="${n(ex)}" y="${n(ey)}" width="${n(7 * m)}" height="${n(
        7 * m,
      )}" rx="${n(2 * m)}"/>` +
      `<rect fill="${PANEL}" x="${n(ex + m)}" y="${n(ey + m)}" width="${n(
        5 * m,
      )}" height="${n(5 * m)}" rx="${n(1.3 * m)}"/>` +
      `<rect fill="${RED}" x="${n(ex + 2 * m)}" y="${n(ey + 2 * m)}" width="${n(
        3 * m,
      )}" height="${n(3 * m)}" rx="${n(0.9 * m)}"/>`
    )
  }

  return (
    `<path fill="${INK}" d="${dots}"/>` +
    eye(0, 0) +
    eye(count - 7, 0) +
    eye(0, count - 7)
  )
}

/**
 * Die ganze Karte als SVG. Die Schriften sind Systemschriften vom Mac
 * (Didot, Snell Roundhand, Avenir Next), damit Bildschirm und PNG gleich
 * aussehen.
 */
export function qrCardSvg(day: number, url: string): string {
  const W = QR_CARD_WIDTH
  const H = QR_CARD_HEIGHT
  const mid = W / 2
  const wreathY = 262
  const numSize = day < 10 ? 124 : 100

  const panel = { x: 112, y: 404, size: 676 }
  const pad = 62
  const code = panel.size - pad * 2

  const cornerHolly = `<g transform="translate(74 74)">${holly()}</g>`

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">` +
    `<rect width="${W}" height="${H}" rx="40" fill="${PAPER}"/>` +
    `<rect x="20" y="20" width="${W - 40}" height="${H - 40}" rx="28" fill="none" stroke="${GOLD_DEEP}" stroke-width="3.500"/>` +
    `<rect x="32" y="32" width="${W - 64}" height="${H - 64}" rx="20" fill="none" stroke="${RED}" stroke-opacity=".55" stroke-width="1.500"/>` +
    cornerHolly +
    `<g transform="translate(${W} 0) scale(-1 1)">${cornerHolly}</g>` +
    `<text x="${mid}" y="122" text-anchor="middle" font-family="${FONT_SCRIPT}" font-weight="700" font-size="92" fill="${INK}">Türchen</text>` +
    wreath(mid, wreathY, 1.14) +
    `<text x="${mid}" y="${n(
      wreathY + numSize * 0.34,
    )}" text-anchor="middle" font-family="${FONT_NUM}" font-weight="700" font-size="${numSize}" fill="${RED}">${day}</text>` +
    spark(236, 236, 44) +
    spark(190, 318, 22, GOLD_DEEP, 0.8) +
    spark(284, 330, 16, GOLD, 0.9) +
    spark(W - 236, 236, 44) +
    spark(W - 190, 318, 22, GOLD_DEEP, 0.8) +
    spark(W - 284, 330, 16, GOLD, 0.9) +
    `<rect x="${panel.x}" y="${panel.y}" width="${panel.size}" height="${panel.size}" rx="34" fill="${PANEL}" stroke="${GOLD}" stroke-width="5"/>` +
    qrArt(url, panel.x + pad, panel.y + pad, code) +
    spark(66, 620, 20, GOLD, 0.85) +
    spark(74, 860, 14, GOLD_DEEP, 0.7) +
    spark(W - 66, 700, 20, GOLD, 0.85) +
    spark(W - 74, 500, 14, GOLD_DEEP, 0.7) +
    spark(104, 1127, 26) +
    spark(W - 104, 1127, 26) +
    `<text x="${mid}" y="1138" text-anchor="middle" font-family="${FONT_CAPTION}" font-weight="600" font-size="29" letter-spacing="3.500" fill="${INK}">ERST SCANNEN, DANN AUSPACKEN</text>` +
    `</svg>`
  )
}
