import nodemailer from 'nodemailer'

let cachedTransport
let cachedKind

function createTransport() {
  const mode = process.env.MAIL_TRANSPORT || 'smtp'

  if (mode === 'json') {
    if (process.env.NODE_ENV === 'production') {
      throw new Error("MAIL_TRANSPORT=json est interdit en production.")
    }
    return {
      transporter: nodemailer.createTransport({ jsonTransport: true }),
      kind: 'json',
    }
  }

  const required = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'CONTACT_TO', 'CONTACT_FROM']
  const missing = required.filter((key) => !process.env[key])

  if (missing.length > 0) {
    const error = new Error(`Configuration SMTP manquante : ${missing.join(', ')}`)
    error.code = 'MAIL_NOT_CONFIGURED'
    throw error
  }

  const port = Number(process.env.SMTP_PORT) || 587
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === 'true'
    : port === 465

  return {
    transporter: nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    }),
    kind: 'smtp',
  }
}

function getTransport() {
  if (!cachedTransport) {
    const { transporter, kind } = createTransport()
    cachedTransport = transporter
    cachedKind = kind
  }
  return { transporter: cachedTransport, kind: cachedKind }
}

// Retire les retours à la ligne pour éviter l'injection d'en-têtes e-mail.
const singleLine = (value) => value.replace(/[\r\n]+/g, ' ').trim()

const escapeHtml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

export async function sendContactEmail({ name, email, subject, message }) {
  const { transporter, kind } = getTransport()
  const safeName = singleLine(name)
  const safeSubject = singleLine(subject)

  const info = await transporter.sendMail({
    from: process.env.CONTACT_FROM || 'Portfolio <no-reply@example.com>',
    to: process.env.CONTACT_TO || 'contact@example.com',
    replyTo: `${safeName} <${email}>`,
    subject: `[Portfolio] ${safeSubject}`,
    text: `De : ${safeName} <${email}>\n\n${message}`,
    html: `<p><strong>De :</strong> ${escapeHtml(safeName)} &lt;${escapeHtml(email)}&gt;</p><p style="white-space: pre-line">${escapeHtml(message)}</p>`,
  })

  if (kind === 'json') {
    console.log('[mail:json] E-mail simulé :', info.message)
  }
}
