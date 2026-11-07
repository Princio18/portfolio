import { useTranslation } from 'react-i18next'
import { profile } from '../data/profile.js'
import Button from '../components/Button.jsx'
import { ArrowDownIcon, GithubIcon, LinkedinIcon } from '../components/Icons.jsx'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section
      id="accueil"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-6xl">
        <p className="rise font-mono text-sm text-accent" style={{ '--delay': '100ms' }}>
          {t('hero.greeting')}
        </p>
        <h1
          className="rise mt-3 text-5xl font-bold tracking-tight sm:text-7xl"
          style={{ '--delay': '250ms' }}
        >
          {profile.name}
        </h1>
        <h2
          className="rise mt-3 text-2xl font-semibold text-muted sm:text-4xl"
          style={{ '--delay': '400ms' }}
        >
          {t('hero.title')}
        </h2>
        <p
          className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted"
          style={{ '--delay': '550ms' }}
        >
          {t('hero.tagline')}
        </p>

        <div
          className="rise mt-10 flex flex-wrap items-center gap-4"
          style={{ '--delay': '700ms' }}
        >
          <Button href="#projets">
            {t('hero.viewProjects')} <ArrowDownIcon width={16} height={16} />
          </Button>
          <Button href="#contact" variant="secondary">
            {t('hero.contactMe')}
          </Button>
        </div>

        <div
          className="rise mt-10 flex items-center gap-5 text-muted"
          style={{ '--delay': '850ms' }}
        >
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('hero.github')}
            className="transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <GithubIcon width={24} height={24} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('hero.linkedin')}
            className="transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <LinkedinIcon width={24} height={24} />
          </a>
        </div>
      </div>
    </section>
  )
}
