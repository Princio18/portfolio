import {
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSwagger,
  SiTailwindcss,
} from 'react-icons/si'
import { useI18n } from '../hooks/useI18n.js'
import { skills } from '../data/skills.js'
import Reveal from '../components/Reveal.jsx'
import SectionTitle from '../components/SectionTitle.jsx'

const techIcons = {
  React: SiReact,
  JavaScript: SiJavascript,
  HTML: SiHtml5,
  CSS: SiCss,
  'Tailwind CSS': SiTailwindcss,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  'API REST': SiSwagger,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  Git: SiGit,
  GitHub: SiGithub,
}

export default function Skills() {
  const { t } = useI18n()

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
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold">{t(`skills.categories.${group.id}`)}</h3>
                  <span className="font-mono text-xs text-muted">{group.items.length}</span>
                </div>

                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {group.items.map((item, itemIndex) => {
                    const Icon = techIcons[item]

                    return (
                      <li
                        key={item}
                        className="skill-item flex items-center gap-2.5 rounded-lg border border-border bg-bg px-3 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-accent motion-reduce:transition-none"
                        style={{ '--delay': `${itemIndex * 70}ms` }}
                      >
                        {Icon ? (
                          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <span className="font-mono text-xs text-accent" aria-hidden="true">
                            {'{ }'}
                          </span>
                        )}
                        <span className="truncate">{item}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
