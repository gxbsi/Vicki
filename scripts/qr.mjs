// QR-Codes als PNG: node scripts/qr.mjs [Basis-URL]
// Ohne Angabe gilt NEXT_PUBLIC_SITE_URL aus .env.local.
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import QRCode from "qrcode"
import { days } from "../src/content/days.ts"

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

const lines = []
for (const d of days) {
  const url = `${base}/t/${d.token}`
  const name = `tuer-${String(d.day).padStart(2, "0")}.png`
  await QRCode.toFile(fileURLToPath(new URL(name, out)), url, {
    margin: 2,
    width: 900,
    errorCorrectionLevel: "M",
    color: { dark: "#241c16", light: "#ffffff" },
  })
  lines.push(`${String(d.day).padStart(2, " ")}  ${url}`)
}
await writeFile(new URL("links.txt", out), lines.join("\n") + "\n")
console.log(`${days.length} QR-Codes in qr/ für ${base}`)
