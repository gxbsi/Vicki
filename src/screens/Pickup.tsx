import { motion, useReducedMotion } from 'motion/react'
import { softSpring, transitionFor } from '../motion'

export default function Pickup() {
  const reduced = useReducedMotion()

  return (
    <section className="screen pickup">
      <div className="pickup-content">
        <motion.div
          className="pickup-breathe"
          aria-hidden="true"
          animate={reduced ? undefined : { opacity: [0.4, 0.85, 0.4], scale: [1, 1.08, 1] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionFor(reduced, softSpring)}
        >
          Praktisch
        </motion.p>
        <motion.h2
          className="display"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionFor(reduced, { ...softSpring, delay: 0.12 })}
        >
          Ich hol dich ab.
        </motion.h2>
        <motion.p
          className="lead"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionFor(reduced, { ...softSpring, delay: 0.24 })}
        >
          So gegen <span className="accent shimmer">16–17 Uhr</span>. Dann fahren
          wir nach Grado.
        </motion.p>
        <motion.p
          className="pickup-note"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionFor(reduced, { ...softSpring, delay: 0.4 })}
        >
          Bis morgen. Freu mich.
        </motion.p>
      </div>
    </section>
  )
}
