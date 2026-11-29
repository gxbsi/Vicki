import Link from "next/link"

export default function NotFound() {
  return (
    <main className="page">
      <header className="page-hero">
        <p className="eyebrow">Irrweg</p>
        <h1 className="display">Diese Tür gibt’s nicht.</h1>
        <p className="lead">Zurück zum Kalender.</p>
        <Link href="/" className="text-link" style={{ marginTop: "1.5rem" }}>
          Zum Kalender
        </Link>
      </header>
    </main>
  )
}
