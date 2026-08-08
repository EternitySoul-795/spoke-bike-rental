import express from 'express'
import cors from 'cors'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { stationsRouter } from './routes/stations.js'
import { bikesRouter } from './routes/bikes.js'
import { plansRouter } from './routes/plans.js'
import { authRouter } from './routes/auth.js'
import { reservationsRouter } from './routes/reservations.js'
import { networkRouter } from './routes/network.js'
import { inquiriesRouter } from './routes/inquiries.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export function createApp() {
  const app = express()

  app.disable('x-powered-by')
  app.use(
    cors({
      origin: (process.env.CORS_ORIGIN || 'http://localhost:5173').split(','),
    }),
  )
  app.use(express.json({ limit: '100kb' }))

  app.get('/api/health', (req, res) => res.json({ ok: true }))
  app.use('/api/stations', stationsRouter)
  app.use('/api/bikes', bikesRouter)
  app.use('/api/plans', plansRouter)
  app.use('/api/auth', authRouter)
  app.use('/api/reservations', reservationsRouter)
  app.use('/api/network', networkRouter)
  app.use('/api/inquiries', inquiriesRouter)

  // Production: this same process serves the built frontend, so the whole
  // site is one deployable service (one port, one process to keep alive).
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.join(__dirname, '..', '..', 'dist')
    app.use(express.static(distDir))
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) return next()
      res.sendFile(path.join(distDir, 'index.html'))
    })
  }

  app.use('/api', notFoundHandler)
  app.use(errorHandler)

  return app
}
