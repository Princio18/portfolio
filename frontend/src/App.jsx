import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { useI18n } from './hooks/useI18n.js'
import Navbar from './components/Navbar.jsx'
import SkipLink from './components/SkipLink.jsx'
import ReadingProgress from './components/ReadingProgress.jsx'
import BackToTop from './components/BackToTop.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import Experience from './sections/Experience.jsx'
import Contact from './sections/Contact.jsx'
import { profile } from './data/profile.js'

const CommandPalette = lazy(() => import('./components/CommandPalette.jsx'))

export default function App() {
  const { t, i18n } = useI18n()
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    document.title = t('meta.title')
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t('meta.description'))
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', t('meta.title'))
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', t('meta.description'))
  }, [t, i18n.resolvedLanguage])

  useEffect(() => {
    const onKeyDown = (event) => {
      const isShortcut =
        event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey) && !event.altKey

      if (isShortcut) {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  const closePalette = useCallback(() => setPaletteOpen(false), [])

  return (
    <>
      <SkipLink />
      <ReadingProgress />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <main id="contenu" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted">
        {t('footer.rights', { year: new Date().getFullYear(), name: profile.name })}
      </footer>
      <BackToTop />
      <Suspense fallback={null}>
        {paletteOpen && <CommandPalette open={paletteOpen} onClose={closePalette} />}
      </Suspense>
    </>
  )
}
