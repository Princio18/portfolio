import { useTranslation } from 'react-i18next'
import { projects } from '../data/projects.js'
import Reveal from '../components/Reveal.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Projects() {
  const { t } = useTranslation()

  return (
    <section id="projets" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          index="03"
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 100}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
