import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile.js'

const FULL_NAME = profile.name
const ACCENT_INDEX = FULL_NAME.lastIndexOf(' ') + 1
const TYPE_DELAY = 75

export default function TypewriterName() {
  const reduce = useReducedMotion()
  const [count, setCount] = useState(reduce ? FULL_NAME.length : 0)

  useEffect(() => {
    if (reduce) {
      setCount(FULL_NAME.length)
      return undefined
    }

    setCount(0)
    let index = 0
    const id = window.setInterval(() => {
      index += 1
      setCount(index)
      if (index >= FULL_NAME.length) window.clearInterval(id)
    }, TYPE_DELAY)

    return () => window.clearInterval(id)
  }, [reduce])

  const typed = reduce ? FULL_NAME : FULL_NAME.slice(0, count)

  return (
    <h1 className="mt-3">
      <span className="sr-only">{FULL_NAME}</span>
      <span
        aria-hidden="true"
        className="flex max-w-full flex-wrap items-baseline gap-x-3 gap-y-1 rounded-xl border border-border bg-surface/80 px-4 py-3 font-mono text-xl font-semibold leading-tight text-text shadow-lg sm:text-2xl lg:text-3xl"
      >
        <span className="text-accent">$</span>
        <span className="min-w-0 break-words">
          {typed.slice(0, ACCENT_INDEX)}
          <span className="text-accent">{typed.slice(ACCENT_INDEX)}</span>
          <span className="ml-0.5 inline-block h-[1.1em] w-[0.55ch] translate-y-[0.12em] animate-pulse bg-accent motion-reduce:animate-none" />
        </span>
      </span>
    </h1>
  )
}
