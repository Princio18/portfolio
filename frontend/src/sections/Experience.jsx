import { useI18n } from '../hooks/useI18n.js'
import { experiences } from '../data/experience.js'
import Reveal from '../components/Reveal.jsx'
import SectionTitle from '../components/SectionTitle.jsx'

const typeStyles = {
  work: 'border-accent/30 bg-accent/10 text-accent',
  internship: 'border-border bg-bg text-muted',
  education: 'border-border bg-bg text-muted',
}

export default function Experience() {
  const { t } = useI18n()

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
            const highlights = t(`${key}.highlights`, { returnObjects: true })

            return (
              <Reveal
                as="li"
                key={item.id}
                delay={i * 80}
                className="relative mb-8 ml-8 last:mb-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[39px] top-6 h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg"
                />

                <div className="rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/50 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs text-accent">{t(`${key}.period`)}</p>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        typeStyles[item.type] ?? typeStyles.work
                      }`}
                    >
                      {t(`experience.types.${item.type}`)}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold">{t(`${key}.role`)}</h3>
                  <p className="text-sm text-muted">{t(`${key}.place`)}</p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                    {t(`${key}.description`)}
                  </p>

                  {Array.isArray(highlights) && highlights.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm text-muted">
                      {highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2">
                          <span className="mt-0.5 text-accent" aria-hidden="true">
                            ▹
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.stack?.length > 0 && (
                    <ul
                      aria-label={t('experience.stackLabel')}
                      className="mt-4 flex flex-wrap gap-2"
                    >
                      {item.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md bg-bg px-2 py-0.5 font-mono text-[11px] text-accent"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
