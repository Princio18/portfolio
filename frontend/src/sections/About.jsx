import { useTranslation } from 'react-i18next'
import { profile } from '../data/profile.js'
import Reveal from '../components/Reveal.jsx'
import SectionTitle from '../components/SectionTitle.jsx'

export default function About() {
  const { t } = useTranslation()
  const paragraphs = t('about.paragraphs', { returnObjects: true })
  const specialities = t('about.specialitiesList', { returnObjects: true })

  return (
    <section id="a-propos" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle index="01" title={t('about.title')} />

        <div className="grid gap-12 md:grid-cols-5">
          <Reveal className="space-y-5 leading-relaxed text-muted md:col-span-3">
            {Array.isArray(paragraphs) &&
              paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </Reveal>

          <Reveal delay={150} className="md:col-span-2">
            <div className="rounded-xl border border-border bg-surface p-6">
              <p className="text-5xl font-bold text-accent">{profile.yearsOfExperience}</p>
              <p className="mt-1 text-sm text-muted">
                {t('about.years', { count: profile.yearsOfExperience })}
              </p>

              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider">
                {t('about.specialities')}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {Array.isArray(specialities) &&
                  specialities.map((speciality) => (
                    <li key={speciality} className="flex gap-2">
                      <span className="text-accent" aria-hidden="true">▹</span>
                      {speciality}
                    </li>
                  ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
