import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from 'motion/react'
import { useMemo, useRef, useState } from 'react'
import Burst from '../components/Burst'
import { softSpring, spring, transitionFor, vibrate } from '../motion'

type Props = { onNext: () => void }

type Step = {
  id: 'day' | 'month' | 'hold' | 'seal'
  title: string
  hint: string
  chip: string
}

const STEPS: Step[] = [
  {
    id: 'day',
    title: 'Welcher Tag war das?',
    hint: 'Tippe die richtige Zahl.',
    chip: '26.',
  },
  {
    id: 'month',
    title: 'Und welcher Monat?',
    hint: 'Wische durch die Monate.',
    chip: 'November',
  },
  {
    id: 'hold',
    title: 'Einen Moment festhalten',
    hint: 'Halte den Kreis, bis er voll ist.',
    chip: 'seitdem',
  },
  {
    id: 'seal',
    title: 'Erinnerung speichern',
    hint: 'Tippe dreimal auf den Leuchtturm.',
    chip: 'wir zwei',
  },
]

const DAYS = [18, 21, 24, 26, 29]
const MONTHS = [
  'Januar',
  'März',
  'Mai',
  'Juli',
  'September',
  'November',
  'Dezember',
]

export default function Puzzle({ onNext }: Props) {
  const reduced = useReducedMotion()
  const [stepIndex, setStepIndex] = useState(0)
  const [chips, setChips] = useState<string[]>([])
  const [flash, setFlash] = useState(false)
  const [wrongDay, setWrongDay] = useState<number | null>(null)
  const [monthWrong, setMonthWrong] = useState(false)
  const [monthIndex, setMonthIndex] = useState(0)
  const [holdProgress, setHoldProgress] = useState(0)
  const [holding, setHolding] = useState(false)
  const [taps, setTaps] = useState(0)
  const [burst, setBurst] = useState(false)
  const [swipeGlow, setSwipeGlow] = useState(0)

  const holdRaf = useRef<number | null>(null)
  const completing = useRef(false)
  const monthRef = useRef<HTMLDivElement>(null)
  const dragX = useMotionValue(0)
  const getMonthWidth = () => monthRef.current?.offsetWidth ?? 280

  const step = STEPS[stepIndex]
  const done = chips.length === STEPS.length
  const progress = useMemo(() => chips.length / STEPS.length, [chips.length])

  const completeStep = () => {
    if (!step || completing.current || chips.includes(step.chip)) return
    completing.current = true
    setFlash(true)
    setBurst(true)
    vibrate(12)
    const next = [...chips, step.chip]
    setChips(next)
    window.setTimeout(() => {
      setFlash(false)
      setBurst(false)
      setHoldProgress(0)
      setHolding(false)
      setTaps(0)
      setSwipeGlow(0)
      setWrongDay(null)
      setMonthWrong(false)
      if (next.length < STEPS.length) {
        setStepIndex((i) => i + 1)
      }
      completing.current = false
    }, 520)
  }

  const pickDay = (day: number) => {
    if (step?.id !== 'day') return
    if (day === 26) {
      completeStep()
    } else {
      setWrongDay(day)
      vibrate(20)
      window.setTimeout(() => setWrongDay(null), 420)
    }
  }

  const snapMonth = (index: number) => {
    const clamped = Math.max(0, Math.min(MONTHS.length - 1, index))
    setMonthIndex(clamped)
    animate(dragX, -clamped * getMonthWidth(), softSpring)
  }

  const onMonthDragEnd = () => {
    if (step?.id !== 'month') return
    const w = getMonthWidth()
    snapMonth(Math.round(-dragX.get() / w))
    setSwipeGlow(0)
  }

  const confirmMonth = () => {
    if (step?.id !== 'month') return
    if (MONTHS[monthIndex] === 'November') completeStep()
    else {
      setMonthWrong(true)
      vibrate(20)
      window.setTimeout(() => setMonthWrong(false), 420)
    }
  }

  const startHold = () => {
    if (step?.id !== 'hold' || done) return
    setHolding(true)
    const started = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - started) / 1000)
      setHoldProgress(p)
      if (p >= 1) {
        completeStep()
        return
      }
      holdRaf.current = requestAnimationFrame(tick)
    }
    holdRaf.current = requestAnimationFrame(tick)
  }

  const endHold = () => {
    if (holdRaf.current) cancelAnimationFrame(holdRaf.current)
    setHolding(false)
    setHoldProgress(0)
  }

  const tapBeacon = () => {
    if (step?.id !== 'seal') return
    const next = taps + 1
    setTaps(next)
    vibrate(8)
    if (next >= 3) completeStep()
  }

  return (
    <section className={`screen puzzle ${flash ? 'is-flash' : ''}`}>
      <div className="puzzle-header">
        <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          Kleines Rätsel
        </motion.p>
        <motion.h2
          className="display-sm"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionFor(reduced, softSpring)}
        >
          Unser Datum
        </motion.h2>
        <div
          className="progress-track"
          aria-label={`Fortschritt ${chips.length} von ${STEPS.length}`}
        >
          <motion.div
            className="progress-fill"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress }}
            transition={softSpring}
            style={{ width: '100%', transformOrigin: 'left center' }}
          />
        </div>
        <p className="progress-label">
          {done ? 'Geschafft' : `${chips.length + 1} / ${STEPS.length}`}
        </p>
      </div>

      <div className="puzzle-stage">
        <Burst active={burst} count={14} originX="50%" originY="45%" />

        <AnimatePresence mode="wait">
          {!done && step?.id === 'day' && (
            <motion.div
              key="day"
              className="stage-panel"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={softSpring}
            >
              <div className="day-grid">
                {DAYS.map((d) => (
                  <motion.button
                    key={d}
                    type="button"
                    className={`day-chip ${wrongDay === d ? 'is-wrong' : ''} ${d === 26 ? 'is-special' : ''}`}
                    onClick={() => pickDay(d)}
                    animate={wrongDay === d ? { x: [0, -10, 10, -8, 6, 0] } : { x: 0 }}
                    transition={{ duration: 0.42 }}
                    whileTap={{ scale: 0.94 }}
                  >
                    {d}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {!done && step?.id === 'month' && (
            <motion.div
              key="month"
              className="stage-panel"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={softSpring}
            >
              <motion.div
                className={`month-wheel ${monthWrong ? 'is-wrong' : ''}`}
                style={{ ['--swipe' as string]: String(swipeGlow) }}
                animate={monthWrong ? { x: [0, -10, 10, -8, 6, 0] } : { x: 0 }}
                transition={{ duration: 0.42 }}
              >
                <button
                  type="button"
                  className="month-nav"
                  aria-label="Vorheriger Monat"
                  onClick={() => snapMonth(monthIndex - 1)}
                >
                  ‹
                </button>
                <div ref={monthRef} style={{ flex: 1, overflow: 'hidden' }}>
                  <motion.div
                    className="month-track"
                    style={{ x: dragX }}
                    drag="x"
                    dragConstraints={{
                      left: -(MONTHS.length - 1) * getMonthWidth(),
                      right: 0,
                    }}
                    dragElastic={0.12}
                    onDrag={(_, info) => {
                      setSwipeGlow(Math.min(1, Math.abs(info.offset.x) / 90))
                    }}
                    onDragEnd={onMonthDragEnd}
                  >
                    {MONTHS.map((m, i) => (
                      <span
                        key={m}
                        className={`month-item ${i === monthIndex ? 'is-active' : ''}`}
                      >
                        {m}
                      </span>
                    ))}
                  </motion.div>
                </div>
                <button
                  type="button"
                  className="month-nav"
                  aria-label="Nächster Monat"
                  onClick={() => snapMonth(monthIndex + 1)}
                >
                  ›
                </button>
              </motion.div>
              <motion.button
                type="button"
                className="cta cta-compact"
                onClick={confirmMonth}
                whileTap={{ scale: 0.96 }}
              >
                Passt
              </motion.button>
            </motion.div>
          )}

          {!done && step?.id === 'hold' && (
            <motion.div
              key="hold"
              className="stage-panel"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={softSpring}
            >
              <motion.button
                type="button"
                className={`hold-orb ${holding ? 'is-holding' : ''}`}
                style={{ ['--hold' as string]: String(holdProgress) }}
                onPointerDown={startHold}
                onPointerUp={endHold}
                onPointerLeave={endHold}
                onContextMenu={(e) => e.preventDefault()}
                aria-label="Moment festhalten"
                animate={{ scale: holding ? 1.04 : 1 }}
                transition={spring}
              >
                <span className="hold-ring" />
                <span className="hold-core" />
              </motion.button>
              <p className="hold-pct">{Math.round(holdProgress * 100)}%</p>
            </motion.div>
          )}

          {!done && step?.id === 'seal' && (
            <motion.div
              key="seal"
              className="stage-panel"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={softSpring}
            >
              <motion.button
                type="button"
                className={`beacon ${taps > 0 ? 'is-lit' : ''}`}
                onClick={tapBeacon}
                aria-label="Leuchtturm tippen"
                whileTap={{ scale: 0.96 }}
              >
                <motion.span
                  className="beacon-beam"
                  animate={
                    reduced
                      ? { opacity: taps > 0 ? 1 : 0.25 }
                      : {
                          rotate: [-18, 12, -18],
                          opacity: taps > 0 ? [0.7, 1, 0.7] : 0.25,
                        }
                  }
                  transition={
                    reduced
                      ? { duration: 0.2 }
                      : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
                  }
                />
                <motion.span
                  className="beacon-tower"
                  key={taps}
                  animate={
                    taps > 0
                      ? { filter: ['brightness(1)', 'brightness(1.35)', 'brightness(1)'] }
                      : {}
                  }
                  transition={{ duration: 0.45 }}
                />
                <span className="beacon-base" />
              </motion.button>
              <div className="tap-dots" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className={`tap-dot ${taps > i ? 'filled' : ''}`}
                    animate={taps > i ? { scale: [0.6, 1.2, 1] } : { scale: 1 }}
                    transition={spring}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {done && (
            <motion.div
              key="reveal"
              className="stage-panel reveal-panel"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={softSpring}
            >
              <p className="reveal-text">
                Der 26. November. Seitdem <em>wir zwei</em>.
              </p>
              <p className="reveal-sub">Vier Ziffern. Tag und Monat.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="puzzle-footer">
        <AnimatePresence mode="wait">
          {!done && step && (
            <motion.div
              className="step-card"
              key={step.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={softSpring}
            >
              <p className="step-label">{step.title}</p>
              <p className="step-hint">{step.hint}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="fragments">
          <AnimatePresence>
            {chips.map((c) => (
              <motion.span
                key={c}
                layoutId={`chip-${c}`}
                className="fragment"
                initial={{ opacity: 0, scale: 0.6, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={spring}
              >
                {c}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {done && (
            <motion.button
              type="button"
              className="cta"
              onClick={onNext}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              whileTap={{ scale: 0.96 }}
              transition={spring}
            >
              Code eingeben
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
