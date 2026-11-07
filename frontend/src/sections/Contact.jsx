import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { profile } from '../data/profile.js'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from '../components/Icons.jsx'

const initialForm = { name: '', email: '', subject: '', message: '', website: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// URL de l'API : vide = même domaine (proxy en dev). Définir VITE_API_URL en production
// si le backend est déployé séparément.
const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

function validate(values) {
  const errors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'contact.errors.name'
  }
  if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'contact.errors.email'
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'contact.errors.subject'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'contact.errors.message'
  }

  return errors
}

export default function Contact() {
  const { t } = useTranslation()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle' })

  const update = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus({ state: 'invalid' })
      document.getElementById(Object.keys(nextErrors)[0])?.focus()
      return
    }

    setStatus({ state: 'loading' })

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        console.error('Contact API error:', data.message)
        throw new Error('CONTACT_SEND_FAILED')
      }

      setStatus({ state: 'success' })
      setForm(initialForm)
    } catch (error) {
      console.error(error)
      setStatus({ state: 'error' })
    }
  }

  const field =
    'w-full rounded-lg border bg-surface px-4 py-3 text-sm text-text placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30'

  const fieldClass = (name) =>
    `${field} ${errors[name] ? 'border-danger/70' : 'border-border'}`

  const errorClass = 'mt-1.5 text-xs text-danger'

  const statusMessage =
    status.state === 'invalid'
      ? t('contact.errors.fix')
      : status.state === 'success'
        ? t('contact.status.success')
        : status.state === 'error'
          ? t('contact.errors.failure', { email: profile.email })
          : ''

  const statusIsError = status.state === 'invalid' || status.state === 'error'

  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          index="05"
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className="grid gap-12 md:grid-cols-5">
          <Reveal className="space-y-6 md:col-span-2">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <MailIcon /> {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <LinkedinIcon /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <GithubIcon /> GitHub
            </a>
            <Button href={profile.cv} download variant="secondary" className="mt-4">
              <DownloadIcon width={16} height={16} /> {t('contact.downloadCv')}
            </Button>
          </Reveal>

          <Reveal delay={150} className="md:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              noValidate
              aria-busy={status.state === 'loading'}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm text-muted">
                    {t('contact.name')}
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    value={form.name}
                    onChange={update}
                    className={fieldClass('name')}
                    placeholder={t('contact.namePlaceholder')}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className={errorClass}>
                      {t(errors.name)}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm text-muted">
                    {t('contact.email')}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={150}
                    autoComplete="email"
                    value={form.email}
                    onChange={update}
                    className={fieldClass('email')}
                    placeholder={t('contact.emailPlaceholder')}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className={errorClass}>
                      {t(errors.email)}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-1.5 block text-sm text-muted">
                  {t('contact.subject')}
                </label>
                <input
                  id="subject"
                  name="subject"
                  required
                  minLength={3}
                  maxLength={150}
                  autoComplete="off"
                  value={form.subject}
                  onChange={update}
                  className={fieldClass('subject')}
                  placeholder={t('contact.subjectPlaceholder')}
                  aria-invalid={errors.subject ? 'true' : undefined}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && (
                  <p id="subject-error" className={errorClass}>
                    {t(errors.subject)}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm text-muted">
                  {t('contact.message')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  minLength={10}
                  maxLength={3000}
                  autoComplete="off"
                  value={form.message}
                  onChange={update}
                  className={fieldClass('message')}
                  placeholder={t('contact.messagePlaceholder')}
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className={errorClass}>
                    {t(errors.message)}
                  </p>
                )}
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">{t('contact.website')}</label>
                <input
                  id="website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={update}
                />
              </div>

              <Button type="submit" disabled={status.state === 'loading'}>
                {status.state === 'loading' ? t('contact.sending') : t('contact.send')}
              </Button>

              <p
                role="status"
                aria-live="polite"
                className={`text-sm ${statusIsError ? 'text-danger' : 'text-accent'}`}
              >
                {statusMessage}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
