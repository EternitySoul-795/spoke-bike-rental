import { Router } from 'express'
import { db } from '../db/index.js'
import { asyncHandler } from '../lib/asyncHandler.js'

export const bikesRouter = Router()

// Availability is computed live from bike_units, not stored on the bike
// itself — two riders hitting "Reserve" at once still see accurate counts.
bikesRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const bikes = db
      .prepare(
        `SELECT b.id, b.slug, b.name, b.category, b.price_cents, b.best_for, b.gradient, b.specs_json,
                COUNT(u.id) FILTER (WHERE u.status = 'available') AS available_count
         FROM bikes b
         LEFT JOIN bike_units u ON u.bike_id = b.id
         GROUP BY b.id
         ORDER BY b.id`,
      )
      .all()
      .map((b) => ({
        id: b.id,
        slug: b.slug,
        name: b.name,
        category: b.category,
        price: b.price_cents / 100,
        bestFor: b.best_for,
        gradient: b.gradient,
        specs: JSON.parse(b.specs_json),
        availableCount: b.available_count,
      }))
    res.json({ bikes })
  }),
)
