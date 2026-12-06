import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useI18n } from '../hooks/useI18n.js'
import { projects } from '../data/projects.js'
import SectionTitle from '../components/SectionTitle.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import CaseStudyDialog from '../components/CaseStudyDialog.jsx'

export default function Projects() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState('all')
  const [activeProject, setActiveProject] = useState(null)

  const categories = useMemo(
    () => ['all', ...new Set(projects.map((project) => project.category))],
    [],
  )
  const visibleProjects =
    filter === 'all' ? projects : projects.filter((project) => project.category === filter)

  return (
    <section id="projets" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          index="03"
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        <div
          role="group"
          aria-label={t('projects.filters.label')}
          className="mb-8 flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const active = filter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active
                    ? 'border-accent bg-accent text-on-accent'
                    : 'border-border text-muted hover:border-accent hover:text-accent'
                }`}
              >
                {category === 'all'
                  ? t('projects.filters.all')
                  : t(`projects.categories.${category}`)}
              </button>
            )
          })}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: reduce ? 0 : 0.25, ease: 'easeOut' }}
              >
                <ProjectCard project={project} onOpenCaseStudy={setActiveProject} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {activeProject && (
        <CaseStudyDialog
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  )
}
