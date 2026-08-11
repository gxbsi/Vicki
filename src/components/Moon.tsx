import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { useEffect, useRef, useState } from 'react'

const ARC = 'M 24 138 Q 120 5 192 70'

const STARS = [
  { x: 58, y: 40, r: 1.6, d: 0 },
  { x: 96, y: 96, r: 1.1, d: 0.6 },
  { x: 148, y: 28, r: 1.4, d: 1.2 },
  { x: 166, y: 120, r: 1, d: 0.4 },
  { x: 250, y: 108, r: 1.5, d: 1.6 },
  { x: 268, y: 34, r: 1.2, d: 0.9 },
  { x: 12, y: 74, r: 1.3, d: 1.4 },
]

type TravelerProps = {
  pathRef: React.RefObject<SVGPathElement | null>
  length: number
  progress: MotionValue<number>
  offset: number
  size: number
  opacity: number
}

function Traveler({ pathRef, length, progress, offset, size, opacity }: TravelerProps) {
  const at = (p: number) => {
    const el = pathRef.current
    if (!el || !length) return { x: 24, y: 138 }
    const t = Math.max(0, Math.min(1, p - offset))
    return el.getPointAtLength(t * length)
  }

  const x = useTransform(progress, (p) => at(p).x)
  const y = useTransform(progress, (p) => at(p).y)
  const fade = useTransform(progress, (p) =>
    p - offset < 0 ? 0 : opacity,
  )

  return (
    <motion.text
      style={{ x, y, opacity: fade }}
      fontSize={size}
      textAnchor="middle"
      dominantBaseline="central"
      fill="var(--sunset)"
    >
      ♥
    </motion.text>
  )
}

export default function Moon() {
  const reduced = useReducedMotion()
  const pathRef = useRef<SVGPathElement>(null)
  const progress = useMotionValue(0)
  const [length, setLength] = useState(0)
  const [arrived, setArrived] = useState(false)

  useEffect(() => {
    if (pathRef.current) setLength(pathRef.current.getTotalLength())
  }, [])

  useEffect(() => {
    if (reduced) {
      progress.set(1)
      return
    }
    const controls = animate(progress, 1, {
      duration: 3.4,
      repeat: Infinity,
      repeatType: 'reverse',
      repeatDelay: 0.5,
      ease: [0.4, 0, 0.3, 1],
    })
    return () => controls.stop()
  }, [progress, reduced])

  useMotionValueEvent(progress, 'change', (p) => {
    if (p > 0.94 && !arrived) setArrived(true)
    if (p < 0.85 && arrived) setArrived(false)
  })

  return (
    <div className="moon-scene" aria-hidden="true">
      <svg viewBox="0 0 280 170" role="presentation">
        <defs>
          <radialGradient id="moonBody" cx="36%" cy="30%">
            <stop offset="0%" stopColor="#fffdfb" />
            <stop offset="55%" stopColor="#f6e4e6" />
            <stop offset="100%" stopColor="#dcbcc8" />
          </radialGradient>
          <radialGradient id="moonHalo">
            <stop offset="0%" stopColor="rgba(242, 184, 200, 0.55)" />
            <stop offset="60%" stopColor="rgba(242, 184, 200, 0.14)" />
            <stop offset="100%" stopColor="rgba(242, 184, 200, 0)" />
          </radialGradient>
        </defs>

        {STARS.map((s) => (
          <motion.circle
            key={`${s.x}-${s.y}`}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#fff"
            initial={{ opacity: 0.35 }}
            animate={reduced ? { opacity: 0.5 } : { opacity: [0.25, 0.9, 0.25] }}
            transition={{
              duration: 2.6,
              delay: s.d,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        <motion.path
          ref={pathRef}
          d={ARC}
          fill="none"
          stroke="rgba(242, 184, 200, 0.45)"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeDasharray="3 9"
          animate={reduced ? undefined : { strokeDashoffset: [0, -24] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
        />

        <motion.g
          className="moon-body"
          animate={
            reduced ? undefined : { y: [0, -5, 0], rotate: [0, 2.5, 0] }
          }
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.circle
            className="moon-halo"
            cx={218}
            cy={54}
            r={54}
            fill="url(#moonHalo)"
            animate={
              reduced
                ? { opacity: 0.7 }
                : {
                    opacity: arrived ? [0.7, 1, 0.8] : [0.5, 0.75, 0.5],
                    scale: arrived ? [1, 1.18, 1.05] : [1, 1.06, 1],
                  }
            }
            transition={{
              duration: arrived ? 0.9 : 4.5,
              repeat: arrived ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          />
          <circle cx={218} cy={54} r={30} fill="url(#moonBody)" />
          <circle cx={206} cy={44} r={5.5} fill="rgba(190, 150, 170, 0.35)" />
          <circle cx={228} cy={64} r={4} fill="rgba(190, 150, 170, 0.3)" />
          <circle cx={224} cy={38} r={2.6} fill="rgba(190, 150, 170, 0.28)" />
          <circle cx={208} cy={64} r={2.2} fill="rgba(190, 150, 170, 0.22)" />
        </motion.g>

        <circle cx={24} cy={138} r={4} fill="var(--sunset)" />
        <motion.circle
          cx={24}
          cy={138}
          r={9}
          fill="none"
          stroke="rgba(232, 122, 154, 0.5)"
          strokeWidth={1}
          animate={reduced ? undefined : { r: [6, 14], opacity: [0.6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
        />

        {length > 0 && (
          <>
            <Traveler
              pathRef={pathRef}
              length={length}
              progress={progress}
              offset={0.14}
              size={7}
              opacity={0.25}
            />
            <Traveler
              pathRef={pathRef}
              length={length}
              progress={progress}
              offset={0.08}
              size={9}
              opacity={0.45}
            />
            <Traveler
              pathRef={pathRef}
              length={length}
              progress={progress}
              offset={0}
              size={14}
              opacity={1}
            />
          </>
        )}
      </svg>
    </div>
  )
}
