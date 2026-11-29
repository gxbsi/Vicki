import { redirect } from "next/navigation"
import QRCode from "qrcode"
import PrintButton from "@/components/PrintButton"
import { days } from "@/content/days"
import { devUnlockAll, isPreviewMode } from "@/lib/preview"
import { siteUrl } from "@/lib/site"

export default async function DruckPage() {
  if (!devUnlockAll() && !(await isPreviewMode())) {
    redirect("/")
  }

  const base = siteUrl()
  const cards = await Promise.all(
    days.map(async (d) => {
      const url = `${base}/t/${d.token}`
      const dataUrl = await QRCode.toDataURL(url, {
        margin: 1,
        width: 280,
        errorCorrectionLevel: "M",
        color: { dark: "#241c16", light: "#ffffff" },
      })
      return { ...d, url, dataUrl }
    }),
  )

  return (
    <main className="print-page">
      <header className="print-header no-print">
        <h1>Druckbogen — 24 QR</h1>
        <p>
          Ausschneiden und auf die Päckchen. Die kleine Beschriftung ist nur für
          dich. Die Codes führen zu: <strong>{base}</strong>
        </p>
        <PrintButton />
      </header>

      <div className="print-grid">
        {cards.map((card) => (
          <article key={card.token} className="print-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={card.dataUrl} alt={`QR Türchen ${card.day}`} />
            <p className="num">{card.day}</p>
            <p className="gift">
              {card.giftName}
              {card.giftNote ? `, ${card.giftNote}` : ""}
            </p>
            <a className="print-open no-print" href={`/t/${card.token}`}>
              Türchen ansehen
            </a>
          </article>
        ))}
      </div>
    </main>
  )
}
