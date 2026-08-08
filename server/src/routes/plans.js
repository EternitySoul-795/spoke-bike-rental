import { Router } from 'express'
import { db } from '../db/index.js'
import { asyncHandler } from '../lib/asyncHandler.js'

export const plansRouter = Router()

plansRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const plans = db
      .prepare('SELECT * FROM plans ORDER BY sort_order')
      .all()
      .map((p) => ({
        slug: p.slug,
        name: p.name,
        description: p.description,
        monthlyPrice: p.monthly_price_cents == null ? null : p.monthly_price_cents / 100,
        yearlyPrice: p.yearly_price_cents == null ? null : p.yearly_price_cents / 100,
        featured: !!p.featured,
        badge: p.badge,
        features: JSON.parse(p.features_json),
      }))
    res.json({ plans })
  }),
)
