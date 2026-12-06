import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import fr from './locales/fr.js'
import en from './locales/en.js'

const STORAGE_KEY = 'portfolio-lang'
const supportedLanguages = ['fr', 'en']

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (supportedLanguages.includes(saved)) return saved
  } catch {
    // localStorage peut être indisponible (navigation privée, restrictions).
  }

  if (typeof navigator !== 'undefined' && navigator.language) {
    const detected = navigator.language.toLowerCase()
    const match = supportedLanguages.find((language) => detected.startsWith(language))
    if (match) return match
  }

  return 'fr'
}

function syncDocumentLanguage(language) {
  document.documentElement.lang = language
  try {
    localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // Le choix reste valable pour la session en cours.
  }
}

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: fr },
    en: { translation: en },
  },
  lng: getInitialLanguage(),
  fallbackLng: 'fr',
  supportedLngs: supportedLanguages,
  interpolation: { escapeValue: false },
  returnNull: false,
})

syncDocumentLanguage(i18n.resolvedLanguage)
i18n.on('languageChanged', (language) => {
  syncDocumentLanguage(supportedLanguages.includes(language) ? language : 'fr')
})

export default i18n
