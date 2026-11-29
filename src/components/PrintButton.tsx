"use client"

export default function PrintButton() {
  return (
    <button
      type="button"
      className="cta island no-print"
      style={{ maxWidth: "12rem", marginTop: "1rem" }}
      onClick={() => window.print()}
    >
      <span>Drucken</span>
      <span className="cta-icon" aria-hidden="true">
        ↗
      </span>
    </button>
  )
}
