import jwt from 'jsonwebtoken'

const SECRET = process.env.JWT_SECRET
if (!SECRET || SECRET.length < 16) {
  throw new Error(
    'JWT_SECRET is missing or too short. Set a random 32+ character value in server/.env — see server/.env.example.',
  )
}

export function signRiderToken(rider) {
  return jwt.sign({ sub: rider.id, email: rider.email, name: rider.name }, SECRET, { expiresIn: '7d' })
}

export function verifyToken(token) {
  return jwt.verify(token, SECRET)
}
