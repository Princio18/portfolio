import { useI18n } from '../hooks/useI18n.js'

export default function SkipLink() {
  const { t } = useI18n()

  return (
    <a href="#contenu" className="skip-link">
      {t('a11y.skipToContent')}
    </a>
  )
}
