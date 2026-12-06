import { useEffect, useState } from 'react'
import { useI18n } from '../hooks/useI18n.js'
import { useReducedMotionPref } from '../hooks/useMediaQuery.js'
import { ArrowUpIcon } from './Icons.jsx'

export default function BackToTop() {
  const { t } = useI18n()
  const reducedMotion = useReducedMotionPref()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
    document.getElementById('contenu')?.focus({ preventScroll: true })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={t('nav.backToTop')}
      title={t('nav.backToTop')}
      className={`fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-text shadow-lg transition-all duration-300 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUpIcon width={18} height={18} />
    </button>
  )
}
