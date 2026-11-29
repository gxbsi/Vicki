import { cookies } from "next/headers"

export const PREVIEW_COOKIE = "vicki_preview"
export const PREVIEW_DATE_COOKIE = "vicki_preview_date"

/** Local testing only. Production keeps the real Vienna date lock. */
export function devUnlockAll(): boolean {
  return process.env.NODE_ENV === "development"
}

export function previewSecret(): string {
  return process.env.PREVIEW_SECRET ?? "kerze-2026"
}

export async function isPreviewMode(): Promise<boolean> {
  const jar = await cookies()
  return jar.get(PREVIEW_COOKIE)?.value === "1"
}

export async function previewDateOverride(): Promise<string | null> {
  if (!(await isPreviewMode())) return null
  const jar = await cookies()
  const value = jar.get(PREVIEW_DATE_COOKIE)?.value
  if (value && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  return null
}

export async function effectiveTodayISO(): Promise<string> {
  const { viennaDateISO } = await import("./date")
  const override = await previewDateOverride()
  return viennaDateISO(override)
}
