import { motion, useReducedMotion } from 'motion/react'
import { useEffect } from 'react'
import SplitText from '../components/SplitText'
import { softSpring, transitionFor } from '../motion'

type Props = { onNext: () => void }

export default function BetterSo({ onNext }: Props) {
  const reduced = useReducedMotion()

  useEffect(() => {
    const t = window.setTimeout(onNext, reduced ? 600 : 2000)
    return () => window.clearTimeout(t)
  }, [onNext, reduced])

  return (
    <section
      className="screen better-so"
      onClick={onNext}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onNext()
      }}
    >
      <motion.div
        className="better-so-content"
        initial={
          reduced
            ? { opacity: 1 }
            : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }
        }
        animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
        transition={transitionFor(reduced, { duration: 0.7, ease: [0.22, 1, 0.36, 1] })}
      >
        <SplitText text="Besser is." className="display" as="h2" delay={0.15} />
        <motion.p
          className="lead"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionFor(reduced, { ...softSpring, delay: 0.55 })}
        >
          Dann weiter.
        </motion.p>
      </motion.div>
    </section>
  )
}
