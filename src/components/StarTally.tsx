"use client"

import { useMemo, useSyncExternalStore } from "react"
import { progressSnapshot, starScore, subscribeProgress } from "@/lib/storage"

/** Sterne aus dem Quiz am Ende des Wegs. Erscheint ab dem ersten Türchen. */
export default function StarTally() {
  const snapshot = useSyncExternalStore(
    subscribeProgress,
    progressSnapshot,
    () => "",
  )
  const score = useMemo(() => starScore(snapshot), [snapshot])
  if (!score.days) return null

  return (
    <p className="star-tally">
      <strong>
        {score.stars} von {score.days * 3}
      </strong>{" "}
      Sternen im Quiz geholt
    </p>
  )
}
