import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useState, type PointerEvent as ReactPointerEvent } from 'react'
import Burst from '../components/Burst'
import { softSpring, spring, transitionFor, vibrate } from '../motion'

const SECRET = '2611'

type Props = { onUnlock: () => void }

type Ripple = { id: number; x: number; y: number; key: string }

export default function Lock({ onUnlock }: Props) {
  const reduced = useReducedMotion()
  const [digits, setDigits] = useState('')
  const [shake, setShake] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const [hint, setHint] = useState('')
  const [wrongFlash, setWrongFlash] = useState(false)
  const [ripples, setRipples] = useState<Ripple[]>([])
  const [ringKey, setRingKey] = useState(0)

  const addRipple = (key: string, e: ReactPointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const id = Date.now() + Math.random()
    setRipples((r) => [
      ...r,
      {
        id,
        key,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      },
    ])
    window.setTimeout(() => {
      setRipples((r) => r.filter((p) => p.id !== id))
    }, 500)
  }

  const press = (n: string, e?: ReactPointerEvent<HTMLButtonElement>) => {
    if (unlocked || digits.length >= 4) return
    if (e) addRipple(n, e)
    vibrate(6)
    const next = digits + n
    setDigits(next)
    setHint('')
    if (next.length === 4) {
      if (next === SECRET) {
        setUnlocked(true)
        setRingKey((k) => k + 1)
        vibrate(24)
        window.setTimeout(onUnlock, reduced ? 200 : 900)
      } else {
        setShake(true)
        setWrongFlash(true)
        setHint('Nicht ganz — unser Datum.')
        vibrate(30)
        window.setTimeout(() => {
          setShake(false)
          setWrongFlash(false)
          setDigits('')
        }, 520)
      }
    }
  }

  const backspace = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (unlocked) return
    addRipple('back', e)
    setDigits((d) => d.slice(0, -1))
    setHint('')
  }

  return (
    <section className="screen lock">
      <div className="lock-content">
        <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          Code
        </motion.p>
        <motion.h2
          className="display-sm"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionFor(reduced, softSpring)}
        >
          Vier Ziffern
        </motion.h2>
        <motion.p
          className="lead soft"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionFor(reduced, { ...softSpring, delay: 0.1 })}
          style={{ marginLeft: 'auto', marginRight: 'auto' }}
        >
          Tag und Monat. Als wir zusammengekommen sind.
        </motion.p>

        <motion.div
          className={`pin-dots ${unlocked ? 'unlocked' : ''}`}
          animate={shake ? { x: [0, -10, 10, -8, 6, 0] } : { x: 0 }}
          transition={{ duration: 0.45 }}
        >
          {[0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className={`dot ${digits.length > i ? 'filled' : ''} ${unlocked ? 'glow' : ''}`}
              animate={
                digits.length > i
                  ? { scale: [0.6, 1.2, 1] }
                  : { scale: 1 }
              }
              transition={spring}
            />
          ))}
        </motion.div>

        <AnimatePresence>
          {hint && (
            <motion.p
              className="pin-hint"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {hint}
            </motion.p>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {unlocked && (
            <motion.p
              className="pin-success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={spring}
            >
              Passt.
            </motion.p>
          )}
        </AnimatePresence>

        <div className="keypad" aria-label="Zahlenfeld">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((key) => {
            if (key === '') return <span key="empty" className="key empty" />
            if (key === '⌫') {
              return (
                <motion.button
                  key="back"
                  type="button"
                  className="key ghost"
                  onPointerDown={backspace}
                  whileTap={{ scale: 0.9 }}
                >
                  ⌫
                  {ripples
                    .filter((r) => r.key === 'back')
                    .map((r) => (
                      <motion.span
                        key={r.id}
                        className="key-ripple"
                        style={{ left: r.x, top: r.y, width: 10, height: 10 }}
                        initial={{ opacity: 0.6, scale: 0 }}
                        animate={{ opacity: 0, scale: 8 }}
                        transition={{ duration: 0.45 }}
                      />
                    ))}
                </motion.button>
              )
            }
            return (
              <motion.button
                key={key}
                type="button"
                className="key"
                onPointerDown={(e) => press(key, e)}
                disabled={unlocked}
                whileTap={unlocked ? undefined : { scale: 0.9 }}
              >
                {key}
                {ripples
                  .filter((r) => r.key === key)
                  .map((r) => (
                    <motion.span
                      key={r.id}
                      className="key-ripple"
                      style={{ left: r.x, top: r.y, width: 10, height: 10 }}
                      initial={{ opacity: 0.6, scale: 0 }}
                      animate={{ opacity: 0, scale: 8 }}
                      transition={{ duration: 0.45 }}
                    />
                  ))}
              </motion.button>
            )
          })}
        </div>

        <AnimatePresence>
          {wrongFlash && (
            <motion.div
              className="lock-wrong-flash"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            />
          )}
        </AnimatePresence>

        <Burst active={unlocked} count={22} originX="50%" originY="28%" />

        {unlocked && (
          <>
            <motion.div
              className="unlock-burst"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0, 1, 0], scale: [0.6, 1.2, 1.4] }}
              transition={{ duration: 0.9 }}
            />
            {[0, 1, 2].map((i) => (
              <motion.span
                key={`${ringKey}-${i}`}
                className="unlock-ring"
                initial={{ opacity: 0.8, scale: 0.4 }}
                animate={{ opacity: 0, scale: 4 + i }}
                transition={{ duration: 0.85, delay: i * 0.1, ease: 'easeOut' }}
              />
            ))}
          </>
        )}
      </div>
    </section>
  )
}
