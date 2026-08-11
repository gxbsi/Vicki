import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { useEffect, useMemo, useState } from 'react'
import Burst from '../components/Burst'
import Moon from '../components/Moon'
import SplitText from '../components/SplitText'
import { softSpring, spring, transitionFor } from '../motion'

type Props = { onNext: () => void }

export default function Finale({ onNext }: Props) {
  const reduced = useReducedMotion()
  const [showPass, setShowPass] = useState(false)
  const [showLetter, setShowLetter] = useState(false)
  const [showCta, setShowCta] = useState(false)
  const [confetti, setConfetti] = useState(false)

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const tiltX = useTransform(py, [-0.5, 0.5], [8, -8])
  const tiltY = useTransform(px, [-0.5, 0.5], [-10, 10])
  const rx = useSpring(tiltX, { stiffness: 120, damping: 18 })
  const ry = useSpring(tiltY, { stiffness: 120, damping: 18 })
  const glareAngle = useTransform(px, [-0.5, 0.5], [120, 240])
  const glare = useMotionTemplate`linear-gradient(${glareAngle}deg, rgba(255,255,255,0.35), transparent 45%)`

  useEffect(() => {
    const t1 = window.setTimeout(() => setShowPass(true), reduced ? 50 : 350)
    const t2 = window.setTimeout(() => {
      setShowLetter(true)
      setConfetti(true)
    }, reduced ? 150 : 1200)
    const t3 = window.setTimeout(() => setShowCta(true), reduced ? 250 : 2600)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
    }
  }, [reduced])

  const hearts = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 7) % 88)}%`,
        delay: `${(i % 7) * 0.55}s`,
        duration: `${5 + (i % 4) * 0.7}s`,
        size: 8 + (i % 5) * 3,
        drift: (i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 8),
        rot: (i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 10),
      })),
    [],
  )

  const onPassMove = (e: { currentTarget: HTMLElement; clientX: number; clientY: number }) => {
    if (reduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width - 0.5)
    py.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const letterLines = [
    'Vicki, ich vermiss dich sehr. Du bist das Beste, was mir passiert ist.',
    'Bin so froh, dich zu haben — und ich freu mich schon so auf unseren ersten Urlaub.',
  ]

  return (
    <section className="screen finale">
      <div className="heart-rain" aria-hidden="true">
        {hearts.map((h) => (
          <motion.span
            key={h.id}
            className="heart"
            style={{ left: h.left, fontSize: h.size }}
            initial={{ opacity: 0, y: 0, x: 0, rotate: 0 }}
            animate={
              reduced
                ? { opacity: 0.4 }
                : {
                    opacity: [0, 0.85, 0],
                    y: [0, -1100],
                    x: [0, h.drift],
                    rotate: [0, h.rot],
                  }
            }
            transition={{
              duration: parseFloat(h.duration),
              delay: parseFloat(h.delay),
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            ♥
          </motion.span>
        ))}
      </div>

      <Burst active={confetti} count={24} originX="50%" originY="20%" />

      <div className="finale-content">
        {showPass && (
          <motion.article
            className="boarding-pass"
            initial={{ opacity: 0, y: 40, rotateX: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            transition={transitionFor(reduced, softSpring)}
            style={{
              rotateX: reduced ? 0 : rx,
              rotateY: reduced ? 0 : ry,
              transformPerspective: 900,
            }}
            onPointerMove={onPassMove}
            onPointerLeave={() => {
              px.set(0)
              py.set(0)
            }}
          >
            {!reduced && (
              <motion.div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: glare,
                  pointerEvents: 'none',
                  mixBlendMode: 'soft-light',
                  opacity: 0.7,
                }}
              />
            )}
            <header className="pass-top">
              <span>BOARDING PASS</span>
              <span className="pass-code">GRD</span>
            </header>
            <div className="pass-body">
              <div>
                <p className="pass-label">Mit</p>
                <p className="pass-value">Vicki & Gabs</p>
              </div>
              <div>
                <p className="pass-label">Wohin</p>
                <p className="pass-value">Grado</p>
              </div>
              <div>
                <p className="pass-label">Sitz</p>
                <p className="pass-value">Nebeneinander</p>
              </div>
            </div>
            <footer className="pass-bottom">Gültig für morgen</footer>
          </motion.article>
        )}

        {showLetter && (
          <motion.div
            className="love-letter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transitionFor(reduced, softSpring)}
          >
            <SplitText text="Ich liebe dich." className="love-title" as="h2" delay={0.1} />
            {letterLines.map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={transitionFor(reduced, {
                  ...softSpring,
                  delay: 0.35 + i * 0.2,
                })}
              >
                {line}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={transitionFor(reduced, { ...softSpring, delay: 0.7 })}
            >
              <Moon />
              <p className="moon-line">Liebe dich von da bis zum Mond und zurück.</p>
            </motion.div>

            <motion.p
              className="signoff"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={transitionFor(reduced, { ...softSpring, delay: 0.85 })}
            >
              Dein
              <br />
              <strong>Gabs</strong>
            </motion.p>
          </motion.div>
        )}

        {showCta && (
          <motion.button
            type="button"
            className="cta"
            onClick={onNext}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            whileTap={{ scale: 0.96 }}
            transition={spring}
          >
            Noch was Praktisches
          </motion.button>
        )}
      </div>
    </section>
  )
}
