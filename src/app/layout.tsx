import type { Metadata, Viewport } from "next"
import { Suspense } from "react"
import { Abril_Fatface, Berkshire_Swash, Nunito } from "next/font/google"
import FilmGrain from "@/components/FilmGrain"
import FloatingPill from "@/components/FloatingPill"
import PreviewChrome from "@/components/PreviewChrome"
import WinterScene from "@/components/WinterScene"
import "./globals.css"

/** Kräftige, festliche Titelschrift: gut lesbar, mit kleinen Schwüngen */
const script = Berkshire_Swash({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script-face",
  display: "swap",
})

/** Runde, serifenlose Schrift für Quiz, Briefe und Beschriftungen */
const body = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-body-face",
  display: "swap",
})

/** Fette Plakatziffern für die Türchen */
const numerals = Abril_Fatface({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-num-face",
  display: "swap",
})

export const viewport: Viewport = {
  themeColor: "#3a060c",
}

export const metadata: Metadata = {
  title: "Für Vicki — Advent 2026",
  description: "Ein Adventkalender mit 24 Türchen.",
  robots: { index: false, follow: false },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="de"
      className={`${script.variable} ${body.variable} ${numerals.variable}`}
    >
      <body>
        <div className="app-root">
          <WinterScene />
          <FilmGrain />
          <Suspense fallback={null}>
            <PreviewChrome />
          </Suspense>
          <FloatingPill />
          {children}
        </div>
      </body>
    </html>
  )
}
