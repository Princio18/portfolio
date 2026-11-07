import { useTranslation } from 'react-i18next'
import { ExternalIcon, GithubIcon } from './Icons.jsx'

const isLink = (url) => typeof url === 'string' && url.length > 0 && url !== '#'
const isExternal = (url) => /^https?:\/\//i.test(url)

export default function ProjectCard({ project }) {
  const { t } = useTranslation()
  const { id, tech, image, demo, github } = project
  const title = t(`projects.items.${id}.title`)
  const description = t(`projects.items.${id}.description`)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition duration-300 hover:-translate-y-1.5 hover:border-accent/60">
      <div className="aspect-video w-full overflow-hidden bg-bg">
        {image ? (
          <img
            src={image}
            alt={t('projects.screenshotAlt', { title })}
            loading="lazy"
            decoding="async"
            width={1280}
            height={720}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-mono text-sm text-muted">
            {'</>'} {title}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {description}
        </p>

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

        <div className="mt-5 flex items-center gap-4 text-sm font-semibold">
          {isLink(demo) && (
            <a
              href={demo}
              target={isExternal(demo) ? '_blank' : undefined}
              rel={isExternal(demo) ? 'noopener noreferrer' : undefined}
              aria-label={t('projects.viewLabel', { title })}
              className="inline-flex items-center gap-1.5 text-text transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {t('projects.view')} <ExternalIcon width={16} height={16} />
            </a>
          )}

          {isLink(github) && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('projects.sourceLabel', { title })}
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <GithubIcon width={16} height={16} /> {t('projects.source')}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
