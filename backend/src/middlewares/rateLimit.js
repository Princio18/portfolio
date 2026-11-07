import { rateLimit } from 'express-rate-limit'

// 5 messages maximum par adresse IP et par 15 minutes.
export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      message: 'Trop de messages envoyés. Réessayez dans quelques minutes.',
    })
  },
})
