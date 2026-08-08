import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ToastProvider, useToast } from './hooks/useToast'
import { api, getToken, setToken, clearToken } from './lib/api'
import {
  Navbar, Button, StatsBand, FeatureCard, BikeCard, StepCard, BookingBar,
  PricingCard, PricingToggle, TestimonialCard, FAQAccordion, Modal,
  LoginForm, ContactForm, CTASection, Footer,
  DashboardRail, MetricCard, ChartCard, ActivityFeed,
} from './components'
import {
  BoltIcon, ShieldIcon, BatteryIcon, BikeIcon, MapPinIcon, ClockIcon, CheckIcon,
  UserIcon, GridIcon, BellIcon,
} from './icons'

const NAV_LINKS = [
  { label: 'Fleet', href: '#fleet' },
  { label: 'How it works', href: '#how' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Live network', href: '#network' },
  { label: 'FAQ', href: '#faq' },
]

const DURATIONS = ['1 hour', '3 hours', 'Full day', 'Weekend']

// Server sends an icon *key* per spec line (see server/src/db/seed.js), not
// a component — this is what turns that key into the real icon.
const SPEC_ICONS = { bike: BikeIcon, battery: BatteryIcon, bolt: BoltIcon, shield: ShieldIcon, user: UserIcon }

const STATS = [
  { value: 86400, unit: '+', label: 'Rides this year' },
  { value: 42, unit: '', label: 'Stations citywide' },
  { value: 940, unit: 't', label: 'CO₂ saved to date' },
  { value: 9, unit: 's', label: 'Average unlock time' },
]

const NETWORK_NAV = [
  { icon: GridIcon, label: 'Overview' },
  { icon: MapPinIcon, label: 'Stations' },
  { icon: BatteryIcon, label: 'Fleet health' },
  { icon: UserIcon, label: 'Riders' },
  { icon: BellIcon, label: 'Alerts' },
]

const NETWORK_POLL_MS = 20000

function money(amount) {
  return amount % 1 === 0 ? `$${amount}` : `$${amount.toFixed(2)}`
}

function Site() {
  const { push } = useToast()

  // ---- server data ----
  const [stations, setStations] = useState([])
  const [bikes, setBikes] = useState([])
  const [plans, setPlans] = useState([])
  const [network, setNetwork] = useState(null)
  const [apiError, setApiError] = useState(false)

  // ---- ui state ----
  const [billing, setBilling] = useState('monthly')
  const [reserveOpen, setReserveOpen] = useState(false)
  const [reserveBike, setReserveBike] = useState(null)
  const [reservingSlug, setReservingSlug] = useState(null)
  const [rider, setRider] = useState(null)
  const [authChecked, setAuthChecked] = useState(false)

  const heroRef = useRef(null)
  const glowRef = useRef(null)

  const onHeroMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = heroRef.current.getBoundingClientRect()
    const mx = ((e.clientX - r.left) / r.width) * 100
    const my = ((e.clientY - r.top) / r.height) * 100
    glowRef.current.style.background = `radial-gradient(circle at ${mx}% ${my}%, rgba(230,57,70,.28), transparent 55%)`
  }

  // ---- initial load ----
  useEffect(() => {
    Promise.all([api.getStations(), api.getBikes(), api.getPlans(), api.getNetworkStats()])
      .then(([s, b, p, n]) => {
        setStations(s)
        setBikes(b)
        setPlans(p)
        setNetwork(n)
      })
      .catch(() => setApiError(true))
  }, [])

  // restore session from a saved token
  useEffect(() => {
    if (!getToken()) return setAuthChecked(true)
    api
      .me()
      .then(setRider)
      .catch(() => clearToken())
      .finally(() => setAuthChecked(true))
  }, [])

  // poll the live network panel so "live" is true, not just a label
  useEffect(() => {
    const id = setInterval(() => {
      api.getNetworkStats().then(setNetwork).catch(() => {})
    }, NETWORK_POLL_MS)
    return () => clearInterval(id)
  }, [])

  const refreshBikes = useCallback(() => {
    api.getBikes().then(setBikes).catch(() => {})
  }, [])

  const openReserve = (bike) => {
    setReserveBike(bike)
    setReserveOpen(true)
  }

  const confirmReserve = async () => {
    if (!reserveBike) return
    setReservingSlug(reserveBike.slug)
    try {
      const { unit, station, reservation } = await api.reserve({ bikeSlug: reserveBike.slug })
      push('success', 'Bike reserved', `${unit.code} is held for you at ${station.name} · ${station.area} for ${reservation.holdMinutes} minutes.`)
      refreshBikes()
      api.getNetworkStats().then(setNetwork).catch(() => {})
    } catch (err) {
      push('alert', 'Could not reserve', err.message)
    } finally {
      setReservingSlug(null)
    }
  }

  const handleLogin = async (data) => {
    try {
      const { token, rider } = await api.login({ email: data.email, password: data.password })
      setToken(token)
      setRider(rider)
      push('success', 'Signed in', `Welcome back, ${rider.name.split(' ')[0]} — your trip history is loaded below.`)
    } catch (err) {
      push('alert', 'Sign-in failed', err.message)
    }
  }

  const handleSignOut = () => {
    clearToken()
    setRider(null)
    push('info', 'Signed out', 'Come back anytime — your reservations are saved.')
  }

  const handleContact = async (data) => {
    try {
      await api.sendInquiry({ name: data.name, email: data.email, message: data.message })
      push('success', 'Inquiry sent', 'Our partnerships team will follow up shortly.')
    } catch (err) {
      push('alert', 'Could not send', err.message)
    }
  }

  const stationOptions = stations.map((s) => `${s.name} · ${s.area}`)

  return (
    <>
      <Navbar brand="SPOKE" links={NAV_LINKS} />

      {apiError && (
        <div className="bg-crimson-deep px-5 py-3 text-center text-sm font-semibold text-white">
          Can't reach the SPOKE API right now, so fleet, pricing, and live-network data below won't load. Start it with{' '}
          <code className="rounded bg-black/20 px-1.5 py-0.5">npm run dev:server</code> and refresh.
        </div>
      )}

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-paper py-16 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <div className="animate-drift1 absolute -left-32 -top-40 h-[520px] w-[520px] rounded-full opacity-55 blur-[70px]" style={{ background: 'radial-gradient(circle at 30% 30%, #e63946 0%, rgba(230,57,70,0) 72%)' }} />
          <div className="animate-drift2 absolute -right-20 -bottom-44 h-[420px] w-[420px] rounded-full opacity-[.14] blur-[70px]" style={{ background: 'radial-gradient(circle at 60% 40%, rgba(17,17,17,.9) 0%, rgba(17,17,17,0) 72%)' }} />
        </div>

        <div className="relative z-[2] mx-auto grid max-w-[1264px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <span className="eyebrow">Bike & e-bike rental · 42 stations</span>
            <h1 className="mt-4 text-[2.5rem] leading-[1.05] sm:text-[3.4rem] lg:text-[4rem]">
              Every street, <em className="bg-gradient-to-r from-crimson to-crimson-deep bg-clip-text not-italic text-transparent">unlocked</em>.
            </h1>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-ontext-soft sm:text-xl">
              Grab a city bike, e-bike, or cargo hauler from any of our 42 stations. Scan, unlock, ride —
              helmet and insurance included on every reservation.
            </p>

            <div className="mt-8 max-w-[560px]">
              <BookingBar
                stations={stationOptions}
                durations={DURATIONS}
                onSearch={() => document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' })}
              />
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {['1,240 bikes live', '42 stations citywide', 'Unlock in 10 seconds'].map((t) => (
                <span key={t} className="glass inline-flex items-center gap-2 rounded-full py-2.5 pl-2.5 pr-4 text-[0.8rem] font-semibold text-ontext-soft">
                  <span className="h-2 w-2 rounded-full bg-crimson shadow-[0_0_0_4px_rgba(230,57,70,.38)]" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div ref={heroRef} onPointerMove={onHeroMove} className="relative isolate min-h-[380px] sm:min-h-[420px]">
            <div ref={glowRef} className="pointer-events-none absolute -inset-[20%] z-0 rounded-full transition-[background] duration-200" />

            <div className="glass-deep animate-[floaty_8.5s_ease-in-out_infinite] relative z-[2] rounded-xl p-5" style={{ transform: 'rotate(-1.2deg)' }}>
              <div className="mb-4 flex gap-[7px]">
                <span className="h-[11px] w-[11px] rounded-full bg-crimson" />
                <span className="h-[11px] w-[11px] rounded-full bg-black/15" />
                <span className="h-[11px] w-[11px] rounded-full bg-black/15" />
              </div>
              <div className="relative mb-4 h-[150px] overflow-hidden rounded-[18px]" style={{ background: 'linear-gradient(135deg,#111111 0%,#1f1718 55%,#a81f2c 130%)' }}>
                <svg viewBox="0 0 300 150" className="absolute inset-0 h-full w-full opacity-90">
                  <path d="M20 120 C 70 110, 90 60, 140 55 S 220 30, 270 25" fill="none" stroke="#ff5c68" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 7" />
                  <circle cx="270" cy="25" r="5" fill="#ff5c68" />
                  <circle cx="270" cy="25" r="9" fill="none" stroke="#ff5c68" strokeWidth="1.5" opacity="0.6" />
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-2 px-1 text-center">
                <div><div className="font-display text-[1.1rem] font-extrabold tabular-nums">4.2km</div><div className="text-[0.68rem] text-ontext-mute">Distance</div></div>
                <div><div className="font-display text-[1.1rem] font-extrabold tabular-nums">18min</div><div className="text-[0.68rem] text-ontext-mute">Duration</div></div>
                <div><div className="font-display text-[1.1rem] font-extrabold tabular-nums">74%</div><div className="text-[0.68rem] text-ontext-mute">Battery</div></div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-black/[.06] pt-4">
                <span className="text-[0.78rem] font-semibold text-ontext-mute">Live trip · E-Bike Pro #4821</span>
                <span className="font-display text-[1.15rem] font-extrabold tabular-nums">$3.80</span>
              </div>
            </div>

            <div className="glass animate-floaty absolute -right-4 -top-6 z-[3] flex min-w-[170px] items-center gap-2.5 rounded-md p-3.5">
              <BoltIcon className="h-5 w-5 flex-none text-crimson" />
              <div><div className="text-[0.72rem] font-semibold text-ontext-mute">Unlock speed</div><div className="font-display text-[1.05rem] font-extrabold">9 seconds</div></div>
            </div>
            <div className="glass animate-floaty-rev absolute -left-9 bottom-[6%] z-[3] flex min-w-[170px] items-center gap-2.5 rounded-md p-3.5">
              <ShieldIcon className="h-5 w-5 flex-none text-crimson" />
              <div><div className="text-[0.72rem] font-semibold text-ontext-mute">Every ride</div><div className="font-display text-[1.05rem] font-extrabold">Insured</div></div>
            </div>
          </div>
        </div>
      </section>

      <StatsBand stats={STATS} />

      {/* ---------- Why ride with us ---------- */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Why SPOKE" title="Built for the ride, not the paperwork" lead="No kiosks, no deposits held for days, no digging through a bag for a lock combo." />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <FeatureCard icon={BoltIcon} title="Instant GPS unlock">Scan the QR code on the handlebar and you're rolling in under ten seconds — no key, no kiosk line.</FeatureCard>
            <FeatureCard icon={ShieldIcon} title="Helmet & insurance included">Every reservation includes a sanitized helmet and ride insurance, no extra checkout step.</FeatureCard>
            <FeatureCard icon={BatteryIcon} title="Real-time battery & range">E-bikes show live range before you unlock, so you're never stranded three blocks from home.</FeatureCard>
          </div>
        </div>
      </section>

      {/* ---------- Fleet ---------- */}
      <section id="fleet" className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="The fleet" title="Four bikes, one app" lead="Every model unlocks with the same QR scan and includes a helmet, lock, and insurance." />
          {bikes.length === 0 && !apiError && <p className="text-ontext-soft">Loading the live fleet…</p>}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bikes.map((bike) => (
              <BikeCard
                key={bike.slug}
                name={bike.name}
                category={bike.category}
                gradient={bike.gradient}
                price={bike.price}
                bestFor={bike.bestFor}
                availableCount={bike.availableCount}
                reserving={reservingSlug === bike.slug}
                specs={bike.specs.map((s) => ({ icon: SPEC_ICONS[s.icon] ?? BikeIcon, label: s.label }))}
                onReserve={() => openReserve(bike)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section id="how" className="bg-mist py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="How it works" title="Four steps, start to finish" lead="The same flow whether you're grabbing a cruiser for ten minutes or a cargo bike for the afternoon." />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StepCard index={1} icon={MapPinIcon} title="Find a bike">Check live availability at any of our 42 stations, or spot a bike parked on the street.</StepCard>
            <StepCard index={2} icon={BikeIcon} title="Unlock instantly">Scan the QR code on the handlebar. Your ride starts the moment the lock clicks open.</StepCard>
            <StepCard index={3} icon={ClockIcon} title="Ride anywhere">GPS tracks your route in real time — pause for a coffee stop, your meter holds on a membership.</StepCard>
            <StepCard index={4} icon={CheckIcon} title="Park & go">Return to any station, or use free-floating parking in the app's drop zone. We handle the rest.</StepCard>
          </div>
        </div>
      </section>

      {/* ---------- Pricing ---------- */}
      <section id="pricing" className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Membership" title="Ride per trip, or ride all month" lead="Casual riders pay per minute. Regulars save with a flat monthly rate and priority availability." />
          <div className="mb-8"><PricingToggle value={billing} onChange={setBilling} /></div>
          {plans.length === 0 && !apiError && <p className="text-ontext-soft">Loading plans…</p>}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {plans.map((plan) => {
              const price = billing === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice
              return (
                <PricingCard
                  key={plan.slug}
                  name={plan.name}
                  featured={plan.featured}
                  badge={plan.badge}
                  desc={plan.description}
                  price={price == null ? '$0' : price}
                  features={plan.features}
                  cta={plan.slug === 'casual' ? 'Start riding' : `Choose ${plan.name}`}
                />
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------- Live network ---------- */}
      <section id="network" className="bg-mist py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Live network" title="What the fleet is doing right now" lead="Pulled straight from the reservations database — refreshes automatically every 20 seconds." />
          <div className="flex flex-col gap-5 md:flex-row">
            <DashboardRail items={NETWORK_NAV} active={0} />
            <div className="flex flex-1 flex-col gap-4">
              {!network && !apiError && <p className="text-ontext-soft">Loading live network stats…</p>}
              {network && (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <MetricCard label="Bikes available now" icon={BikeIcon} value={network.availableNow} delta="Live count" spark={[50, 60, 45, 70, 55, 80]} />
                    <MetricCard label="Avg. e-bike battery" icon={BatteryIcon} value={network.avgBatteryPct != null ? `${network.avgBatteryPct}%` : '—'} delta="Fleet-wide average" deltaClass="text-crimson-deep" spark={[70, 68, 74, 72, 76, 74]} />
                    <MetricCard label="Active riders" icon={UserIcon} value={network.activeRiders} delta="Currently on a bike" spark={[30, 50, 40, 70, 55, 90]} />
                  </div>
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.3fr_1fr]">
                    <ChartCard title="Rentals this week" tag="Last 7 days" bars={network.rentalsThisWeek} />
                    <ActivityFeed items={network.recentActivity} />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Riders" title="What commutes look like now" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <TestimonialCard initials="TB" name="Talia Brooks" role="Daily commuter, Commuter plan"
              quote="My commute went from a stressful bus transfer to an 18-minute ride along the river. I haven't driven downtown in three months." />
            <TestimonialCard initials="MW" name="Marcus Webb" role="Unlimited member" gradient="from-ink to-[#3a2c2d]"
              quote="The cargo bike replaced my second car for grocery runs. Genuinely didn't expect to love pedaling with 40lbs of groceries this much." />
            <TestimonialCard initials="PA" name="Priya Anand" role="Casual rider" gradient="from-crimson-deep to-ink"
              quote="Booked an e-bike for a work trip with zero planning — unlocked it outside my hotel in ten seconds." />
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="bg-mist py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead center eyebrow="Questions" title="Frequently asked" />
          <FAQAccordion items={[
            { q: 'Do I need to bring my own helmet?', a: 'No — every SPOKE bike ships with a sanitized helmet in the rear pannier. Ride insurance is included on every reservation, no add-on required.' },
            { q: 'What happens if the bike is damaged?', a: 'Minor wear is covered under your ride insurance. For major damage or loss, a deductible applies — capped at $75 for members, waived entirely on the Unlimited plan.' },
            { q: 'How far can I ride an e-bike before it needs charging?', a: 'Our E-Bike Pro fleet averages 45km of pedal-assist range per charge. The app shows live battery before you unlock, and swap stations are marked on the map.' },
            { q: 'Can I pause my membership?', a: 'Commuter and Unlimited memberships can be paused for up to 60 days a year from the app — no charge while paused.' },
            { q: 'Is there an age or ID requirement?', a: 'You must be 16 or older with a valid photo ID on file to unlock a bike. Riders under 18 need a guardian-linked account.' },
          ]} />
        </div>
      </section>

      {/* ---------- Member access ---------- */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Account" title="Sign in, or talk to the fleet team" lead="Riders get trip history and saved payment; hosts and partners reach a real person." />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {rider ? <RiderPanel rider={rider} onSignOut={handleSignOut} /> : (
              <div>
                <LoginForm
                  title="Rider sign-in"
                  subtitle="Access your trip history and saved payment methods."
                  emailPlaceholder="you@email.com"
                  submitLabel="Sign in"
                  onSubmit={handleLogin}
                />
                <p className="mt-3 text-[0.78rem] text-ontext-mute">
                  Demo account — <span className="font-semibold text-ontext-soft">rider@spoke.demo</span> / <span className="font-semibold text-ontext-soft">SpokeDemo123!</span>
                </p>
              </div>
            )}
            <ContactForm
              title="Partner with SPOKE"
              subtitle="Station hosting, corporate accounts, or fleet questions — we reply within one business day."
              namePlaceholder="Alex Rivera"
              emailPlaceholder="alex@company.com"
              messagePlaceholder="Tell us about your fleet or partnership idea…"
              submitLabel="Send inquiry"
              onSubmit={handleContact}
            />
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <CTASection
            eyebrow="Get riding"
            title="Your city looks better from a bike seat."
            lead="42 stations, four bike types, one app. First 30-minute ride is on us."
            primaryLabel="Get the SPOKE app"
            secondaryLabel="Find a station"
            onPrimary={() => push('success', "You're on the list", "We'll text you the download link.")}
          />
        </div>
      </section>

      <Footer
        brand="SPOKE"
        description="City bikes, e-bikes, and cargo haulers at 42 stations — unlock in seconds, ride insured, park anywhere."
        copyrightName="SPOKE Mobility, Inc"
        tagline="Available in 12 cities"
        columns={[
          { title: 'Ride', links: ['Fleet', 'Pricing', 'Stations', 'Download app'] },
          { title: 'Company', links: ['About', 'Careers', 'Press', 'Sustainability'] },
          { title: 'Support', links: ['Help center', 'Safety', 'Insurance', 'Contact'] },
          { title: 'Legal', links: ['Terms', 'Privacy', 'Accessibility'] },
        ]}
      />

      <Modal
        open={reserveOpen}
        onClose={() => setReserveOpen(false)}
        icon={BikeIcon}
        title={reserveBike ? `Reserve the ${reserveBike.name}?` : 'Reserve this bike?'}
        confirmLabel="Reserve now"
        onConfirm={confirmReserve}
      >
        {reserveBike
          ? `${money(reserveBike.price)}/hr · Helmet and insurance included · Held for 10 minutes once confirmed.`
          : 'Helmet and insurance included · Held for 10 minutes once confirmed.'}
      </Modal>
    </>
  )
}

function RiderPanel({ rider, onSignOut }) {
  const [reservations, setReservations] = useState(null)

  useEffect(() => {
    api.myReservations().then(setReservations).catch(() => setReservations([]))
  }, [])

  return (
    <div className="glass rounded-lg p-8">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-[1.15rem]">Welcome back, {rider.name.split(' ')[0]}</h3>
          <p className="mt-1 text-[0.85rem] text-ontext-soft">{rider.email} · {rider.planSlug} plan</p>
        </div>
        <Button variant="ghost-light" size="sm" magnetic={false} onClick={onSignOut}>Sign out</Button>
      </div>

      <p className="mb-3 mt-6 text-[0.8rem] font-bold text-ontext-mute">Trip history</p>
      {reservations === null && <p className="text-[0.85rem] text-ontext-soft">Loading…</p>}
      {reservations?.length === 0 && <p className="text-[0.85rem] text-ontext-soft">No reservations yet — reserve a bike from the fleet above.</p>}
      <ul className="flex flex-col gap-3">
        {reservations?.map((r) => (
          <li key={r.id} className="soft-in flex items-center justify-between rounded-2xl px-4 py-3">
            <div>
              <div className="text-[0.85rem] font-bold">{r.bikeName} <span className="font-normal text-ontext-mute">· {r.unitCode}</span></div>
              <div className="text-[0.76rem] text-ontext-mute">{r.station}</div>
            </div>
            <div className="text-right">
              <div className="font-display text-[0.95rem] font-extrabold tabular-nums">${r.price}</div>
              <div className="text-[0.7rem] uppercase tracking-wide text-ontext-mute">{r.status}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SectionHead({ eyebrow, title, lead, center = false }) {
  return (
    <div className={`mb-10 flex flex-wrap items-end gap-5 sm:mb-14 ${center ? 'flex-col items-center text-center' : 'justify-between'}`}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className={`mt-2.5 text-[2rem] sm:text-[2.5rem] ${center ? 'mx-auto' : ''}`}>{title}</h2>
        {lead && <p className={`mt-3 max-w-[52ch] text-lg text-ontext-soft ${center ? 'mx-auto' : ''}`}>{lead}</p>}
      </div>
    </div>
  )
}

export default function BikeRentalSite() {
  return (
    <ToastProvider>
      <div id="top">
        <Site />
      </div>
    </ToastProvider>
  )
}
