import { useI18n } from '../hooks/useI18n.js'
import { useTheme } from '../context/ThemeContext.jsx'
import { MoonIcon, SunIcon } from './Icons.jsx'

export default function ThemeToggle() {
  const { t } = useI18n()
  const { isDark, toggleTheme } = useTheme()
  const label = isDark ? t('theme.toLight') : t('theme.toDark')

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {isDark ? <SunIcon width={18} height={18} /> : <MoonIcon width={18} height={18} />}
    </button>
  )
}
