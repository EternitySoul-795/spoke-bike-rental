import { Router } from 'express'
import { z } from 'zod'
import { db } from '../db/index.js'
import { asyncHandler } from '../lib/asyncHandler.js'
import { validateBody } from '../lib/validate.js'
import { rateLimit } from '../middleware/rateLimit.js'

export const inquiriesRouter = Router()

const limiter = rateLimit({ windowMs: 60 * 60 * 1000, max: 10 })

const schema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(120),
  email: z.string().trim().toLowerCase().email('Enter a valid email'),
  message: z.string().trim().min(10, 'Tell us a little more (10+ characters)').max(4000),
})

inquiriesRouter.post(
  '/',
  limiter,
  validateBody(schema),
  asyncHandler(async (req, res) => {
    const { name, email, message } = req.body
    db.prepare('INSERT INTO inquiries (name, email, message) VALUES (?, ?, ?)').run(name, email, message)
    // A real deployment would also email the partnerships inbox here.
    res.status(201).json({ ok: true })
  }),
)
