import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { MoonIcon, SunIcon } from './Icons.jsx'

function getInitialTheme() {
  return document.documentElement.classList.contains('dark')
}

export default function ThemeToggle() {
  const { t } = useTranslation()
  const [dark, setDark] = useState(getInitialTheme)
  const label = dark ? t('theme.toLight') : t('theme.toDark')

  const toggleTheme = () => {
    const next = !dark
    setDark(next)

    const root = document.documentElement
    root.classList.toggle('dark', next)
    root.style.colorScheme = next ? 'dark' : 'light'

    try {
      localStorage.setItem('portfolio-theme', next ? 'dark' : 'light')
    } catch {
      // Le thème reste appliqué pour la session en cours.
    }

    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', next ? '#0b0f17' : '#f6f8fb')
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={dark}
      title={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {dark ? <SunIcon width={18} height={18} /> : <MoonIcon width={18} height={18} />}
    </button>
  )
}
