// Idempotent seed: safe to run on every server start. Skips whatever
// already exists so restarting the server never duplicates data or wipes
// reservations/inquiries a real user has created.
import { db } from './index.js'
import { hashPassword } from '../lib/passwords.js'

const STATIONS = [
  { name: 'Station 03', area: 'Riverside' },
  { name: 'Station 11', area: 'Downtown Loop' },
  { name: 'Station 22', area: 'Harbor Point' },
  { name: 'Station 34', area: 'University' },
]

const BIKES = [
  {
    slug: 'city-cruiser', name: 'City Cruiser', category: 'Pedal', price_cents: 400,
    best_for: 'commutes under 5km',
    gradient: 'linear-gradient(150deg,#111111,#2a2021 60%,#e63946 150%)',
    specs: [{ icon: 'bike', label: '7-speed, step-through frame' }, { icon: 'user', label: "Fits riders 5'2\"–6'2\"" }],
  },
  {
    slug: 'e-bike-pro', name: 'E-Bike Pro', category: 'Electric', price_cents: 700,
    best_for: 'longer city rides',
    gradient: 'linear-gradient(150deg,#ffffff,#f5f1f1 45%,#e63946 150%)',
    specs: [{ icon: 'battery', label: '45km pedal-assist range' }, { icon: 'bolt', label: 'Top speed 25km/h assisted' }],
  },
  {
    slug: 'cargo-hauler', name: 'Cargo Hauler', category: 'Electric', price_cents: 900,
    best_for: 'grocery runs & deliveries',
    gradient: 'linear-gradient(150deg,#1f1718,#111111 55%,#a81f2c 150%)',
    specs: [{ icon: 'bike', label: '80kg payload capacity' }, { icon: 'user', label: 'Child seat compatible' }],
  },
  {
    slug: 'trail-mountain', name: 'Trail Mountain', category: 'Pedal', price_cents: 600,
    best_for: 'park trails & gravel paths',
    gradient: 'linear-gradient(150deg,#a81f2c,#111111 70%)',
    specs: [{ icon: 'bike', label: '21-speed, full suspension' }, { icon: 'shield', label: 'All-terrain tires' }],
  },
]

const PLANS = [
  {
    slug: 'casual', name: 'Casual', sort_order: 1,
    description: 'No membership — just tap to ride whenever you need a bike.',
    monthly_price_cents: null, yearly_price_cents: null, featured: 0, badge: null,
    features: ['Unlock any bike citywide', 'Pay only per minute ridden', 'Helmet + insurance included'],
  },
  {
    slug: 'commuter', name: 'Commuter', sort_order: 2,
    description: 'Best for daily riders — one flat rate, unlimited 45-minute rides.',
    monthly_price_cents: 4900, yearly_price_cents: 3900, featured: 1, badge: 'Most popular',
    features: ['45 minutes free per ride', 'Unlimited monthly rides', 'Priority bike availability', 'Free plan pauses'],
  },
  {
    slug: 'unlimited', name: 'Unlimited', sort_order: 3,
    description: 'For power users who live on two wheels.',
    monthly_price_cents: 9900, yearly_price_cents: 7900, featured: 0, badge: null,
    features: ['90 minutes free per ride', 'E-bike + cargo access included', 'Guest passes ×3/month', 'Dedicated support line'],
  },
]

const DEMO_RIDERS = [
  { name: 'Talia Brooks', email: 'rider@spoke.demo', password: 'SpokeDemo123!', plan_slug: 'commuter' },
]

function seedStations() {
  const count = db.prepare('SELECT COUNT(*) AS n FROM stations').get().n
  if (count > 0) return
  const insert = db.prepare('INSERT INTO stations (name, area) VALUES (?, ?)')
  for (const s of STATIONS) insert.run(s.name, s.area)
}

function seedBikesAndUnits() {
  const count = db.prepare('SELECT COUNT(*) AS n FROM bikes').get().n
  if (count > 0) return

  const insertBike = db.prepare(
    'INSERT INTO bikes (slug, name, category, price_cents, best_for, gradient, specs_json) VALUES (?, ?, ?, ?, ?, ?, ?)',
  )
  const insertUnit = db.prepare(
    'INSERT INTO bike_units (bike_id, station_id, code, status, battery_pct) VALUES (?, ?, ?, ?, ?)',
  )
  const stationIds = db.prepare('SELECT id FROM stations').all().map((r) => r.id)

  let unitTag = 4800
  for (const bike of BIKES) {
    const { lastInsertRowid: bikeId } = insertBike.run(
      bike.slug, bike.name, bike.category, bike.price_cents, bike.best_for, bike.gradient, JSON.stringify(bike.specs),
    )
    // Spread ~14 physical units per model across stations, mostly available,
    // a few mid-ride or charging — real numbers for the dashboard to aggregate.
    for (let i = 0; i < 14; i++) {
      const stationId = stationIds[i % stationIds.length]
      const roll = Math.random()
      const status = roll < 0.72 ? 'available' : roll < 0.9 ? 'in_use' : 'maintenance'
      const battery = bike.category === 'Electric' ? Math.round(55 + Math.random() * 44) : null
      unitTag += 1
      insertUnit.run(bikeId, stationId, `${bike.name} #${unitTag}`, status, battery)
    }
  }
}

function seedPlans() {
  const count = db.prepare('SELECT COUNT(*) AS n FROM plans').get().n
  if (count > 0) return
  const insert = db.prepare(
    'INSERT INTO plans (slug, name, description, monthly_price_cents, yearly_price_cents, featured, badge, features_json, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
  )
  for (const p of PLANS) {
    insert.run(p.slug, p.name, p.description, p.monthly_price_cents, p.yearly_price_cents, p.featured, p.badge, JSON.stringify(p.features), p.sort_order)
  }
}

function seedRiders() {
  const count = db.prepare('SELECT COUNT(*) AS n FROM riders').get().n
  if (count > 0) return
  const insert = db.prepare('INSERT INTO riders (name, email, password_hash, plan_slug) VALUES (?, ?, ?, ?)')
  for (const r of DEMO_RIDERS) insert.run(r.name, r.email, hashPassword(r.password), r.plan_slug)
}

function seedActivity() {
  const count = db.prepare('SELECT COUNT(*) AS n FROM activity_log').get().n
  if (count > 0) return
  const units = db.prepare('SELECT id, station_id FROM bike_units ORDER BY RANDOM() LIMIT 6').all()
  const insert = db.prepare(
    "INSERT INTO activity_log (bike_unit_id, station_id, event_type, created_at) VALUES (?, ?, ?, datetime('now', ?))",
  )
  const offsets = ['-12 seconds', '-1 minutes', '-4 minutes', '-9 minutes', '-16 minutes', '-22 minutes']
  units.forEach((u, i) => {
    insert.run(u.id, u.station_id, i % 2 === 0 ? 'unlocked' : 'returned', offsets[i])
  })
}

function seedDailyRentals() {
  const count = db.prepare('SELECT COUNT(*) AS n FROM daily_rentals').get().n
  if (count > 0) return
  const insert = db.prepare('INSERT INTO daily_rentals (date, count) VALUES (?, ?)')
  // A believable weekly curve — weekday commute bumps, a Saturday peak.
  const shape = [45, 55, 50, 65, 75, 95, 60] // Mon..Sun, relative
  const today = new Date()
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const dayIndex = (d.getDay() + 6) % 7 // Mon=0..Sun=6
    const jitter = Math.round((Math.random() - 0.5) * 8)
    const iso = d.toISOString().slice(0, 10)
    insert.run(iso, Math.max(5, shape[dayIndex] + jitter))
  }
}

export function seed() {
  seedStations()
  seedBikesAndUnits()
  seedPlans()
  seedRiders()
  seedActivity()
  seedDailyRentals()
}

// Allow `npm run seed` as a standalone command, in addition to running
// automatically on every server start (see index.js).
if (import.meta.url === `file://${process.argv[1]}`) {
  seed()
  console.log('Seed complete.')
}
