import { Router } from 'express'
import { z } from 'zod'
import { db } from '../db/index.js'
import { asyncHandler } from '../lib/asyncHandler.js'
import { validateBody } from '../lib/validate.js'
import { hashPassword, verifyPassword } from '../lib/passwords.js'
import { signRiderToken } from '../lib/jwt.js'
import { requireAuth } from '../middleware/requireAuth.js'
import { rateLimit } from '../middleware/rateLimit.js'
import { HttpError } from '../lib/httpError.js'

export const authRouter = Router()

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 })

function publicRider(row) {
  return { id: row.id, name: row.name, email: row.email, planSlug: row.plan_slug }
}

const registerSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(120),
  email: z.string().trim().toLowerCase().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(200),
})

authRouter.post(
  '/register',
  validateBody(registerSchema),
  asyncHandler(async (req, res) => {
    const { name, email, password } = req.body
    const existing = db.prepare('SELECT id FROM riders WHERE email = ?').get(email)
    if (existing) throw new HttpError(409, 'An account with that email already exists.')

    const passwordHash = hashPassword(password)
    const { lastInsertRowid } = db
      .prepare('INSERT INTO riders (name, email, password_hash) VALUES (?, ?, ?)')
      .run(name, email, passwordHash)
    const rider = db.prepare('SELECT * FROM riders WHERE id = ?').get(lastInsertRowid)

    res.status(201).json({ token: signRiderToken(rider), rider: publicRider(rider) })
  }),
)

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
})

authRouter.post(
  '/login',
  loginLimiter,
  validateBody(loginSchema),
  asyncHandler(async (req, res) => {
    const { email, password } = req.body
    const rider = db.prepare('SELECT * FROM riders WHERE email = ?').get(email)
    // Same error for "no such user" and "wrong password" — don't leak which one.
    if (!rider || !verifyPassword(password, rider.password_hash)) {
      throw new HttpError(401, 'Incorrect email or password.')
    }
    res.json({ token: signRiderToken(rider), rider: publicRider(rider) })
  }),
)

authRouter.get(
  '/me',
  requireAuth,
  asyncHandler(async (req, res) => {
    const rider = db.prepare('SELECT * FROM riders WHERE id = ?').get(req.rider.sub)
    if (!rider) throw new HttpError(404, 'Rider not found.')
    res.json({ rider: publicRider(rider) })
  }),
)
