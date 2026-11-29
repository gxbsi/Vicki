"use client"

import { useEffect, useRef, useState } from "react"
import type { PointerEvent as ReactPointerEvent } from "react"

type Props = {
  /** Wird einmal gerufen, sobald genug Papier weg ist. */
  onDone: () => void
  /** Der Rest des Papiers fällt ab. */
  done: boolean
}

const BRUSH = 54
const CELL = 20
const ENOUGH = 0.5

type Wipe = {
  w: number
  h: number
  cols: number
  rows: number
  cells: Uint8Array
  hit: number
  last: { x: number; y: number } | null
  active: boolean
  finished: boolean
}

function sparkle(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x, y - r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.quadraticCurveTo(x, y, x, y + r)
  ctx.quadraticCurveTo(x, y, x - r, y)
  ctx.quadraticCurveTo(x, y, x, y - r)
  ctx.fill()
}

function ribbon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  vertical: boolean,
) {
  const g = vertical
    ? ctx.createLinearGradient(x, 0, x + w, 0)
    : ctx.createLinearGradient(0, y, 0, y + h)
  g.addColorStop(0, "#f6dc9c")
  g.addColorStop(0.18, "#e6b65a")
  g.addColorStop(0.82, "#dba94a")
  g.addColorStop(1, "#b9832b")
  ctx.fillStyle = "rgba(40, 4, 8, 0.22)"
  if (vertical) ctx.fillRect(x + 3, y, w, h)
  else ctx.fillRect(x, y + 3, w, h)
  ctx.fillStyle = g
  ctx.fillRect(x, y, w, h)
}

/** Rotes Papier mit Sternchen, goldenem Band und Schleife. */
function paintPaper(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const base = ctx.createLinearGradient(0, 0, w, h)
  base.addColorStop(0, "#c01e2a")
  base.addColorStop(1, "#97121e")
  ctx.fillStyle = base
  ctx.fillRect(0, 0, w, h)

  const gap = 36
  let row = 0
  for (let y = 16; y < h + gap; y += gap * 0.86, row++) {
    let col = 0
    for (let x = (row % 2 === 0 ? 8 : 8 + gap / 2); x < w + gap; x += gap, col++) {
      if ((row + col) % 2 === 0) {
        ctx.fillStyle = "rgba(246, 220, 156, 0.85)"
        sparkle(ctx, x, y, 6)
      } else {
        ctx.fillStyle = "rgba(255, 243, 218, 0.5)"
        ctx.beginPath()
        ctx.arc(x, y, 2.1, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }

  // matter Lichtschimmer quer über das Papier
  const sheen = ctx.createLinearGradient(0, 0, w, h * 0.6)
  sheen.addColorStop(0.3, "rgba(255, 255, 255, 0)")
  sheen.addColorStop(0.5, "rgba(255, 255, 255, 0.1)")
  sheen.addColorStop(0.7, "rgba(255, 255, 255, 0)")
  ctx.fillStyle = sheen
  ctx.fillRect(0, 0, w, h)

  const band = 28
  const crossY = Math.min(h * 0.24, 78)
  ribbon(ctx, w / 2 - band / 2, 0, band, h, true)
  ribbon(ctx, 0, crossY - band / 2, w, band, false)

  ctx.save()
  ctx.translate(w / 2, crossY)
  ctx.scale(1.55, 1.55)
  ctx.fillStyle = "#b9832b"
  ctx.fill(new Path2D("M-4 3L-21 25L-11.5 23.5L-9 32L3 6Z"))
  ctx.fill(new Path2D("M4 3L21 25L11.5 23.5L9 32L-3 6Z"))
  ctx.fillStyle = "#e6b65a"
  ctx.fill(new Path2D("M0 0C-10-17-36-19-36-4C-36 11-12 8 0 0Z"))
  ctx.fill(new Path2D("M0 0C10-17 36-19 36-4C36 11 12 8 0 0Z"))
  ctx.fillStyle = "#b9832b"
  ctx.fill(new Path2D("M-7-2C-13-10-28-12-28-4C-28 3-15 3-7-2Z"))
  ctx.fill(new Path2D("M7-2C13-10 28-12 28-4C28 3 15 3 7-2Z"))
  ctx.fillStyle = "#f6dc9c"
  ctx.beginPath()
  ctx.roundRect(-6.5, -7, 13, 13, 4.5)
  ctx.fill()
  ctx.restore()
}

/**
 * Geschenkpapier über dem Brief. Mit dem Finger wegwischen: oben das bedruckte
 * Papier, darunter die helle Rückseite, die als gerissener Rand stehen bleibt.
 */
export default function WrapPaper({ onDone, done }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const topRef = useRef<HTMLCanvasElement>(null)
  const underRef = useRef<HTMLCanvasElement>(null)
  const [touched, setTouched] = useState(false)
  const wipe = useRef<Wipe>({
    w: 0,
    h: 0,
    cols: 0,
    rows: 0,
    cells: new Uint8Array(0),
    hit: 0,
    last: null,
    active: false,
    finished: false,
  })

  useEffect(() => {
    const wrap = wrapRef.current
    const top = topRef.current
    const under = underRef.current
    if (!wrap || !top || !under) return

    const paint = () => {
      const w = Math.round(wrap.clientWidth)
      const h = Math.round(wrap.clientHeight)
      const s = wipe.current
      if (!w || !h || (w === s.w && h === s.h)) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5)

      for (const canvas of [top, under]) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
        const ctx = canvas.getContext("2d")
        if (!ctx) return
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.globalCompositeOperation = "source-over"
        if (canvas === top) {
          paintPaper(ctx, w, h)
        } else {
          ctx.fillStyle = "#fff8ec"
          ctx.fillRect(0, 0, w, h)
        }
      }

      s.w = w
      s.h = h
      s.cols = Math.ceil(w / CELL)
      s.rows = Math.ceil(h / CELL)
      s.cells = new Uint8Array(s.cols * s.rows)
      s.hit = 0
      s.last = null
    }

    paint()
    const observer = new ResizeObserver(paint)
    observer.observe(wrap)
    return () => observer.disconnect()
  }, [])

  const mark = (x: number, y: number) => {
    const s = wipe.current
    const reach = BRUSH / 2
    const c0 = Math.max(0, Math.floor((x - reach) / CELL))
    const c1 = Math.min(s.cols - 1, Math.floor((x + reach) / CELL))
    const r0 = Math.max(0, Math.floor((y - reach) / CELL))
    const r1 = Math.min(s.rows - 1, Math.floor((y + reach) / CELL))
    for (let row = r0; row <= r1; row++) {
      for (let col = c0; col <= c1; col++) {
        const i = row * s.cols + col
        if (!s.cells[i]) {
          s.cells[i] = 1
          s.hit++
        }
      }
    }
  }

  const tear = (x: number, y: number) => {
    const s = wipe.current
    const top = topRef.current?.getContext("2d")
    const under = underRef.current?.getContext("2d")
    if (!top || !under) return
    const from = s.last ?? { x, y }

    const layers: [CanvasRenderingContext2D, number][] = [
      [top, BRUSH],
      [under, BRUSH - 11],
    ]
    for (const [ctx, width] of layers) {
      ctx.globalCompositeOperation = "destination-out"
      ctx.lineCap = "round"
      ctx.lineJoin = "round"
      ctx.lineWidth = width
      ctx.beginPath()
      ctx.moveTo(from.x, from.y)
      ctx.lineTo(x, y)
      ctx.stroke()
    }

    // Kleine gezackte Risse entlang der Kante: nur im bedruckten Papier, damit
    // die helle Rückseite als ausgefranster Rand stehen bleibt.
    const length = Math.hypot(x - from.x, y - from.y)
    const rips = Math.max(2, Math.round(length / 9))
    for (let i = 0; i < rips; i++) {
      const t = rips === 1 ? 1 : i / (rips - 1)
      const px = from.x + (x - from.x) * t
      const py = from.y + (y - from.y) * t
      const angle = Math.random() * Math.PI * 2
      const reach = BRUSH * 0.5 * (0.86 + Math.random() * 0.2)
      const cx = px + Math.cos(angle) * reach
      const cy = py + Math.sin(angle) * reach
      const size = 4 + Math.random() * 7
      const spin = Math.random() * Math.PI * 2
      top.beginPath()
      for (let k = 0; k < 3; k++) {
        const a = spin + (k * Math.PI * 2) / 3 + (Math.random() - 0.5) * 0.9
        const r = size * (0.6 + Math.random() * 0.7)
        const vx = cx + Math.cos(a) * r
        const vy = cy + Math.sin(a) * r
        if (k === 0) top.moveTo(vx, vy)
        else top.lineTo(vx, vy)
      }
      top.closePath()
      top.fill()
    }

    const steps = Math.max(1, Math.ceil(length / 10))
    for (let i = 0; i <= steps; i++) {
      mark(from.x + ((x - from.x) * i) / steps, from.y + ((y - from.y) * i) / steps)
    }
    s.last = { x, y }

    if (!s.finished && s.hit / (s.cols * s.rows) >= ENOUGH) {
      s.finished = true
      s.active = false
      onDone()
    }
  }

  const point = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (wipe.current.finished) return
    e.currentTarget.setPointerCapture(e.pointerId)
    wipe.current.active = true
    wipe.current.last = null
    setTouched(true)
    const p = point(e)
    tear(p.x, p.y)
  }

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!wipe.current.active) return
    const p = point(e)
    tear(p.x, p.y)
  }

  const onUp = () => {
    wipe.current.active = false
    wipe.current.last = null
  }

  return (
    <div
      ref={wrapRef}
      className={done ? "wrap is-done" : "wrap"}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <canvas ref={underRef} className="wrap-under" />
      <canvas ref={topRef} className="wrap-top" />
      <div className={touched ? "wrap-label is-hidden" : "wrap-label"}>
        <p className="wrap-title">Jetzt auspacken.</p>
        <p className="wrap-text">
          Das Päckchen zuerst. Dann hier das Papier wegwischen.
        </p>
        <span className="wrap-hint" aria-hidden="true">
          <i />
        </span>
      </div>
    </div>
  )
}
