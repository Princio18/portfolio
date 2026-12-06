import { useEffect, useState } from 'react'
import { useI18n } from '../hooks/useI18n.js'
import { profile } from '../data/profile.js'
import { CloseIcon, MenuIcon, SearchIcon } from './Icons.jsx'
import LanguageToggle from './LanguageToggle.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { href: '#accueil', key: 'nav.home' },
  { href: '#a-propos', key: 'nav.about' },
  { href: '#competences', key: 'nav.skills' },
  { href: '#projets', key: 'nav.projects' },
  { href: '#parcours', key: 'nav.experience' },
  { href: '#contact', key: 'nav.contact' },
]

const isMac =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/.test(navigator.platform || '')

export default function Navbar({ onOpenPalette }) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#accueil')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter((element) => element instanceof HTMLElement)

    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 768px)')
    const onBreakpointChange = (event) => {
      if (event.matches) setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpointChange)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpointChange)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'border-b border-border bg-bg/90 backdrop-blur'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-6"
        aria-label={t('nav.main')}
      >
        <a
          href="#accueil"
          onClick={() => setOpen(false)}
          aria-label={profile.name}
          className="min-w-0 truncate pr-2 font-mono text-sm font-medium text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-sm"
        >
          <span aria-hidden="true">dkp@work</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? 'true' : undefined}
                className={`text-sm transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                  active === link.href ? 'text-accent' : 'text-muted'
                }`}
              >
                {t(link.key)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label={t('palette.open')}
            aria-keyshortcuts="Control+K Meta+K"
            title={t('palette.open')}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-lg px-2 text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <SearchIcon width={18} height={18} />
            <kbd className="hidden rounded border border-border bg-bg px-1.5 py-0.5 font-mono text-[10px] text-muted lg:inline">
              {isMac ? '⌘ K' : 'Ctrl K'}
            </kbd>
          </button>
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center text-text transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="menu-mobile"
          className="border-t border-border px-6 pb-4 md:hidden"
        >
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active === link.href ? 'true' : undefined}
                className={`block py-3 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                  active === link.href ? 'text-accent' : 'text-muted'
                }`}
              >
                {t(link.key)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
