"use client"

export type DoorProgress = {
  /** Quizfrage ist beantwortet. */
  solved: boolean
  unpacked: boolean
  /** 1 bis 3 Sterne, je nachdem wie viele Versuche das Quiz gebraucht hat. */
  stars?: number
}

const KEY = "vicki-advent-2026"

function readAll(): Record<string, DoorProgress> {
  if (typeof window === "undefined") return {}
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return {}
    return JSON.parse(raw) as Record<string, DoorProgress>
  } catch {
    return {}
  }
}

const listeners = new Set<() => void>()

function writeAll(data: Record<string, DoorProgress>) {
  window.localStorage.setItem(KEY, JSON.stringify(data))
  listeners.forEach((notify) => notify())
}

/** Für useSyncExternalStore: meldet Änderungen, auch aus anderen Tabs. */
export function subscribeProgress(notify: () => void) {
  listeners.add(notify)
  window.addEventListener("storage", notify)
  return () => {
    listeners.delete(notify)
    window.removeEventListener("storage", notify)
  }
}

/** Rohwert als stabiler Schnappschuss (gleicher Inhalt = gleicher String). */
export function progressSnapshot(): string {
  try {
    return window.localStorage.getItem(KEY) ?? ""
  } catch {
    return ""
  }
}

/** Tage, deren Päckchen schon ausgepackt ist. */
export function openedDays(snapshot: string): number[] {
  if (!snapshot) return []
  try {
    const all = JSON.parse(snapshot) as Record<string, DoorProgress>
    return Object.entries(all)
      .filter(([, v]) => v?.unpacked)
      .map(([k]) => Number(k))
      .filter((n) => Number.isInteger(n))
  } catch {
    return []
  }
}

export type StarScore = { days: number; stars: number }

/** Sterne aus dem Quiz über alle ausgepackten Tage. */
export function starScore(snapshot: string): StarScore {
  const score = { days: 0, stars: 0 }
  if (!snapshot) return score
  try {
    const all = JSON.parse(snapshot) as Record<string, DoorProgress>
    for (const v of Object.values(all)) {
      if (!v?.unpacked || typeof v.stars !== "number" || v.stars < 1) continue
      score.days++
      score.stars += Math.min(3, v.stars)
    }
  } catch {
    /* kaputter Speicher zählt als leer */
  }
  return score
}

export function getProgress(day: number): DoorProgress {
  return readAll()[String(day)] ?? { solved: false, unpacked: false }
}

export function getAllProgress(): Record<string, DoorProgress> {
  return readAll()
}

export function markSolved(day: number, stars?: number) {
  const all = readAll()
  const prev = all[String(day)] ?? { solved: false, unpacked: false }
  all[String(day)] = { ...prev, solved: true, stars }
  writeAll(all)
}

export function markUnpacked(day: number) {
  const all = readAll()
  const prev = all[String(day)] ?? { solved: false, unpacked: false }
  all[String(day)] = { ...prev, solved: true, unpacked: true }
  writeAll(all)
}

export function isOpened(day: number): boolean {
  return Boolean(readAll()[String(day)]?.unpacked)
}
