// QR-Karten als PNG: node scripts/qr.mjs [Basis-URL]
// Ohne Angabe gilt NEXT_PUBLIC_SITE_URL aus .env.local.
// Schreibt qr/tuer-01.png … tuer-24.png (eine Karte je Türchen, nur mit
// Nummer, ohne Inhalt), dazu zwei A4-Bögen zum Ausdrucken und links.txt.
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import sharp from "sharp" // kommt mit Next mit
import { days } from "../src/content/days.ts"
import { qrCardSvg } from "../src/lib/qrCard.ts"

async function envUrl() {
  try {
    const env = await readFile(new URL("../.env.local", import.meta.url), "utf8")
    return env.match(/^NEXT_PUBLIC_SITE_URL=(.+)$/m)?.[1]?.trim()
  } catch {
    return undefined
  }
}

const base = (process.argv[2] ?? (await envUrl()) ?? "").replace(/\/$/, "")
if (!/^https?:\/\//.test(base)) {
  console.error("Basis-URL fehlt, z. B.: node scripts/qr.mjs https://example.com")
  process.exit(1)
}

const out = new URL("../qr/", import.meta.url)
await mkdir(out, { recursive: true })
const file = (name) => fileURLToPath(new URL(name, out))

// A4 bei 300 dpi; eine Karte ist 50 × 66,7 mm.
const DPI = 300
const mm = (value) => Math.round((value / 25.4) * DPI)
const SHEET = { width: mm(210), height: mm(297), cols: 3, rows: 4 }
const CARD = { width: mm(50), height: mm(50 * (4 / 3)) }
const PER_SHEET = SHEET.cols * SHEET.rows

const lines = []
const cards = []
for (const d of days) {
  const url = `${base}/t/${d.token}`
  const png = await sharp(Buffer.from(qrCardSvg(d.day, url)), { density: 144 })
    .png()
    .toBuffer()
  await writeFile(file(`tuer-${String(d.day).padStart(2, "0")}.png`), png)
  cards.push(
    await sharp(png).resize(CARD.width, CARD.height).png().toBuffer(),
  )
  lines.push(`${String(d.day).padStart(2, " ")}  ${url}`)
}

const gapX = Math.round((SHEET.width - SHEET.cols * CARD.width) / (SHEET.cols + 1))
const gapY = Math.round((SHEET.height - SHEET.rows * CARD.height) / (SHEET.rows + 1))
const sheets = Math.ceil(cards.length / PER_SHEET)
for (let s = 0; s < sheets; s++) {
  const layers = cards.slice(s * PER_SHEET, (s + 1) * PER_SHEET).map((input, i) => ({
    input,
    left: gapX + (i % SHEET.cols) * (CARD.width + gapX),
    top: gapY + Math.floor(i / SHEET.cols) * (CARD.height + gapY),
  }))
  await sharp({
    create: {
      width: SHEET.width,
      height: SHEET.height,
      channels: 3,
      background: "#ffffff",
    },
  })
    .composite(layers)
    .withMetadata({ density: DPI })
    .png()
    .toFile(file(`bogen-${s + 1}.png`))
}

await writeFile(file("links.txt"), lines.join("\n") + "\n")
console.log(
  `${days.length} QR-Karten und ${sheets} A4-Bögen in qr/ für ${base}`,
)
