import { useTranslation } from 'react-i18next'
import { experiences } from '../data/experience.js'
import Reveal from '../components/Reveal.jsx'
import SectionTitle from '../components/SectionTitle.jsx'

export default function Experience() {
  const { t } = useTranslation()

  return (
    <section id="parcours" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          index="04"
          title={t('experience.title')}
          subtitle={t('experience.subtitle')}
        />

        <ol className="relative ml-2 border-l border-border">
          {experiences.map((item, i) => {
            const key = `experience.items.${item.id}`

            return (
              <Reveal as="li" key={item.id} delay={i * 80} className="mb-10 ml-8">
                <span
                  aria-hidden="true"
                  className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg"
                />
                <p className="font-mono text-xs text-accent">
                  {t(`${key}.period`)} · {t(`experience.types.${item.type}`)}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{t(`${key}.role`)}</h3>
                <p className="text-sm text-muted">{t(`${key}.place`)}</p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                  {t(`${key}.description`)}
                </p>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
