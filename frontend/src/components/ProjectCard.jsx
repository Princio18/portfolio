import { useI18n } from '../hooks/useI18n.js'
import { ArrowRightIcon, ExternalIcon, GithubIcon } from './Icons.jsx'

const isLink = (url) => typeof url === 'string' && url.length > 0 && url !== '#'
const isExternal = (url) => /^https?:\/\//i.test(url)

export default function ProjectCard({ project, onOpenCaseStudy }) {
  const { t } = useI18n()
  const { id, tech, image, demo, github, featured, caseStudy } = project
  const title = t(`projects.items.${id}.title`)
  const description = t(`projects.items.${id}.description`)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition duration-300 hover:-translate-y-1.5 hover:border-accent/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="project-media relative aspect-[3/2] w-full overflow-hidden bg-bg">
        {featured && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-on-accent shadow">
            {t('projects.featured')}
          </span>
        )}
        {image ? (
          <img
            src={image}
            alt={t('projects.screenshotAlt', { title })}
            loading="lazy"
            decoding="async"
            width={800}
            height={500}
            className="h-full w-full object-cover group-hover:scale-105 motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-mono text-sm text-muted">
            {'</>'} {title}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>

        {tech.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {tech.map((item) => (
              <li
                key={item}
                className="rounded-md bg-bg px-2.5 py-1 font-mono text-xs text-accent"
              >
                {item}
              </li>
            ))}
          </ul>
        )}

        {(isLink(demo) || isLink(github) || (caseStudy && onOpenCaseStudy)) && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {isLink(demo) && (
              <a
                href={demo}
                target={isExternal(demo) ? '_blank' : undefined}
                rel={isExternal(demo) ? 'noopener noreferrer' : undefined}
                aria-label={t('projects.viewLabel', { title })}
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-text transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {t('projects.view')} <ExternalIcon width={14} height={14} />
              </a>
            )}

            {isLink(github) && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('projects.sourceLabel', { title })}
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <GithubIcon width={14} height={14} /> {t('projects.source')}
              </a>
            )}

            {caseStudy && onOpenCaseStudy && (
              <button
                type="button"
                onClick={() => onOpenCaseStudy(project)}
                aria-label={t('projects.caseStudyLabel', { title })}
                className="inline-flex items-center gap-1.5 rounded-md bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent transition-colors hover:bg-accent/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {t('projects.caseStudy')} <ArrowRightIcon width={14} height={14} />
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
