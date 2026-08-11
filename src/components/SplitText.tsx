import { motion, useReducedMotion } from 'motion/react'
import { spring, transitionFor } from '../motion'

type Mode = 'chars' | 'words'

type Props = {
  text: string
  className?: string
  mode?: Mode
  delay?: number
  staggerDelay?: number
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

export default function SplitText({
  text,
  className,
  mode = 'chars',
  delay = 0,
  staggerDelay = 0.045,
  as: Tag = 'span',
}: Props) {
  const reduced = useReducedMotion()
  const parts = mode === 'words' ? text.split(/(\s+)/) : Array.from(text)

  return (
    <Tag className={className} aria-label={text}>
      {parts.map((part, i) => {
        if (mode === 'words' && /^\s+$/.test(part)) {
          return <span key={`s-${i}`}>{part}</span>
        }
        return (
          <motion.span
            key={`${part}-${i}`}
            className="split-unit"
            aria-hidden="true"
            initial={
              reduced
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 14, filter: 'blur(8px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={transitionFor(reduced, {
              ...spring,
              delay: delay + i * staggerDelay,
            })}
            style={{ display: 'inline-block', whiteSpace: 'pre' }}
          >
            {part === ' ' ? '\u00A0' : part}
          </motion.span>
        )
      })}
    </Tag>
  )
}
