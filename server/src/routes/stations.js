import { Router } from 'express'
import { db } from '../db/index.js'
import { asyncHandler } from '../lib/asyncHandler.js'

export const stationsRouter = Router()

stationsRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const stations = db.prepare('SELECT id, name, area FROM stations ORDER BY name').all()
    res.json({ stations })
  }),
)
