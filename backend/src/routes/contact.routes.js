import { Router } from 'express'
import { contactLimiter } from '../middlewares/rateLimit.js'
import { sendContact } from '../controllers/contact.controller.js'

const router = Router()

router.post('/', contactLimiter, sendContact)

export default router
