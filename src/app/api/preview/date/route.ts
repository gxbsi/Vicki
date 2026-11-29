import { NextResponse } from "next/server"
import { PREVIEW_COOKIE, PREVIEW_DATE_COOKIE } from "@/lib/preview"
import { cookies } from "next/headers"

export async function POST(request: Request) {
  const jar = await cookies()
  if (jar.get(PREVIEW_COOKIE)?.value !== "1") {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
  }

  const body = (await request.json()) as { date?: string }
  if (!body.date || !/^\d{4}-\d{2}-\d{2}$/.test(body.date)) {
    return NextResponse.json({ error: "bad date" }, { status: 400 })
  }

  const res = NextResponse.json({ ok: true })
  res.cookies.set(PREVIEW_DATE_COOKIE, body.date, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 40,
  })
  return res
}
