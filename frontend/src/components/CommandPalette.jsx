import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { useI18n } from '../hooks/useI18n.js'
import { useTheme } from '../context/ThemeContext.jsx'
import { useFocusTrap } from '../hooks/useFocusTrap.js'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll.js'
import { useReducedMotionPref } from '../hooks/useMediaQuery.js'
import { profile } from '../data/profile.js'
import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  DownloadIcon,
  GithubIcon,
  LanguagesIcon,
  LinkedinIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from './Icons.jsx'

const sectionLinks = [
  { href: '#accueil', key: 'nav.home' },
  { href: '#a-propos', key: 'nav.about' },
  { href: '#competences', key: 'nav.skills' },
  { href: '#projets', key: 'nav.projects' },
  { href: '#parcours', key: 'nav.experience' },
  { href: '#contact', key: 'nav.contact' },
]

export default function CommandPalette({ open, onClose }) {
  const { t, language, toggleLanguage } = useI18n()
  const { isDark, toggleTheme } = useTheme()
  const reducedMotion = useReducedMotionPref()
  const dialogRef = useRef(null)
  const inputRef = useRef(null)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [feedback, setFeedback] = useState('')

  useLockBodyScroll(open)
  useFocusTrap(dialogRef, open)

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActiveIndex(0)
    setFeedback('')
  }, [open])

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email)
      } else {
        const field = document.createElement('textarea')
        field.value = profile.email
        field.setAttribute('readonly', '')
        field.style.position = 'absolute'
        field.style.left = '-9999px'
        document.body.appendChild(field)
        field.select()
        document.execCommand('copy')
        field.remove()
      }
      setFeedback(t('palette.copied'))
    } catch {
      setFeedback(t('palette.copyFailed'))
    }
  }

  const items = useMemo(() => {
    const sections = sectionLinks.map((link) => ({
      id: `section-${link.href.slice(1)}`,
      group: 'sections',
      label: t(link.key),
      icon: <span className="font-mono text-xs text-accent">#</span>,
      run: () => {
        onClose()
        window.location.hash = link.href
        requestAnimationFrame(() => {
          document.querySelector(link.href)?.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          })
        })
      },
    }))

    const actions = [
      {
        id: 'copy-email',
        group: 'actions',
        label: t('palette.copyEmail'),
        icon: <CopyIcon width={18} height={18} />,
        run: copyEmail,
      },
      {
        id: 'theme',
        group: 'actions',
        label: `${isDark ? t('theme.toLight') : t('theme.toDark')}`,
        icon: isDark ? <SunIcon width={18} height={18} /> : <MoonIcon width={18} height={18} />,
        run: () => {
          toggleTheme()
          onClose()
        },
      },
      {
        id: 'language',
        group: 'actions',
        label: language === 'fr' ? t('nav.switchToEnglish') : t('nav.switchToFrench'),
        icon: <LanguagesIcon width={18} height={18} />,
        run: () => {
          toggleLanguage()
          onClose()
        },
      },
      {
        id: 'cv',
        group: 'actions',
        label: t('palette.cv'),
        icon: <DownloadIcon width={18} height={18} />,
        run: () => {
          const link = document.createElement('a')
          link.href = profile.cv
          link.download = ''
          link.click()
          onClose()
        },
      },
      {
        id: 'github',
        group: 'actions',
        label: t('palette.github'),
        icon: <GithubIcon width={18} height={18} />,
        run: () => {
          window.open(profile.github, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'linkedin',
        group: 'actions',
        label: t('palette.linkedin'),
        icon: <LinkedinIcon width={18} height={18} />,
        run: () => {
          window.open(profile.linkedin, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
    ]

    return [...sections, ...actions]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, isDark, language, onClose, reducedMotion, toggleLanguage, toggleTheme])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return items
    return items.filter((item) => item.label.toLowerCase().includes(needle))
  }, [items, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const current = filtered[activeIndex]
    if (!current) return
    document.getElementById(`palette-item-${current.id}`)?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, filtered, open])

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const run = (item) => {
    if (!item) return
    item.run()
  }

  const onInputKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((current) =>
        filtered.length ? Math.min(filtered.length - 1, current + 1) : 0,
      )
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((current) => Math.max(0, current - 1))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      run(filtered[activeIndex])
    } else if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    }
  }

  const activeItem = filtered[activeIndex]

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/50 p-4 pt-[10vh] backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="palette-title"
        className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-surface shadow-2xl"
      >
        <h2 id="palette-title" className="sr-only">
          {t('palette.title')}
        </h2>

        <div className="flex items-center gap-3 border-b border-border px-4">
          <SearchIcon width={18} height={18} className="shrink-0 text-muted" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-results"
            aria-autocomplete="list"
            aria-activedescendant={activeItem ? `palette-item-${activeItem.id}` : undefined}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKeyDown}
            placeholder={t('palette.placeholder')}
            className="w-full bg-transparent py-4 text-sm text-text placeholder:text-muted/70 focus:outline-none"
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t('palette.close')}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <CloseIcon width={16} height={16} />
          </button>
        </div>

        <p role="status" aria-live="polite" className="sr-only">
          {feedback}
        </p>

        {filtered.length > 0 ? (
          <ul id="palette-results" role="listbox" className="max-h-80 overflow-y-auto p-2">
            {filtered.map((item, index) => (
              <Fragment key={item.id}>
                {(index === 0 || filtered[index - 1].group !== item.group) && (
                  <li
                    role="presentation"
                    className="px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    {t(`palette.${item.group}`)}
                  </li>
                )}
                <li
                  id={`palette-item-${item.id}`}
                  role="option"
                  aria-selected={index === activeIndex}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => run(item)}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    index === activeIndex ? 'bg-accent/15 text-accent' : 'text-text'
                  }`}
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center">
                    {item.icon}
                  </span>
                  <span className="flex-1">{item.label}</span>
                  {index === activeIndex && <CheckIcon width={16} height={16} aria-hidden="true" />}
                </li>
              </Fragment>
            ))}
          </ul>
        ) : (
          <p className="px-4 py-6 text-sm text-muted">{t('palette.empty')}</p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-2 text-xs text-muted">
          <span>{t('palette.hint')}</span>
          {feedback && (
            <span role="status" aria-live="polite" className="text-accent">
              {feedback}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
