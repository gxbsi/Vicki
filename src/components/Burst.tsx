import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useMemo } from 'react'

type Particle = {
  id: number
  x: number
  y: number
  rotate: number
  scale: number
  delay: number
  char: string
  color: string
}

type Props = {
  active: boolean
  count?: number
  originX?: string
  originY?: string
  chars?: string[]
  colors?: string[]
  className?: string
}

const DEFAULT_CHARS = ['♥', '✦', '·', '♡']
const DEFAULT_COLORS = ['#e87a9a', '#f2b8c8', '#8bb4e8', '#faf6f8', '#c45d7a']

export default function Burst({
  active,
  count = 18,
  originX = '50%',
  originY = '50%',
  chars = DEFAULT_CHARS,
  colors = DEFAULT_COLORS,
  className = '',
}: Props) {
  const reduced = useReducedMotion()

  const particles = useMemo<Particle[]>(() => {
    if (reduced) return []
    return Array.from({ length: count }, (_, i) => {
      const angle = (Math.PI * 2 * i) / count + (i % 3) * 0.2
      const dist = 60 + (i % 5) * 28
      return {
        id: i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 20,
        rotate: (i % 2 === 0 ? 1 : -1) * (40 + (i % 7) * 18),
        scale: 0.7 + (i % 4) * 0.25,
        delay: (i % 6) * 0.02,
        char: chars[i % chars.length],
        color: colors[i % colors.length],
      }
    })
  }, [count, chars, colors, reduced])

  return (
    <div
      className={`burst ${className}`}
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: originX,
        top: originY,
        width: 0,
        height: 0,
        pointerEvents: 'none',
        zIndex: 20,
      }}
    >
      <AnimatePresence>
        {active &&
          particles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.2, rotate: 0 }}
              animate={{
                opacity: [0, 1, 0],
                x: p.x,
                y: p.y,
                scale: p.scale,
                rotate: p.rotate,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.85,
                delay: p.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                position: 'absolute',
                color: p.color,
                fontSize: 14 + (p.id % 3) * 4,
                left: 0,
                top: 0,
              }}
            >
              {p.char}
            </motion.span>
          ))}
      </AnimatePresence>
    </div>
  )
}
