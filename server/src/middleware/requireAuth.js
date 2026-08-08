import { verifyToken } from '../lib/jwt.js'
import { HttpError } from '../lib/httpError.js'

// Reads `Authorization: Bearer <token>`, not a cookie — keeps the API
// stateless and sidesteps CSRF concerns since no cookie is auto-sent
// cross-site. The frontend keeps the token in localStorage (see src/lib/api.js).
export function requireAuth(req, res, next) {
  const header = req.headers.authorization || ''
  const [scheme, token] = header.split(' ')
  if (scheme !== 'Bearer' || !token) {
    return next(new HttpError(401, 'Sign in required.'))
  }
  try {
    req.rider = verifyToken(token)
    next()
  } catch {
    next(new HttpError(401, 'Your session has expired. Please sign in again.'))
  }
}

// Same as requireAuth, but proceeds as a guest (req.rider stays undefined)
// instead of rejecting — used on routes like reservations that allow both.
export function optionalAuth(req, res, next) {
  const header = req.headers.authorization || ''
  const [scheme, token] = header.split(' ')
  if (scheme === 'Bearer' && token) {
    try {
      req.rider = verifyToken(token)
    } catch {
      // invalid/expired token on an optional route: proceed as guest
    }
  }
  next()
}
