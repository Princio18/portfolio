import { useTranslation } from 'react-i18next'
import { LanguagesIcon } from './Icons.jsx'

export default function LanguageToggle() {
  const { i18n, t } = useTranslation()
  const current = i18n.resolvedLanguage === 'en' ? 'en' : 'fr'
  const next = current === 'fr' ? 'en' : 'fr'
  const label = current === 'fr' ? t('nav.switchToEnglish') : t('nav.switchToFrench')

  return (
    <button
      type="button"
      onClick={() => i18n.changeLanguage(next)}
      aria-label={label}
      title={label}
      className="inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-lg text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:w-auto sm:px-2.5"
    >
      <LanguagesIcon width={18} height={18} />
      <span className="hidden font-mono text-xs sm:inline">{current.toUpperCase()}</span>
    </button>
  )
}
