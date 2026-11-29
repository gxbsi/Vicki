import type { Transition } from "motion/react"

/** Critically damped default — Apple response ~0.4 */
export const softSpring: Transition = {
  type: "spring",
  bounce: 0,
  duration: 0.4,
}

/** Slight bounce only for wrong-answer recoil */
export const recoilSpring: Transition = {
  type: "spring",
  bounce: 0.35,
  duration: 0.35,
}

/** Lands with a small, soft overshoot — huts, seals, ornaments */
export const settleSpring: Transition = {
  type: "spring",
  bounce: 0.28,
  duration: 0.62,
}

export const easeOutExpo = [0.32, 0.72, 0, 1] as const

export function vibrate(ms = 10) {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(ms)
  }
}
