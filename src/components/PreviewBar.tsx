"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState, useTransition } from "react"
import { YEAR } from "@/content/days"

type Props = {
  todayISO: string
}

export default function PreviewBar({ todayISO }: Props) {
  const router = useRouter()
  const [pending, start] = useTransition()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(true)
  }, [])

  const setDate = (iso: string) => {
    start(async () => {
      await fetch("/api/preview/date", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date: iso }),
      })
      router.refresh()
    })
  }

  const exit = () => {
    start(async () => {
      await fetch("/api/preview/exit", { method: "POST" })
      router.refresh()
    })
  }

  const day = Number(todayISO.slice(8, 10))
  const inDec =
    todayISO.startsWith(`${YEAR}-12-`) && day >= 1 && day <= 24
  const dateValue = inDec ? todayISO : `${YEAR}-12-01`

  return (
    <div className="preview-bar" role="region" aria-label="Vorschau">
      <span className="preview-bar-label">Vorschau</span>
      <label className="preview-bar-field">
        Datum
        {ready ? (
          <input
            type="date"
            min={`${YEAR}-12-01`}
            max={`${YEAR}-12-24`}
            value={dateValue}
            disabled={pending}
            onChange={(e) => setDate(e.target.value)}
          />
        ) : (
          <span suppressHydrationWarning>{dateValue}</span>
        )}
      </label>
      <div className="preview-bar-days">
        {[1, 6, 12, 18, 24].map((d) => {
          const iso = `${YEAR}-12-${String(d).padStart(2, "0")}`
          return (
            <button
              key={d}
              type="button"
              className={todayISO === iso ? "is-active" : ""}
              disabled={pending}
              onClick={() => setDate(iso)}
            >
              {d}
            </button>
          )
        })}
      </div>
      <a className="preview-bar-link" href="/druck">
        Druck
      </a>
      <button type="button" className="preview-bar-exit" onClick={exit}>
        Ende
      </button>
    </div>
  )
}
