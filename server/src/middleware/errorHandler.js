import { HttpError } from '../lib/httpError.js'

// Centralized error shape: every failure — validation, auth, unexpected —
// reaches the client as { error: { message, details? } } with a real status
// code, never a bare 500 HTML stack trace.
export function errorHandler(err, req, res, _next) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: { message: err.message, details: err.details } })
  }
  console.error(err)
  res.status(500).json({ error: { message: 'Something went wrong on our end. Please try again.' } })
}

export function notFoundHandler(req, res) {
  res.status(404).json({ error: { message: `No route: ${req.method} ${req.path}` } })
}
