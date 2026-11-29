import { NextResponse } from "next/server"
import {
  PREVIEW_COOKIE,
  PREVIEW_DATE_COOKIE,
  previewSecret,
} from "@/lib/preview"
import { YEAR } from "@/content/days"

export async function GET(request: Request) {
  const url = new URL(request.url)
  const secret = url.searchParams.get("s")
  const date = url.searchParams.get("date") ?? `${YEAR}-12-01`

  if (secret !== previewSecret()) {
    return NextResponse.redirect(new URL("/", request.url))
  }

  const res = NextResponse.redirect(new URL("/", request.url))
  res.cookies.set(PREVIEW_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 40,
  })
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    res.cookies.set(PREVIEW_DATE_COOKIE, date, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 40,
    })
  }
  return res
}
