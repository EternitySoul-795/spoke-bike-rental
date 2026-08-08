import { HttpError } from './httpError.js'

// <router>.post('/x', validateBody(schema), asyncHandler(async (req, res) => {
//   req.body is now the parsed, typed, trimmed result. }))
export function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body)
    if (!result.success) {
      return next(new HttpError(422, 'Check the highlighted fields and try again.', result.error.flatten().fieldErrors))
    }
    req.body = result.data
    next()
  }
}
