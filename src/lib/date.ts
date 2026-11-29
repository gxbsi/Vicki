import { unlockDateISO, YEAR } from "@/content/days"

export type DoorAccess = "locked" | "today" | "past"

const VIENNA = "Europe/Vienna"

/** Calendar date YYYY-MM-DD in Vienna (or preview override). */
export function viennaDateISO(override?: string | null): string {
  if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) {
    return override
  }

  return new Intl.DateTimeFormat("en-CA", {
    timeZone: VIENNA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date())
}

export function doorAccess(
  day: number,
  todayISO: string = viennaDateISO(),
  unlockAll = false,
): DoorAccess {
  const unlock = unlockDateISO(day)
  if (unlockAll) {
    return todayISO === unlock ? "today" : "past"
  }
  if (todayISO < unlock) return "locked"
  if (todayISO === unlock) return "today"
  return "past"
}

export function isDecemberSeason(todayISO: string = viennaDateISO()): boolean {
  return todayISO >= `${YEAR}-12-01` && todayISO <= `${YEAR}-12-24`
}

export function currentDoorDay(todayISO: string = viennaDateISO()): number | null {
  if (todayISO < `${YEAR}-12-01`) return null
  if (todayISO > `${YEAR}-12-24`) return 24
  const day = Number(todayISO.slice(8, 10))
  return Number.isFinite(day) ? day : null
}

export function formatUnlockLabel(day: number): string {
  return `Am ${day}. Dezember.`
}
