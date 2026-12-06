import { useI18n } from '../hooks/useI18n.js'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import Reveal from '../components/Reveal.jsx'
import ScrollRevealText from '../components/ScrollRevealText.jsx'
import SectionTitle from '../components/SectionTitle.jsx'

export default function About() {
  const { t } = useI18n()
  const paragraphs = t('about.paragraphs', { returnObjects: true })
  const specialities = t('about.specialitiesList', { returnObjects: true })

  const stats = [
    {
      value: profile.yearsOfExperience,
      label: t('about.years', { count: profile.yearsOfExperience }),
    },
    { value: projects.length, label: t('about.stats.projects') },
    { value: profile.technologyCount, label: t('about.stats.technologies') },
  ]

  return (
    <section id="a-propos" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle index="01" title={t('about.title')} />

        <div className="grid gap-12 lg:grid-cols-5">
          <div className="space-y-8 lg:col-span-3">
            <ScrollRevealText
              as="blockquote"
              text={`“${t('about.quote')}”`}
              startOpacity={0.15}
              className="border-l-2 border-accent pl-5 text-lg italic leading-relaxed text-text sm:text-xl"
            />

            <div className="space-y-5 text-base leading-relaxed text-text/80">
              {Array.isArray(paragraphs) &&
                paragraphs.map((paragraph) => (
                  <ScrollRevealText
                    as="p"
                    key={paragraph}
                    text={paragraph}
                    startOpacity={0.15}
                  />
                ))}
            </div>

            <Reveal delay={180}>
              <dl className="grid grid-cols-3 gap-4 border-t border-border pt-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse">
                    <dt className="mt-1 text-xs leading-snug text-muted">{stat.label}</dt>
                    <dd className="font-mono text-3xl font-semibold text-text">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="space-y-6 lg:col-span-2">
            <Reveal delay={150}>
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
                        <span className="text-accent" aria-hidden="true">
                          ▹
                        </span>
                        {speciality}
                      </li>
                    ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={250}>
              <div className="rounded-xl border border-border bg-surface p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider">
                  {t('about.nowTitle')}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {t(`about.now.${profile.now}`)}
                </p>

                <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider">
                  {t('about.interestsTitle')}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {profile.interests.map((interest) => (
                    <li
                      key={interest}
                      className="rounded-full border border-border bg-bg px-3 py-1 text-xs font-medium text-muted"
                    >
                      {t(`about.interests.${interest}`)}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
