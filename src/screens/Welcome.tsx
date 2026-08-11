import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import SplitText from '../components/SplitText'
import { softSpring, spring, transitionFor } from '../motion'

type Props = { onNext: () => void }

export default function Welcome({ onNext }: Props) {
  const reduced = useReducedMotion()
  const [showSub, setShowSub] = useState(false)
  const [showCta, setShowCta] = useState(false)

  useEffect(() => {
    const t1 = window.setTimeout(() => setShowSub(true), reduced ? 100 : 900)
    const t2 = window.setTimeout(() => setShowCta(true), reduced ? 200 : 1600)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [reduced])

  return (
    <section className="screen welcome">
      <div className="welcome-content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionFor(reduced, { ...softSpring, delay: 0.1 })}
        >
          Hey
        </motion.p>

        <SplitText text="Liebe Vicki." className="brand-title" as="h1" delay={0.2} />

        <AnimatePresence>
          {showSub && (
            <motion.p
              className="lead"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={transitionFor(reduced, softSpring)}
            >
              Ich hab was für dich vorbereitet. Dauert zwei Minuten.
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showCta && (
            <motion.button
              type="button"
              className="cta pulse"
              onClick={onNext}
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={reduced ? undefined : { scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={spring}
            >
              Los geht’s
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <div className="wave-layer" aria-hidden="true">
        <motion.div
          className="wave wave-1"
          animate={reduced ? undefined : { x: [0, '-4%', 0], y: [0, 6, 0], skewX: [0, 2, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="wave wave-2"
          animate={reduced ? undefined : { x: [0, '3%', 0], y: [0, -5, 0], skewX: [0, -2, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="wave wave-3"
          animate={reduced ? undefined : { x: [0, '-3%', 0], y: [0, 8, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </section>
  )
}
