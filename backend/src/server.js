import app from './app.js'

const port = Number(process.env.PORT) || 4000

if (!process.env.SMTP_HOST && process.env.MAIL_TRANSPORT !== 'json') {
  console.warn(
    '[mail] SMTP non configuré : POST /api/contact répondra 503. ' +
      'Utilisez MAIL_TRANSPORT=json pour tester en local.',
  )
}

const server = app.listen(port, () => {
  console.log(`API du portfolio démarrée sur le port ${port}`)
})

function shutdown(signal) {
  console.log(`\n${signal} reçu : arrêt du serveur…`)
  server.close(() => process.exit(0))
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
