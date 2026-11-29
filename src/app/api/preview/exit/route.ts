import { NextResponse } from "next/server"
import { PREVIEW_COOKIE, PREVIEW_DATE_COOKIE } from "@/lib/preview"

export async function POST() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(PREVIEW_COOKIE, "", { path: "/", maxAge: 0 })
  res.cookies.set(PREVIEW_DATE_COOKIE, "", { path: "/", maxAge: 0 })
  return res
}
