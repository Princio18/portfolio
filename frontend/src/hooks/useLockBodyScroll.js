import { useEffect } from 'react'

// Empêche le défilement du document quand une couche modale est ouverte.
export function useLockBodyScroll(active) {
  useEffect(() => {
    if (!active) return undefined

    const originalOverflow = document.body.style.overflow
    const originalPadding = document.body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    return () => {
      document.body.style.overflow = originalOverflow
      document.body.style.paddingRight = originalPadding
    }
  }, [active])
}

export default useLockBodyScroll
