import { sendContactEmail } from '../services/email.service.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const LIMITS = { name: 100, email: 150, subject: 150, message: 3000 }
const MINIMUMS = { name: 2, email: 1, subject: 3, message: 10 }

const clean = (value) => (typeof value === 'string' ? value.trim() : '')

export async function sendContact(req, res, next) {
  const body = req.body || {}

  // Champ « piège » anti-spam : s'il est rempli, on répond comme pour un succès
  // sans rien envoyer, afin de ne pas informer le robot.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    res.status(200).json({ message: 'Message envoyé.' })
    return
  }

  const data = {
    name: clean(body.name),
    email: clean(body.email),
    subject: clean(body.subject),
    message: clean(body.message),
  }

  const errors = {}

  for (const [field, minimum] of Object.entries(MINIMUMS)) {
    if (data[field].length < minimum) {
      errors[field] = `Le champ « ${field} » est trop court.`
    }
  }

  for (const [field, maximum] of Object.entries(LIMITS)) {
    if (data[field].length > maximum) {
      errors[field] = `Le champ « ${field} » est trop long (${maximum} caractères maximum).`
    }
  }

  if (data.email && !EMAIL_RE.test(data.email)) {
    errors.email = "L'adresse e-mail est invalide."
  }

  if (Object.keys(errors).length > 0) {
    res.status(400).json({ message: 'Certains champs sont invalides.', errors })
    return
  }

  try {
    await sendContactEmail(data)
    res.status(200).json({ message: 'Message envoyé.' })
  } catch (error) {
    if (error.code === 'MAIL_NOT_CONFIGURED') {
      res.status(503).json({
        message:
          "Le service d'envoi d'e-mails n'est pas configuré. Réessayez plus tard.",
      })
      return
    }
    next(error)
  }
}
