import { useTranslation } from 'react-i18next'
import { skills } from '../data/skills.js'
import Reveal from '../components/Reveal.jsx'
import SectionTitle from '../components/SectionTitle.jsx'

export default function Skills() {
  const { t } = useTranslation()

  return (
    <section id="competences" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          index="02"
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((group, groupIndex) => (
            <Reveal key={group.id} delay={groupIndex * 80}>
              <div className="h-full rounded-xl border border-border bg-surface p-6">
                <h3 className="font-semibold">{t(`skills.categories.${group.id}`)}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item, itemIndex) => (
                    <li
                      key={item}
                      className="skill-item rounded-md border border-border bg-bg px-3 py-1.5 font-mono text-sm text-muted transition-colors hover:border-accent hover:text-accent"
                      style={{ '--delay': `${itemIndex * 70}ms` }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
