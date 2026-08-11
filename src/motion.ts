import type { Transition, Variants } from 'motion/react'

export const spring = {
  type: 'spring',
  stiffness: 420,
  damping: 32,
  mass: 0.9,
} as const satisfies Transition

export const softSpring = {
  type: 'spring',
  stiffness: 180,
  damping: 24,
} as const satisfies Transition

export const snappySpring = {
  type: 'spring',
  stiffness: 520,
  damping: 28,
  mass: 0.7,
} as const satisfies Transition

export const stagger = (i: number, base = 0.06): Transition => ({
  delay: base * i,
  ...spring,
})

export const screenFade: Variants = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -18, scale: 0.985 },
}

export const screenCard: Variants = {
  initial: { opacity: 0, y: 40, rotateX: 8 },
  animate: { opacity: 1, y: 0, rotateX: 0 },
  exit: { opacity: 0, y: -24, scale: 0.96 },
}

export const screenWipe: Variants = {
  initial: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
  animate: { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
  exit: { opacity: 0, clipPath: 'inset(0 0 0 100%)' },
}

export const screenZoom: Variants = {
  initial: { opacity: 0, scale: 1.08 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.94 },
}

export const screenFlash: Variants = {
  initial: { opacity: 0, filter: 'brightness(2)' },
  animate: { opacity: 1, filter: 'brightness(1)' },
  exit: { opacity: 0, filter: 'brightness(1.6)' },
}

export const screenSoft: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
}

export function vibrate(ms = 8) {
  try {
    navigator.vibrate?.(ms)
  } catch {
    /* ignore */
  }
}

export function transitionFor(reduced: boolean | null, t: Transition): Transition {
  if (reduced) return { duration: 0.01 }
  return t
}
