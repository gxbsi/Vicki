import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useState } from 'react'
import Burst from '../components/Burst'
import { softSpring, spring, transitionFor, vibrate } from '../motion'

type Props = { onYes: () => void }

export default function Excite({ onYes }: Props) {
  const reduced = useReducedMotion()
  const [neinCount, setNeinCount] = useState(0)
  const [bursting, setBursting] = useState(false)
  const [flash, setFlash] = useState(false)

  const neinX = useMotionValue(0)
  const neinY = useMotionValue(0)
  const sx = useSpring(neinX, { stiffness: 380, damping: 22 })
  const sy = useSpring(neinY, { stiffness: 380, damping: 22 })

  const jaScale = Math.min(1.3, 1 + neinCount * 0.1)
  const neinOpacity = Math.max(0.35, 1 - neinCount * 0.15)
  const neinScale = Math.max(0.82, 1 - neinCount * 0.06)

  const flee = () => {
    const angle = Math.random() * Math.PI * 2
    const dist = 48 + Math.random() * 56
    neinX.set(Math.cos(angle) * dist)
    neinY.set(Math.sin(angle) * dist)
    setNeinCount((n) => n + 1)
    vibrate(6)
  }

  const handleYes = () => {
    setBursting(true)
    setFlash(true)
    vibrate(18)
    window.setTimeout(onYes, reduced ? 120 : 520)
  }

  return (
    <section className="screen excite">
      <div className="excite-content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Ehrliche Frage
        </motion.p>
        <motion.h2
          className="display"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionFor(reduced, softSpring)}
        >
          Freust du dich schon?
        </motion.h2>
        <motion.p
          className="lead"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionFor(reduced, { ...softSpring, delay: 0.1 })}
        >
          Einfach so.
        </motion.p>

        <div className="choice-row">
          <motion.button
            type="button"
            className="cta choice-yes"
            animate={{ scale: jaScale }}
            transition={spring}
            whileTap={{ scale: jaScale * 0.96 }}
            onClick={handleYes}
          >
            Ja
          </motion.button>

          <motion.button
            type="button"
            className="cta choice-no"
            style={{ x: sx, y: sy, opacity: neinOpacity, scale: neinScale }}
            onPointerEnter={flee}
            onClick={flee}
            whileTap={{ scale: neinScale * 0.9 }}
          >
            Nein
          </motion.button>

          <Burst active={bursting} originX="35%" originY="50%" count={20} />
        </div>

        <AnimatePresence mode="wait">
          {neinCount > 0 && (
            <motion.p
              className="tease-hint"
              key={neinCount}
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              transition={spring}
            >
              {neinCount === 1
                ? 'Sicher?'
                : neinCount === 2
                  ? 'Versuch’s nochmal.'
                  : 'Komm schon…'}
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {flash && (
            <motion.div
              className="excite-flash"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0, 1, 0], scale: [0.6, 1.2, 1.4] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55 }}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
