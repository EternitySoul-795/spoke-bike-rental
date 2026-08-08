import { Router } from 'express'
import { db } from '../db/index.js'
import { asyncHandler } from '../lib/asyncHandler.js'
import { timeAgo } from '../lib/timeAgo.js'

export const networkRouter = Router()

const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

networkRouter.get(
  '/stats',
  asyncHandler(async (req, res) => {
    const availableNow = db.prepare("SELECT COUNT(*) AS n FROM bike_units WHERE status = 'available'").get().n
    const activeRiders = db.prepare("SELECT COUNT(*) AS n FROM bike_units WHERE status = 'in_use'").get().n
    const avgBattery = db
      .prepare("SELECT AVG(battery_pct) AS avg FROM bike_units WHERE battery_pct IS NOT NULL AND status != 'maintenance'")
      .get().avg

    const weekRows = db
      .prepare(
        `SELECT date, count FROM daily_rentals WHERE date >= date('now', '-6 days') ORDER BY date`,
      )
      .all()
    const peakCount = Math.max(...weekRows.map((r) => r.count), 0)
    const rentalsThisWeek = weekRows.map((r) => ({
      label: DOW[(new Date(r.date + 'T00:00:00Z').getUTCDay() + 6) % 7],
      value: peakCount === 0 ? 0 : Math.round((r.count / peakCount) * 100),
      count: r.count,
      peak: r.count === peakCount,
    }))

    const recent = db
      .prepare(
        `SELECT a.event_type, a.created_at, u.code AS unit_code, s.name AS station_name, s.area AS station_area
         FROM activity_log a
         JOIN bike_units u ON u.id = a.bike_unit_id
         JOIN stations s ON s.id = a.station_id
         ORDER BY a.created_at DESC
         LIMIT 8`,
      )
      .all()
      .map((r) => ({
        title: `${r.unit_code.replace(/\s#\d+$/, '')} ${r.event_type}`,
        meta: `${r.station_name} · ${r.station_area} · ${timeAgo(r.created_at)}`,
        accent: r.event_type === 'unlocked',
      }))

    res.json({
      availableNow,
      activeRiders,
      avgBatteryPct: avgBattery == null ? null : Math.round(avgBattery),
      rentalsThisWeek,
      recentActivity: recent,
    })
  }),
)
