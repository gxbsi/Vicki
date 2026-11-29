"use client"

import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Fragment, useEffect, useRef, useState } from "react"
import type { Extras, Motif, Quiz, Theme, Voucher } from "@/content/days"
import type { DoorAccess } from "@/lib/date"
import { formatUnlockLabel } from "@/lib/date"
import {
  getProgress,
  markSolved,
  markUnpacked,
  progressSnapshot,
  starScore,
} from "@/lib/storage"
import { easeOutExpo, settleSpring, softSpring, vibrate } from "@/lib/motion"
import AdventTree from "./AdventTree"
import Burst from "./Burst"
import DoubleBezel from "./DoubleBezel"
import GiftMotif from "./GiftMotif"
import { Bauble, Flourish, WaxSeal, Wreath } from "./Ornaments"
import QuizGame, { Stars } from "./QuizGame"
import WrapPaper from "./WrapPaper"

export type Gift = {
  name: string
  note?: string
  motif: Motif
  letter: string
  voucher?: Voucher
  extras?: Extras
}

type Props = {
  day: number
  access: DoorAccess
  occasion?: string
  /**
   * Farben des Geschenks. Sie gelten erst nach dem Quiz, damit die Karte
   * vorher nichts verrät.
   */
  theme?: Theme
  quiz: Quiz | null
  gift: Gift | null
}

type Phase = "locked" | "quiz" | "unpack" | "letter"

const LAST_DAY = 24

/** Brieftext: Initiale in Schreibschrift, danach Wort für Wort. */
function LetterText({ text, reduced }: { text: string; reduced: boolean }) {
  const paragraphs = text.split(/\n\s*\n/)
  let count = 0

  return (
    <div className="letter-text">
      {paragraphs.map((paragraph, p) => {
        const dropCap = p === 0 && /^\p{L}/u.test(paragraph)
        const initial = dropCap ? paragraph[0] : ""
        const words = (dropCap ? paragraph.slice(1) : paragraph).split(" ")

        return (
          <p key={p} className="letter-body" aria-label={paragraph}>
            {initial && (
              <motion.span
                className="letter-initial"
                aria-hidden="true"
                initial={reduced ? false : { opacity: 0, scale: 0.6, rotate: -8 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ ...settleSpring, delay: reduced ? 0 : 0.5 }}
              >
                {initial}
              </motion.span>
            )}
            {words.map((word, i) => {
              const index = count++
              return (
                <Fragment key={i}>
                  <motion.span
                    className="letter-word"
                    aria-hidden="true"
                    initial={
                      reduced ? false : { opacity: 0, y: 7, filter: "blur(5px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.55,
                      ease: easeOutExpo,
                      delay: reduced ? 0 : 0.62 + index * 0.04,
                    }}
                  >
                    {word}
                  </motion.span>{" "}
                </Fragment>
              )
            })}
          </p>
        )
      })}
    </div>
  )
}

function VoucherCard({ voucher }: { voucher: Voucher }) {
  return (
    <div className="voucher">
      <p className="voucher-kicker">Gutschein</p>
      <p className="voucher-title">{voucher.title}</p>
      <ul className="voucher-lines">
        {voucher.lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {voucher.fine && <p className="voucher-fine">{voucher.fine}</p>}
    </div>
  )
}

function ExtrasList({ extras }: { extras: Extras }) {
  return (
    <div className="extras">
      <p className="extras-title">{extras.title}</p>
      <ul>
        {extras.items.map((item) => (
          <li key={item.name}>
            <strong>{item.name}</strong> {item.text}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Die Sterne aus dem Quiz; am letzten Tag dazu die Summe über alle Türchen. */
function QuizStars({ stars, day }: { stars?: number; day: number }) {
  if (typeof stars !== "number" || stars < 1) return null
  const total = day === LAST_DAY ? starScore(progressSnapshot()) : null

  return (
    <div className="quiz-stars">
      <Stars count={Math.min(3, stars)} />
      {total && total.days > 1 && (
        <p>
          Im Quiz hast du {total.stars} von {total.days * 3} Sternen geholt.
        </p>
      )}
    </div>
  )
}

export default function DoorExperience({
  day,
  access,
  occasion,
  theme,
  quiz,
  gift,
}: Props) {
  const reduced = useReducedMotion() ?? false
  const [phase, setPhase] = useState<Phase | null>(null)
  const [stars, setStars] = useState<number | undefined>(undefined)
  const [opening, setOpening] = useState(false)
  const timers = useRef<number[]>([])

  useEffect(() => {
    if (access === "locked") {
      setPhase("locked")
      return
    }
    const progress = getProgress(day)
    setStars(progress.stars)
    if (progress.unpacked) {
      setPhase("letter")
    } else if (progress.solved) {
      setPhase("unpack")
    } else {
      setPhase("quiz")
    }
  }, [access, day])

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach((t) => window.clearTimeout(t))
  }, [])

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, reduced ? 0 : ms))
  }

  const onSolved = (won: number) => {
    markSolved(day, won)
    setStars(won)
  }

  const onUnpack = () => {
    if (opening) return
    vibrate(12)
    markUnpacked(day)
    setOpening(true)
    later(() => setPhase("letter"), 620)
  }

  if (!phase) {
    return <div className="door-shell door-loading" />
  }

  return (
    <div
      className={phase === "letter" ? "door-shell is-revealed" : "door-shell"}
      data-theme={phase === "quiz" || phase === "locked" ? undefined : theme}
    >
      <div className="door-mast">
        <AnimatePresence mode="wait" initial={false}>
          {phase === "letter" ? (
            <motion.div
              key="tree"
              className="door-mast-swap"
              initial={reduced ? false : { opacity: 0, y: 14, scale: 0.86 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={settleSpring}
            >
              <AdventTree dropDay={day} />
            </motion.div>
          ) : (
            <motion.div
              key="wreath"
              className="door-mast-swap"
              initial={reduced ? false : { opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.84, transition: { duration: 0.22 } }}
              transition={settleSpring}
            >
              <Wreath>
                <motion.p
                  className="door-num"
                  initial={reduced ? false : { opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ ...settleSpring, delay: reduced ? 0 : 0.55 }}
                >
                  {day}
                </motion.p>
              </Wreath>
            </motion.div>
          )}
        </AnimatePresence>
        {occasion && (
          <motion.p
            className="door-occasion"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...softSpring, delay: reduced ? 0 : 0.9 }}
          >
            {occasion}
          </motion.p>
        )}
      </div>

      <AnimatePresence mode="wait">
        {phase === "locked" && (
          <motion.div
            key="locked"
            className="door-panel"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ ...softSpring, delay: reduced ? 0 : 0.35 }}
          >
            <DoubleBezel>
              <div className="door-locked">
                <Bauble />
                <h1 className="display">Noch geschlossen.</h1>
                <p className="lead">{formatUnlockLabel(day)}</p>
              </div>
            </DoubleBezel>
            <Link href="/" className="text-link">
              Zurück zum Kalender
            </Link>
          </motion.div>
        )}

        {phase === "quiz" && quiz && (
          <motion.div
            key="quiz"
            className="door-panel"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ ...softSpring, delay: reduced ? 0 : 0.35 }}
          >
            <DoubleBezel>
              <QuizGame
                quiz={quiz}
                reduced={reduced}
                onSolved={onSolved}
                onContinue={() => setPhase("unpack")}
              />
            </DoubleBezel>
          </motion.div>
        )}

        {(phase === "unpack" || phase === "letter") && gift && (
          <motion.div
            key="letter"
            className="door-panel"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 26, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0 }}
            transition={settleSpring}
          >
            <DoubleBezel>
              <div
                className={
                  phase === "unpack" ? "door-letter is-wrapped" : "door-letter"
                }
              >
                {phase === "unpack" && <p className="ribbon-tab">Richtig</p>}
                {phase === "letter" && (
                  <motion.div
                    className="seal-wrap"
                    initial={reduced ? false : { opacity: 0, scale: 1.9, rotate: -24 }}
                    animate={{ opacity: 1, scale: 1, rotate: -7 }}
                    transition={{
                      type: "spring",
                      bounce: 0.45,
                      duration: 0.55,
                      delay: reduced ? 0 : 0.28,
                    }}
                  >
                    <WaxSeal />
                  </motion.div>
                )}
                {/* Unter dem Papier liegt der Brief schon fertig: das Wischen ist die Enthüllung */}
                <div aria-hidden={phase === "unpack"}>
                  <div className="gift-head">
                    <p className="gift-for">Für dich</p>
                    <div className="motif-badge">
                      <GiftMotif motif={gift.motif} />
                    </div>
                    <h1 className="gift-name">{gift.name}</h1>
                    {gift.note && <p className="gift-note">{gift.note}</p>}
                  </div>
                  <LetterText
                    text={gift.letter}
                    reduced={reduced || phase === "unpack"}
                  />
                  {gift.voucher && <VoucherCard voucher={gift.voucher} />}
                  {gift.extras && <ExtrasList extras={gift.extras} />}
                  <Flourish className="letter-flourish" />
                  {phase === "letter" && <QuizStars stars={stars} day={day} />}
                </div>
                {phase === "unpack" && (
                  <WrapPaper done={opening} onDone={onUnpack} />
                )}
                {opening && !reduced && <Burst />}
              </div>
            </DoubleBezel>
            {phase === "unpack" ? (
              <button
                type="button"
                className="text-link is-plain"
                onClick={onUnpack}
                disabled={opening}
              >
                Ohne Wischen öffnen
              </button>
            ) : (
              <Link href="/" className="text-link">
                Zurück zum Kalender
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
