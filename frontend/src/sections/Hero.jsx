import { motion, useReducedMotion } from 'framer-motion'
import { useI18n } from '../hooks/useI18n.js'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import Button from '../components/Button.jsx'
import NameText from '../components/NameText.jsx'
import ScrollRevealText from '../components/ScrollRevealText.jsx'
import TypewriterName from '../components/TypewriterName.jsx'
import {
  ArrowDownIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
} from '../components/Icons.jsx'

export default function Hero() {
  const { t } = useI18n()
  const reduce = useReducedMotion()

  const reveal = (delay = 0, offset = 18) => ({
    initial: reduce ? false : { opacity: 0, y: offset },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduce ? 0 : 0.55,
      ease: [0.22, 1, 0.36, 1],
      delay: reduce ? 0 : delay,
    },
  })

  const stats = [
    {
      value: profile.yearsOfExperience,
      label: t('hero.stats.years', { count: profile.yearsOfExperience }),
    },
    { value: projects.length, label: t('hero.stats.projects') },
    { value: profile.technologyCount, label: t('hero.stats.technologies') },
  ]

  return (
    <section
      id="accueil"
      className="relative flex min-h-svh items-center overflow-hidden px-6 pb-16 pt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-accent/5 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.p
            {...reveal(0.05)}
            className="font-mono text-sm text-accent"
          >
            {t('hero.greeting')}
          </motion.p>

          <motion.div {...reveal(0.12, 24)}>
            <TypewriterName />
          </motion.div>

          <ScrollRevealText
            as="h2"
            text={t('hero.title')}
            startOpacity={0.45}
            offset={['start end', 'end start']}
            className="mt-4 max-w-2xl text-xl font-semibold text-text sm:text-2xl"
          />

          <ScrollRevealText
            as="p"
            text={t('hero.tagline')}
            startOpacity={0.4}
            offset={['start end', 'end start']}
            className="mt-6 max-w-xl text-base leading-relaxed text-text/80 sm:text-lg"
          />

          <motion.div
            {...reveal(0.36)}
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm"
          >
            {profile.availability && (
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-medium text-accent">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {t('hero.available')}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-muted">
              <MapPinIcon width={16} height={16} />
              {profile.location}
            </span>
          </motion.div>

          <motion.div
            {...reveal(0.44)}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button href="#projets">
              {t('hero.viewProjects')} <ArrowDownIcon width={16} height={16} />
            </Button>
            <Button href="#contact" variant="secondary">
              {t('hero.contactMe')}
            </Button>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <DownloadIcon width={16} height={16} />
              {t('hero.downloadCv')}
            </a>
          </motion.div>

          <motion.div
            {...reveal(0.52)}
            className="mt-8 flex items-center gap-3 text-muted"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('hero.github')}
              className="transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <GithubIcon width={22} height={22} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('hero.linkedin')}
              className="transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <LinkedinIcon width={22} height={22} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label={t('hero.email')}
              className="transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <MailIcon width={22} height={22} />
            </a>
          </motion.div>

          <motion.ul
            {...reveal(0.6)}
            className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6"
          >
            {stats.map((stat) => (
              <li key={stat.label}>
                <span className="block font-mono text-2xl font-semibold text-text">
                  {stat.value}
                </span>
                <span className="mt-1 block text-xs leading-snug text-muted">{stat.label}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.aside
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="hidden select-none lg:block"
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-surface/80 shadow-2xl backdrop-blur">
            <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-muted/40" />
              <span className="ml-3 font-mono text-[11px] text-muted">~/portfolio</span>
            </div>
            <div className="space-y-4 p-5 font-mono text-[13px] leading-relaxed">
              <div>
                <p className="text-muted">
                  <span className="text-accent">$</span> whoami
                </p>
                <NameText className="text-text" />
              </div>
              <div>
                <p className="text-muted">
                  <span className="text-accent">$</span> cat role.txt
                </p>
                <p className="text-text">{t('hero.title')}</p>
              </div>
              <div>
                <p className="text-muted">
                  <span className="text-accent">$</span> echo $STATUS
                </p>
                <p className="flex items-center gap-2 text-text">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  {profile.availability ? t('hero.available') : t('hero.unavailable')}
                </p>
                <p className="mt-1 text-text">
                  <span className="text-accent">→</span> {profile.location}
                </p>
              </div>
              <p className="text-muted">
                <span className="text-accent">$</span>{' '}
                <span className="animate-pulse motion-reduce:animate-none">▌</span>
              </p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  )
}
