import { useEffect, useRef } from 'react'
import { useI18n } from '../hooks/useI18n.js'
import { useFocusTrap } from '../hooks/useFocusTrap.js'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll.js'
import { CloseIcon, ExternalIcon, GithubIcon } from './Icons.jsx'

const isLink = (url) => typeof url === 'string' && url.length > 0 && url !== '#'
const isExternal = (url) => /^https?:\/\//i.test(url)
const sections = ['challenge', 'approach', 'result']

export default function CaseStudyDialog({ project, onClose }) {
  const { t } = useI18n()
  const dialogRef = useRef(null)

  useLockBodyScroll(true)
  useFocusTrap(dialogRef, true)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const title = t(`projects.items.${project.id}.title`)

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-border bg-surface p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              {t('projects.caseStudy')}
            </p>
            <h3 id="case-study-title" className="mt-2 text-2xl font-bold tracking-tight">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('projects.caseStudyClose')}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <CloseIcon width={18} height={18} />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {sections.map((section) => (
            <section key={section}>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                {t(`projects.caseStudyLabels.${section}`)}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t(`projects.items.${project.id}.caseStudy.${section}`)}
              </p>
            </section>
          ))}
        </div>

        <ul className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
          {project.tech.map((item) => (
            <li
              key={item}
              className="rounded-md bg-bg px-2.5 py-1 font-mono text-xs text-accent"
            >
              {item}
            </li>
          ))}
        </ul>

        {(isLink(project.demo) || isLink(project.github)) && (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {isLink(project.demo) && (
              <a
                href={project.demo}
                target={isExternal(project.demo) ? '_blank' : undefined}
                rel={isExternal(project.demo) ? 'noopener noreferrer' : undefined}
                aria-label={t('projects.viewLabel', { title })}
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-text transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {t('projects.view')} <ExternalIcon width={14} height={14} />
              </a>
            )}
            {isLink(project.github) && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('projects.sourceLabel', { title })}
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <GithubIcon width={14} height={14} /> {t('projects.source')}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
