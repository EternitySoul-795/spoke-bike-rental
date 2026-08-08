-- SPOKE database schema. SQLite via Node's built-in node:sqlite — no native
-- build step required. Re-runnable: every statement is IF NOT EXISTS.

CREATE TABLE IF NOT EXISTS stations (
  id   INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  area TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS bikes (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  slug        TEXT UNIQUE NOT NULL,
  name        TEXT NOT NULL,
  category    TEXT NOT NULL CHECK (category IN ('Pedal', 'Electric')),
  price_cents INTEGER NOT NULL,
  best_for    TEXT NOT NULL,
  gradient    TEXT NOT NULL,
  specs_json  TEXT NOT NULL -- JSON array of {icon, label}; icon is a client-side icon key
);

-- One row per physical bike. Aggregated, this is what makes the "live
-- network" dashboard real instead of decorative — availability, battery
-- averages, and the activity feed are all computed from these rows.
CREATE TABLE IF NOT EXISTS bike_units (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  bike_id     INTEGER NOT NULL REFERENCES bikes(id),
  station_id  INTEGER NOT NULL REFERENCES stations(id),
  code        TEXT UNIQUE NOT NULL, -- shown to riders, e.g. "E-Bike Pro #4821"
  status      TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'reserved', 'in_use', 'maintenance')),
  battery_pct INTEGER -- null for pedal bikes
);

CREATE TABLE IF NOT EXISTS plans (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  slug                TEXT UNIQUE NOT NULL,
  name                TEXT NOT NULL,
  description         TEXT NOT NULL,
  monthly_price_cents INTEGER, -- null => "no monthly fee" / pay-as-you-go
  yearly_price_cents  INTEGER,
  featured            INTEGER NOT NULL DEFAULT 0,
  badge               TEXT,
  features_json       TEXT NOT NULL,
  sort_order          INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS riders (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  name          TEXT NOT NULL,
  email         TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  plan_slug     TEXT NOT NULL DEFAULT 'casual',
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS reservations (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  rider_id     INTEGER REFERENCES riders(id), -- null: guest reservation
  bike_unit_id INTEGER NOT NULL REFERENCES bike_units(id),
  station_id   INTEGER NOT NULL REFERENCES stations(id),
  status       TEXT NOT NULL DEFAULT 'held' CHECK (status IN ('held', 'active', 'completed', 'cancelled')),
  price_cents  INTEGER NOT NULL,
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at   TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS activity_log (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  bike_unit_id INTEGER NOT NULL REFERENCES bike_units(id),
  station_id   INTEGER NOT NULL REFERENCES stations(id),
  event_type   TEXT NOT NULL CHECK (event_type IN ('unlocked', 'returned')),
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Pre-aggregated daily rollup for the "Rentals this week" chart — a real
-- dashboard reads this instead of scanning raw activity_log rows on every
-- request. One row per calendar date.
CREATE TABLE IF NOT EXISTS daily_rentals (
  date  TEXT PRIMARY KEY, -- 'YYYY-MM-DD'
  count INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS inquiries (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  message    TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
