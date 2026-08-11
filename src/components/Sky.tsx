import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { useEffect, useState } from 'react'

type ShootingStar = { id: number; top: number; left: number; delay: number }

export default function Sky() {
  const reduced = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const sx = useSpring(pointerX, { stiffness: 60, damping: 20 })
  const sy = useSpring(pointerY, { stiffness: 60, damping: 20 })
  const glowAx = useTransform(sx, (v) => v * 18)
  const glowAy = useTransform(sy, (v) => v * 12)
  const glowBx = useTransform(sx, (v) => v * -14)
  const glowBy = useTransform(sy, (v) => v * -10)
  const [stars, setStars] = useState<ShootingStar[]>([])

  useEffect(() => {
    if (reduced) return

    const onPointer = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      pointerX.set(nx)
      pointerY.set(ny)
    }

    const onOrient = (e: DeviceOrientationEvent) => {
      const nx = Math.max(-1, Math.min(1, (e.gamma ?? 0) / 30))
      const ny = Math.max(-1, Math.min(1, (e.beta ?? 0) / 40 - 0.5))
      pointerX.set(nx)
      pointerY.set(ny)
    }

    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('deviceorientation', onOrient)

    let id = 0
    const spawn = () => {
      id += 1
      setStars((prev) => [
        ...prev.slice(-2),
        {
          id,
          top: 8 + Math.random() * 40,
          left: 10 + Math.random() * 60,
          delay: 0,
        },
      ])
    }
    const first = window.setTimeout(spawn, 2200)
    const interval = window.setInterval(spawn, 5200)

    return () => {
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('deviceorientation', onOrient)
      window.clearTimeout(first)
      window.clearInterval(interval)
    }
  }, [reduced, pointerX, pointerY])

  return (
    <div className="sky" aria-hidden="true">
      <motion.div
        className="sky-glow sky-glow-a"
        style={{ x: glowAx, y: glowAy }}
        animate={reduced ? undefined : { scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="sky-glow sky-glow-b"
        style={{ x: glowBx, y: glowBy }}
        animate={reduced ? undefined : { scale: [1, 1.12, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <div className="stars" />
      {stars.map((s) => (
        <motion.span
          key={s.id}
          className="shooting-star"
          style={{ top: `${s.top}%`, left: `${s.left}%` }}
          initial={{ opacity: 0, x: 0, y: 0, scaleX: 0.2 }}
          animate={{ opacity: [0, 1, 0], x: 140, y: 70, scaleX: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          onAnimationComplete={() =>
            setStars((prev) => prev.filter((p) => p.id !== s.id))
          }
        />
      ))}
    </div>
  )
}
