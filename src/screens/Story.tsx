import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useMemo, useState } from 'react'
import { snappySpring, softSpring, spring, transitionFor, vibrate } from '../motion'

type Props = { onNext: () => void }

export default function Story({ onNext }: Props) {
  const reduced = useReducedMotion()
  const [opened, setOpened] = useState(false)
  const dust = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        x: (i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 10),
        y: -8 - (i % 5) * 6,
      })),
    [],
  )

  const open = () => {
    if (opened) return
    setOpened(true)
    vibrate(10)
  }

  return (
    <section className="screen story">
      <div className="story-content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.05 }}
        >
          Morgen
        </motion.p>
        <motion.h2
          className="display"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionFor(reduced, softSpring)}
        >
          Wir fahren nach <span className="accent">Grado</span>
        </motion.h2>
        <motion.p
          className="lead"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionFor(reduced, { ...softSpring, delay: 0.12 })}
        >
          An die Adria. Vorher brauchst du noch den Code.
        </motion.p>

        <motion.button
          type="button"
          className={`ticket ${opened ? 'is-open' : ''}`}
          onClick={open}
          aria-expanded={opened}
          initial={{ opacity: 0, y: 30, rotateX: 12 }}
          animate={{
            opacity: 1,
            y: opened ? -4 : 0,
            rotateX: 0,
          }}
          whileTap={opened ? undefined : { scale: 0.985 }}
          transition={spring}
          style={{ transformPerspective: 800 }}
        >
          <div className="ticket-front">
            <motion.span
              className="ticket-stamp"
              initial={reduced ? false : { scale: 2.2, opacity: 0, rotate: -28 }}
              animate={{ scale: 1, opacity: 1, rotate: -6 }}
              transition={transitionFor(reduced, { ...snappySpring, delay: 0.35 })}
            >
              GRD
              {!reduced &&
                dust.map((d) => (
                  <motion.span
                    key={d.id}
                    className="stamp-dust"
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                    animate={{ opacity: [0, 1, 0], x: d.x, y: d.y, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.4 + d.id * 0.03 }}
                    style={{ left: '50%', top: '50%' }}
                  />
                ))}
            </motion.span>
            <span className="ticket-route">Vicki & Gabs</span>
            {!opened && <span className="ticket-label">Antippen</span>}
          </div>

          <motion.div
            className="ticket-perforation"
            aria-hidden="true"
            animate={opened ? { scaleX: [1, 1.02, 1], opacity: [1, 0.4, 1] } : {}}
            transition={{ duration: 0.45 }}
          />

          <motion.div
            className="ticket-inside"
            aria-hidden={!opened}
            initial={false}
            animate={
              opened
                ? { height: 'auto', opacity: 1, paddingTop: 8, paddingBottom: 22 }
                : { height: 0, opacity: 0, paddingTop: 0, paddingBottom: 0 }
            }
            transition={softSpring}
            style={{ overflow: 'hidden' }}
          >
            <p>Vier Ziffern.</p>
            <p className="ticket-hint">Unser Datum — weißt du noch?</p>
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {opened && (
            <motion.button
              type="button"
              className="cta"
              onClick={onNext}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              whileTap={{ scale: 0.96 }}
              transition={spring}
            >
              Weiter
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
