import { HttpError } from '../lib/httpError.js'

// Minimal fixed-window limiter, in-memory — no extra dependency for a
// single-process demo/small-deployment API. For multi-instance production,
// swap this for a shared store (Redis) keyed the same way.
export function rateLimit({ windowMs, max }) {
  const hits = new Map() // key -> { count, resetAt }

  return (req, res, next) => {
    const key = req.ip
    const now = Date.now()
    const entry = hits.get(key)

    if (!entry || now > entry.resetAt) {
      hits.set(key, { count: 1, resetAt: now + windowMs })
      return next()
    }
    if (entry.count >= max) {
      const retryAfterSec = Math.ceil((entry.resetAt - now) / 1000)
      res.set('Retry-After', String(retryAfterSec))
      return next(new HttpError(429, `Too many attempts. Try again in ${retryAfterSec}s.`))
    }
    entry.count += 1
    next()
  }
}
