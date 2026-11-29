"use client"

import { motion } from "motion/react"
import { useState } from "react"
import type { Quiz } from "@/content/days"
import { easeOutExpo, settleSpring, softSpring, vibrate } from "@/lib/motion"
import Burst from "./Burst"

type Props = {
  quiz: Quiz
  reduced: boolean
  /** Richtig beantwortet: so viele Sterne gibt es dafür. */
  onSolved: (stars: number) => void
  /** Weiter zum Auspacken. */
  onContinue: () => void
}

const MARKS = ["A", "B", "C", "D"]
const MAX = 3

const STAR =
  "M12 1.6l3.1 6.9 7.5.8-5.6 5 1.6 7.4L12 17.9l-6.6 3.8 1.6-7.4-5.6-5 7.5-.8z"

export function Stars({ count, of = MAX }: { count: number; of?: number }) {
  return (
    <span className="star-row" aria-hidden="true">
      {Array.from({ length: of }, (_, i) => (
        <svg
          key={i}
          className={i < count ? "star-pip is-on" : "star-pip"}
          viewBox="0 0 24 24"
        >
          <path d={STAR} />
        </svg>
      ))}
    </span>
  )
}

/**
 * Quizfrage vor dem Auspacken. Drei Sterne beim ersten Versuch, jeder
 * Fehlgriff kostet einen, einer bleibt immer. Danach ein kurzer Fakt.
 */
export default function QuizGame({ quiz, reduced, onSolved, onContinue }: Props) {
  const [wrong, setWrong] = useState<string[]>([])
  const [solved, setSolved] = useState(false)
  const [shake, setShake] = useState(false)

  const worth = Math.max(1, MAX - wrong.length)

  const pick = (option: string) => {
    if (solved || wrong.includes(option)) return
    if (option === quiz.answer) {
      vibrate(14)
      setSolved(true)
      onSolved(worth)
      return
    }
    vibrate(28)
    setWrong((list) => [...list, option])
    setShake(true)
    window.setTimeout(() => setShake(false), 480)
  }

  const status = solved
    ? worth === 1
      ? "1 Stern geholt"
      : `${worth} Sterne geholt`
    : worth === 1
      ? "Noch 1 Stern zu holen"
      : `Noch ${worth} Sterne zu holen`

  return (
    <div className={solved ? "door-quiz is-solved" : "door-quiz"}>
      <p className="ribbon-tab">{solved ? "Richtig" : "Adventquiz"}</p>
      <h1 className="quiz-question">{quiz.question}</h1>

      <p className="quiz-worth">
        <Stars count={worth} />
        <span>{status}</span>
      </p>

      <motion.div
        className="quiz-grid"
        animate={shake ? { x: [0, -8, 8, -6, 4, 0] } : { x: 0 }}
        transition={
          shake ? { duration: 0.45, ease: easeOutExpo } : softSpring
        }
      >
        {quiz.options.map((option, i) => {
          const isWrong = wrong.includes(option)
          const isRight = solved && option === quiz.answer
          return (
            <motion.button
              key={option}
              type="button"
              className={[
                "quiz-tile",
                isWrong ? "is-wrong" : "",
                isRight ? "is-right" : "",
                solved && !isRight ? "is-faded" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              disabled={solved || isWrong}
              onClick={() => pick(option)}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...softSpring, delay: reduced ? 0 : 0.5 + i * 0.06 }}
            >
              <span className="quiz-mark" aria-hidden="true">
                {isRight ? (
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12.5l4.6 4.6L19 7.5" />
                  </svg>
                ) : (
                  MARKS[i]
                )}
              </span>
              <span className="quiz-label">{option}</span>
            </motion.button>
          )
        })}
      </motion.div>

      {solved && (
        <motion.div
          className="quiz-after"
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...settleSpring, delay: reduced ? 0 : 0.25 }}
        >
          <p className="quiz-fact">{quiz.fact}</p>
          <button type="button" className="quiz-go" onClick={onContinue}>
            Weiter zum Auspacken
          </button>
        </motion.div>
      )}
      {solved && !reduced && <Burst />}
    </div>
  )
}
