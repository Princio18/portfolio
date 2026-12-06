import { Fragment, useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

const DEFAULT_OFFSET = ['start end', 'end center']

function ScrollWord({ progress, index, total, startOpacity, children }) {
  const start = total <= 1 ? 0 : (index / total) * 0.82
  const end = Math.min(1, start + 0.18)
  const opacity = useTransform(progress, [start, end], [startOpacity, 1])

  return (
    <motion.span className="inline-block" style={{ opacity }}>
      {children}
    </motion.span>
  )
}

function ScrollWords({ targetRef, words, startOpacity, offset, smoothDuration }) {
  const { scrollYProgress } = useScroll({ target: targetRef, offset })
  const smoothProgress = useSpring(scrollYProgress, {
    duration: smoothDuration,
    bounce: 0,
  })

  return words.map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      <ScrollWord
        progress={smoothProgress}
        index={index}
        total={words.length}
        startOpacity={startOpacity}
      >
        {word}
      </ScrollWord>
      {index < words.length - 1 ? ' ' : null}
    </Fragment>
  ))
}

function LoadWords({ words, startOpacity, reduce }) {
  return words.map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      <motion.span
        className="inline-block"
        initial={reduce ? false : { opacity: startOpacity }}
        animate={{ opacity: 1 }}
        transition={{
          duration: reduce ? 0 : 0.45,
          delay: reduce ? 0 : Math.min(index * 0.03, 0.8),
          ease: 'easeOut',
        }}
      >
        {word}
      </motion.span>
      {index < words.length - 1 ? ' ' : null}
    </Fragment>
  ))
}

export default function ScrollRevealText({
  text,
  as: Tag = 'p',
  className = '',
  mode = 'scroll',
  startOpacity = 0.18,
  offset = DEFAULT_OFFSET,
  smoothDuration = 3,
}) {
  const reduce = useReducedMotion()
  const targetRef = useRef(null)
  const words = String(text ?? '')
    .split(/\s+/)
    .filter(Boolean)

  if (reduce) {
    return <Tag className={className}>{text}</Tag>
  }

  return (
    <Tag ref={targetRef} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {mode === 'load' ? (
          <LoadWords words={words} startOpacity={startOpacity} reduce={reduce} />
        ) : (
          <ScrollWords
            targetRef={targetRef}
            words={words}
            startOpacity={startOpacity}
            offset={offset}
            smoothDuration={smoothDuration}
          />
        )}
      </span>
    </Tag>
  )
}
