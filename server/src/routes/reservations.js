import { Router } from 'express'
import { z } from 'zod'
import { db } from '../db/index.js'
import { asyncHandler } from '../lib/asyncHandler.js'
import { validateBody } from '../lib/validate.js'
import { optionalAuth, requireAuth } from '../middleware/requireAuth.js'
import { HttpError } from '../lib/httpError.js'

export const reservationsRouter = Router()

const HOLD_MINUTES = 10

const createSchema = z.object({
  bikeSlug: z.string().trim().min(1),
  stationId: z.number().int().positive().optional(),
})

// Reserving is a real transaction: pick one available physical unit for the
// requested bike model (optionally at a specific station), flip it to
// 'reserved' so nobody else gets the same bike, and log the hold. Two riders
// racing for the last unit can't both succeed — SQLite serializes writes on
// this connection, so the second request simply sees zero rows to update.
reservationsRouter.post(
  '/',
  optionalAuth,
  validateBody(createSchema),
  asyncHandler(async (req, res) => {
    const { bikeSlug, stationId } = req.body

    const bike = db.prepare('SELECT * FROM bikes WHERE slug = ?').get(bikeSlug)
    if (!bike) throw new HttpError(404, 'Unknown bike.')

    const unit = stationId
      ? db
          .prepare("SELECT * FROM bike_units WHERE bike_id = ? AND station_id = ? AND status = 'available' LIMIT 1")
          .get(bike.id, stationId)
      : db.prepare("SELECT * FROM bike_units WHERE bike_id = ? AND status = 'available' LIMIT 1").get(bike.id)

    if (!unit) {
      throw new HttpError(409, `No ${bike.name} is available right now${stationId ? ' at that station' : ''} — try another station.`)
    }

    const updated = db
      .prepare("UPDATE bike_units SET status = 'reserved' WHERE id = ? AND status = 'available'")
      .run(unit.id)
    if (updated.changes === 0) {
      // Lost a race with another request between SELECT and UPDATE.
      throw new HttpError(409, 'That bike was just taken — please try again.')
    }

    const riderId = req.rider?.sub ?? null
    const insertReservation = db.prepare(
      `INSERT INTO reservations (rider_id, bike_unit_id, station_id, status, price_cents, expires_at)
       VALUES (?, ?, ?, 'held', ?, datetime('now', ?))`,
    )
    const { lastInsertRowid } = insertReservation.run(riderId, unit.id, unit.station_id, bike.price_cents, `+${HOLD_MINUTES} minutes`)

    db.prepare("INSERT INTO activity_log (bike_unit_id, station_id, event_type) VALUES (?, ?, 'unlocked')").run(
      unit.id,
      unit.station_id,
      )

    const reservation = db.prepare('SELECT * FROM reservations WHERE id = ?').get(lastInsertRowid)
    const station = db.prepare('SELECT * FROM stations WHERE id = ?').get(unit.station_id)

    res.status(201).json({
      reservation: {
        id: reservation.id,
        status: reservation.status,
        price: reservation.price_cents / 100,
        createdAt: reservation.created_at,
        expiresAt: reservation.expires_at,
        holdMinutes: HOLD_MINUTES,
      },
      unit: { id: unit.id, code: unit.code },
      bike: { name: bike.name, slug: bike.slug },
      station: { id: station.id, name: station.name, area: station.area },
    })
  }),
)

reservationsRouter.get(
  '/mine',
  requireAuth,
  asyncHandler(async (req, res) => {
    const rows = db
      .prepare(
        `SELECT r.id, r.status, r.price_cents, r.created_at, r.expires_at,
                u.code AS unit_code, b.name AS bike_name, s.name AS station_name, s.area AS station_area
         FROM reservations r
         JOIN bike_units u ON u.id = r.bike_unit_id
         JOIN bikes b ON b.id = u.bike_id
         JOIN stations s ON s.id = r.station_id
         WHERE r.rider_id = ?
         ORDER BY r.created_at DESC
         LIMIT 25`,
      )
      .all(req.rider.sub)
      .map((r) => ({
        id: r.id,
        status: r.status,
        price: r.price_cents / 100,
        createdAt: r.created_at,
        expiresAt: r.expires_at,
        bikeName: r.bike_name,
        unitCode: r.unit_code,
        station: `${r.station_name} · ${r.station_area}`,
      }))
    res.json({ reservations: rows })
  }),
)
