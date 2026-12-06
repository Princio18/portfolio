import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'

// Accès unifié à la langue courante, avec bascule FR/EN.
export function useI18n() {
  const { t, i18n } = useTranslation()
  const language = i18n.resolvedLanguage === 'en' ? 'en' : 'fr'

  const setLanguage = useCallback(
    (next) => {
      if ((next === 'en' || next === 'fr') && next !== language) {
        i18n.changeLanguage(next)
      }
    },
    [i18n, language],
  )

  const toggleLanguage = useCallback(() => {
    i18n.changeLanguage(language === 'fr' ? 'en' : 'fr')
  }, [i18n, language])

  return { t, i18n, language, setLanguage, toggleLanguage }
}

export default useI18n
