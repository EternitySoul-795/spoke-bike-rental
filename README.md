# AMORPH — Aesthetic Morphism UI Kit (React + Tailwind)

A premium component library fusing **glassmorphism + soft UI (neumorphism) + frosted layers**, tuned to a single
crimson / white / matte-black palette. Every component is a real, working React component, not a mockup.

The repo ships two pages built from the same component set:

| Page | File | What it is |
|---|---|---|
| **SPOKE** — bike & e-bike rental | `src/BikeRentalSite.jsx` | The live app (`npm run dev` opens this). A full real-world site — fleet, pricing, live network dashboard, booking widget — proving the kit outside its own demo. |
| Kit showcase | `src/KitShowcase.jsx` | The full component reference / style guide — every component in isolation. Swap the import in `src/main.jsx` to view it. |

The bike-rental site is backed by a **real API** (`server/`) — Express + SQLite, not mocked data. See
[Backend](#backend) below.

## Quick start

```bash
npm install
cp server/.env.example server/.env   # then edit JWT_SECRET — see server/.env.example
npm run dev:all                        # frontend (5173) + API (4000) together
```

Or run them separately: `npm run dev` (frontend only) and `npm run dev:server` (API only) in two terminals.
Open **http://localhost:5173** — fleet, pricing, and the live-network dashboard are all real data from
the API; the banner at the top of the page tells you if the API isn't reachable.

Requires **Node 22.5+** (for the built-in `node:sqlite` module — see [Backend](#backend)). Frontend: Vite 5 +
React 18 + Tailwind 3. Backend: Express 4 + SQLite, no other services to provision.

To view the component reference instead of the bike-rental site, edit `src/main.jsx`:
```diff
- import BikeRentalSite from './BikeRentalSite.jsx'
+ import KitShowcase from './KitShowcase.jsx'
...
- <BikeRentalSite />
+ <KitShowcase />
```
(The kit showcase doesn't call the API — it's static component demos only.)

## What's inside

```
src/
  styles/globals.css      Design tokens' companion: @font-face (Manrope + Inter, inlined), and the
                           three morphism primitives (.glass, .glass-dark, .soft / .soft-in) that are
                           awkward to express as one-off Tailwind utility strings.
  icons/index.jsx          19 thin-outline icon components (1.6–1.75 stroke, round caps).
  hooks/
    useReveal.js            Scroll-triggered fade/blur-in (IntersectionObserver), skips under prefers-reduced-motion.
    useMagnetic.js           Cursor-follow pull for "magnetic" buttons.
    useCountUp.js            Animated number count-up, driven by useReveal.
    useToast.jsx              <ToastProvider> + useToast() — push('success' | 'info' | 'alert', title, body).
  components/               21 components — see table below.
  BikeRentalSite.jsx        The real site — fetches from the API, handles auth, reservations, forms.
  KitShowcase.jsx           Static component reference (no API calls).
  lib/api.js                 Fetch wrapper for the API — every network call in the frontend goes through this.
tailwind.config.js         The token system: colors, radius, blur, shadow, keyframes. Retinting the
                            kit means editing this file; components consume it, never hard-coded values.
server/
  src/
    index.js                 Entry point: loads server/.env, seeds the DB, starts listening.
    app.js                    Express app: middleware, route mounting, prod static-file serving.
    db/                       schema.sql, index.js (connection), seed.js (idempotent demo data).
    routes/                   One file per resource — stations, bikes, plans, auth, reservations, network, inquiries.
    lib/                      passwords.js (scrypt hashing), jwt.js, validate.js (zod), timeAgo.js.
    middleware/               requireAuth.js, rateLimit.js, errorHandler.js.
  data/                      spoke.db lives here at runtime (gitignored).
  .env.example                Copy to .env — see Backend section below.
```

## The token system

Every color, radius, blur, and shadow in the kit traces back to `tailwind.config.js`:

| Token | Value | Use |
|---|---|---|
| `crimson` / `crimson-mid` / `crimson-deep` / `crimson-bright` | `#e63946` `#c62839` `#a81f2c` `#ff5c68` | Primary accent. `-deep` for small text on light surfaces (better contrast); `-bright` for text on dark surfaces. |
| `ink` / `ink-2` / `ink-3` / `ink-4` | `#111111` → `#2a2021` | Matte-black surfaces, darkest → lightest. |
| `paper`, `mist`, `mist-2`, `mist-3` | `#ffffff` → `#e3dada` | Light surfaces — warm-tinted neutrals, not flat grey. |
| `borderRadius.sm/md/lg/xl` | 20 / 24 / 28 / 32px | Every rounded corner in the kit uses one of these four. |
| `backdropBlur.sm/md/lg` | 20 / 28 / 40px | Glass blur intensity — sm for chips, md for cards, lg for modals/hero. |
| `boxShadow.ambient/elevated/floating/glow/dark-elevated/neu-out/neu-in` | — | Elevation scale. `neu-out`/`neu-in` are the soft-UI (neumorphic) raised/pressed pair. |

To reskin the kit, edit the `crimson`, `ink`, and `mist` color groups in `tailwind.config.js` — every
component reads from there.

## Component reference

| Component | File | Notes |
|---|---|---|
| Button | `Button.jsx` | Variants: `primary`, `ghost-light`, `ghost-dark`, `outline`. Built-in ripple + magnetic pull. |
| Navbar | `Navbar.jsx` | Sticky glass pill, solidifies on scroll, mobile drawer. |
| Hero | `Hero.jsx` | Mouse-follow ambient glow, floating glass dashboard mock. |
| StatsBand | `StatsBand.jsx` | Dark strip, count-up numbers on scroll into view. |
| SearchBar | `SearchBar.jsx` | Soft-UI inset field with a keyboard-shortcut chip. |
| Switch / Segmented | `Switch.jsx` / `Segmented.jsx` | Soft-UI toggle and segmented control. |
| FeatureCard | `FeatureCard.jsx` | Frosted card, lifts on hover. |
| PricingCard / PricingToggle | `PricingCard.jsx` / `PricingToggle.jsx` | Featured tier flips to matte-black. Toggle drives the `price` prop you pass in. |
| TestimonialCard | `TestimonialCard.jsx` | Quote card with star rating and initials avatar. |
| TeamCard | `TeamCard.jsx` | Gradient-initials avatar, social row. |
| PortfolioGrid | `PortfolioGrid.jsx` | Asymmetric grid, gradient placeholders (no image assets needed). |
| BlogCard | `BlogCard.jsx` | Editorial card with gradient cover + tag. |
| FAQAccordion | `FAQAccordion.jsx` | Single-open accordion, animated `grid-template-rows`. |
| Timeline | `Timeline.jsx` | Alternating vertical timeline — pass a real sequence, not decoration. |
| ProgressBar / Stepper / ProgressRing | — | Linear, stepped, and circular progress, all crimson-gradient filled. |
| LoginForm / ContactForm | — | Soft-UI inset fields, crimson focus glow, plain `onSubmit(data)` callback. Title/subtitle/placeholders are props — see `BikeRentalSite.jsx` for a re-skinned example. |
| BikeCard | `BikeCard.jsx` | Added for SPOKE: a listing card — gradient placeholder, spec list, price, reserve action. Generalizes to any bookable item. |
| StepCard | `StepCard.jsx` | Added for SPOKE: one step in a genuinely ordered process (the index is load-bearing — use `FeatureCard` instead for unordered points). |
| BookingBar | `BookingBar.jsx` | Added for SPOKE: inline location + duration + submit widget, sized for a hero. |
| Modal | `Modal.jsx` | Focus-trapped, Escape + backdrop-click to close, restores focus on close. |
| Toast | `hooks/useToast.jsx` | `<ToastProvider>` once at the root, then `useToast().push(type, title, body)` anywhere. |
| CTASection | `CTASection.jsx` | Full-bleed matte-black closing banner. |
| Footer | `Footer.jsx` | Multi-column, social row, brand block. |
| Dashboard widgets | `dashboard/` | `DashboardRail`, `MetricCard`, `ChartCard`, `ActivityFeed`. |

Import everything from the barrel:

```jsx
import { Button, PricingCard, FAQAccordion } from './components'
import { ToastProvider, useToast } from './hooks/useToast'
```

## Backend

`server/` is a real Express + SQLite API — not a mock. Every number on the site (fleet availability,
pricing, the live-network dashboard, reservations, trip history) is read from an actual database, and
the two forms + reserve flow + login genuinely write to it.

**Run it:** `npm run dev:all` (frontend + API together) or `npm run dev:server` alone (API on :4000).
The database file is created and seeded automatically on first start — nothing to provision.

**Demo login:** `rider@spoke.demo` / `SpokeDemo123!` (seeded — see `server/src/db/seed.js`). The
"Rider sign-in" panel on the site shows these credentials directly so anyone reviewing the site can try
a real signed-in session (trip history, sign out) without needing to register first.

### Endpoints

| Method & path | Auth | Does |
|---|---|---|
| `GET /api/health` | — | Liveness check. |
| `GET /api/stations` | — | List pickup stations. |
| `GET /api/bikes` | — | List bike models with **live** available-unit counts. |
| `GET /api/plans` | — | List membership plans (monthly + yearly pricing). |
| `GET /api/network/stats` | — | Live dashboard: available bikes, avg. e-bike battery, active riders, 7-day rental chart, recent unlock/return feed. |
| `POST /api/auth/register` | — | `{ name, email, password }` → creates a rider, returns a token. |
| `POST /api/auth/login` | — | `{ email, password }` → returns `{ token, rider }`. Rate-limited (20 / 15 min / IP). |
| `GET /api/auth/me` | Bearer | Returns the signed-in rider. |
| `POST /api/reservations` | Bearer optional | `{ bikeSlug, stationId? }` → holds one physical unit for 10 minutes, logs an "unlocked" event. Works signed-out (guest) or signed-in. |
| `GET /api/reservations/mine` | Bearer | The signed-in rider's reservation history. |
| `POST /api/inquiries` | — | Contact/partnership form submissions. Rate-limited (10 / hour / IP). |

All errors return `{ error: { message, details? } }` with a real HTTP status — never a bare 500 or an
HTML stack trace. Validation failures (422) include per-field messages in `details`.

### How it's put together

- **Auth**: passwords hashed with `scrypt` (Node's built-in `crypto`, no bcrypt native dependency to
  compile). Sessions are signed JWTs (`jsonwebtoken`) sent as `Authorization: Bearer <token>` and kept
  in the browser's `localStorage` — stateless on purpose, so there's no session store to run, and no
  cookie means no CSRF surface to defend.
- **Validation**: every request body is checked with `zod` before touching the database; bad input
  never reaches a query.
- **Concurrency-safe reservations**: reserving a bike is a real check-then-update against a specific
  physical unit row, not a decrement of a counter — two riders racing for the last bike can't both win it.
- **Database**: SQLite via Node's built-in `node:sqlite` (stable enough for this workload; still flagged
  experimental upstream as of Node 22–24, mainly meaning its API can still change between Node
  versions — see below to swap it out if that matters for your deployment target). One file
  (`server/data/spoke.db`), no separate database server to run or pay for.

### Deploying

```bash
npm run build              # builds the frontend into dist/
NODE_ENV=production npm start   # one process serves the API *and* the built frontend on $PORT
```

In production the Express app serves `dist/` directly (see the `NODE_ENV` branch in `server/src/app.js`),
so it's one process and one port to deploy — a single Node service on Render/Railway/Fly/a VPS, or
behind whatever reverse proxy you already run. Set real values for `PORT`, `JWT_SECRET`, and
`CORS_ORIGIN` in the environment (don't ship `server/.env` — it's gitignored on purpose). If you need
the SQLite file to survive redeploys, point `DATABASE_PATH` at a persistent volume.

### Swapping the database

If `node:sqlite`'s experimental status is a problem for your target Node version or hosting platform,
`server/src/db/index.js` is the only file that touches it — swap the `DatabaseSync` import for
`better-sqlite3` (same synchronous, single-file model, near-identical API) and nothing else in
`server/` needs to change.

### What this is — and isn't — ready for

This is a genuine full-stack prototype: real auth, real persistence, real validation, race-safe
reservations. Before treating it as a production SaaS you'd charge real riders through, you'd still want:
payment processing (nothing here touches money), transactional email (inquiries/registrations aren't
emailed anywhere yet), refresh-token/session revocation, and — if you outgrow a single Node process —
a database that isn't a single file (Postgres) plus a shared store for the rate limiter. None of that
changes the shape of what's here; it extends it.

## Accessibility

- Text pairings are checked against WCAG AA (crimson-on-light text uses `crimson-deep`, not the base hue).
- Every interactive element has a visible `:focus-visible` ring.
- All motion (reveal, magnetic pull, count-up, ripple) is skipped under `prefers-reduced-motion: reduce`.
- Modal traps focus, closes on Escape, and restores focus to the trigger on close.

## Fonts

Manrope (display) and Inter (body) are variable fonts, inlined as base64 in `globals.css` — no CDN
request at runtime. To swap typefaces, replace the two `@font-face` blocks and the `fontFamily.display`
/ `fontFamily.body` entries in `tailwind.config.js`.
