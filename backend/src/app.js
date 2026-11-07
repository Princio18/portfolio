import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import contactRoutes from './routes/contact.routes.js'

const app = express()

const trustProxy = process.env.TRUST_PROXY
if (trustProxy === 'true') {
  app.set('trust proxy', 1)
} else if (trustProxy) {
  const hops = Number(trustProxy)
  if (Number.isInteger(hops) && hops > 0) app.set('trust proxy', hops)
}

app.disable('x-powered-by')
app.use(helmet())

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true)
        return
      }
      callback(null, false)
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
    maxAge: 86400,
  }),
)

app.use(express.json({ limit: '10kb' }))

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() })
})

app.use('/api/contact', contactRoutes)

app.use((_req, res) => {
  res.status(404).json({ message: 'Route introuvable.' })
})

// eslint-disable-next-line no-unused-vars
app.use((error, _req, res, _next) => {
  if (error.type === 'entity.too.large') {
    res.status(413).json({ message: 'Le message est trop volumineux (10 ko maximum).' })
    return
  }
  if (error instanceof SyntaxError && 'body' in error) {
    res.status(400).json({ message: 'Corps de requête JSON invalide.' })
    return
  }
  console.error(error)
  res.status(500).json({ message: 'Erreur interne du serveur.' })
})

export default app
