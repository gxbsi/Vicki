import { redirect } from "next/navigation"
import PrintButton from "@/components/PrintButton"
import { days } from "@/content/days"
import { devUnlockAll, isPreviewMode } from "@/lib/preview"
import { qrCardSvg } from "@/lib/qrCard"
import { siteUrl } from "@/lib/site"

export default async function DruckPage() {
  if (!devUnlockAll() && !(await isPreviewMode())) {
    redirect("/")
  }

  const base = siteUrl()
  const cards = days.map((d) => {
    const url = `${base}/t/${d.token}`
    const src = `data:image/svg+xml;utf8,${encodeURIComponent(qrCardSvg(d.day, url))}`
    return { ...d, url, src }
  })

  return (
    <main className="print-page">
      <header className="print-header no-print">
        <h1>Druckbogen — 24 QR-Karten</h1>
        <p>
          Ausschneiden und auf die Päckchen. Auf der Karte steht nur die
          Türchen-Nummer; was drin ist, siehst du nur hier am Bildschirm, es
          wird nicht mitgedruckt. Die Codes führen zu: <strong>{base}</strong>
        </p>
        <PrintButton />
      </header>

      <div className="print-grid">
        {cards.map((card) => (
          <article key={card.token} className="print-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={card.src} alt={`QR-Karte Türchen ${card.day}`} />
            <p className="gift no-print">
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
