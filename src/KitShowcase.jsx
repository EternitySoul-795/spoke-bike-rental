import React, { useState } from 'react'
import { ToastProvider, useToast } from './hooks/useToast'
import {
  Navbar, Hero, StatsBand, SearchBar, Switch, Segmented, FeatureCard, PricingCard, PricingToggle,
  TestimonialCard, TeamCard, PortfolioGrid, BlogCard, FAQAccordion, Timeline, ProgressBar, ProgressRing,
  Stepper, LoginForm, ContactForm, Modal, CTASection, Footer, DashboardRail, MetricCard, ChartCard, ActivityFeed,
  Button,
} from './components'
import {
  LayersIcon, BoltIcon, ShieldIcon, GridIcon, TrendIcon, UserIcon, BellIcon,
  LinkedInIcon, DribbbleIcon, XSocialIcon, GithubIcon,
} from './icons'

/**
 * This page is a living demo of every component in the kit — not a template
 * you need to keep. Delete what you don't need and import components
 * directly from src/components in your own routes.
 */
function Kit() {
  // kept as the full component reference / style guide — see BikeRentalSite.jsx for the real build
  const { push } = useToast()
  const [billing, setBilling] = useState('monthly')
  const [view, setView] = useState('Grid')
  const [ambient, setAmbient] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <Navbar />

      <Hero />

      <StatsBand />

      {/* ---------- Buttons & controls ---------- */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Components · 01" title="Buttons & controls" lead="Magnetic pull on hover, ripple on click, animated gradient glow on the primary action." />
          <div className="flex flex-col gap-8">
            <div className="flex flex-wrap items-center gap-3.5">
              <Button variant="primary">Get started</Button>
              <Button variant="ghost-light" className="shine">Secondary action</Button>
              <Button variant="outline">Outline</Button>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <SearchBar />
              <Segmented options={['Grid', 'List', 'Table']} value={view} onChange={setView} />
              <Switch checked={ambient} onChange={setAmbient} label="Ambient lighting" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Feature cards ---------- */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Components · 02" title="Feature cards" lead="Frosted panels that lift on hover, revealing floating depth beneath." />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <FeatureCard icon={LayersIcon} title="Layered depth">Every surface sits on a real z-axis — glass over soft UI over ambient gradient, never flattened.</FeatureCard>
            <FeatureCard icon={BoltIcon} title="Fluid motion">Transitions run on an eased glass curve — nothing snaps, nothing overshoots.</FeatureCard>
            <FeatureCard icon={ShieldIcon} title="Accessible by default">Contrast-checked text pairs, visible focus rings, and reduced-motion support baked in.</FeatureCard>
          </div>
        </div>
      </section>

      {/* ---------- Pricing ---------- */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Components · 03" title="Pricing cards" lead="The featured tier flips to a matte-black surface — the one place ink outweighs glass." />
          <div className="mb-8"><PricingToggle value={billing} onChange={setBilling} /></div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <PricingCard name="Studio" desc="For solo designers shipping their first frosted interface." price={billing === 'yearly' ? 15 : 19}
              features={['21 components', 'Figma + code tokens', 'Single project license']} cta="Choose Studio" />
            <PricingCard name="Agency" featured badge="Most popular" desc="Full system access for teams shipping client work." price={billing === 'yearly' ? 39 : 49}
              features={['Everything in Studio', 'Unlimited projects', 'Priority support', 'Team seats ×5']} cta="Choose Agency" />
            <PricingCard name="Enterprise" desc="Custom tokens, brand fork, and a dedicated design lead." price="Custom"
              features={['Everything in Agency', 'White-labeled kit', 'SLA + onboarding']} cta="Talk to us" />
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Components · 04" title="Testimonials" lead="Quiet glass cards — the quote carries the weight, not the frame." />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <TestimonialCard initials="MK" name="Maren Kessler" role="Head of Design, Loom Studio"
              quote="We swapped four inconsistent card styles for one token sheet. Onboarding new designers now takes an afternoon." />
            <TestimonialCard initials="DP" name="Devon Pryce" role="Staff Engineer, Northfield" gradient="from-ink to-[#3a2c2d]"
              quote="The blur values actually respect performance — nothing chugs on a five-year-old laptop. Rare for a glass-heavy kit." />
            <TestimonialCard initials="RS" name="Rae Sorenson" role="Founder, Halcyon" gradient="from-crimson-deep to-ink"
              quote="Crimson as a single accent, used sparingly, reads more premium than the five-gradient hero we had before." />
          </div>
        </div>
      </section>

      {/* ---------- Team ---------- */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Components · 05" title="Team cards" lead="Initials over gradient — no imagery required to feel considered." />
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            <TeamCard initials="JN" name="Jules Novak" role="Design Director" social={[{ icon: LinkedInIcon, label: 'LinkedIn', href: '#' }, { icon: DribbbleIcon, label: 'Dribbble', href: '#' }]} />
            <TeamCard initials="AT" name="Amara Torres" role="Lead Engineer" gradient="from-ink to-[#3a2c2d]" social={[{ icon: GithubIcon, label: 'GitHub', href: '#' }, { icon: LinkedInIcon, label: 'LinkedIn', href: '#' }]} />
            <TeamCard initials="KO" name="Kian Osei" role="Motion Designer" gradient="from-crimson-deep to-ink" social={[{ icon: DribbbleIcon, label: 'Dribbble', href: '#' }, { icon: XSocialIcon, label: 'X', href: '#' }]} />
            <TeamCard initials="SF" name="Sena Fallon" role="Product Strategist" gradient="from-crimson to-ink" social={[{ icon: LinkedInIcon, label: 'LinkedIn', href: '#' }, { icon: XSocialIcon, label: 'X', href: '#' }]} />
          </div>
        </div>
      </section>

      {/* ---------- Portfolio ---------- */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Components · 06" title="Portfolio grid" lead="Asymmetric tiles with a mesh-gradient placeholder in place of photography." />
          <PortfolioGrid items={[
            { category: 'Fintech', title: 'Vaultline Dashboard', gradient: 'radial-gradient(circle at 30% 20%,#e63946,#111111 75%)' },
            { category: 'Wearables', title: 'Pulse OS', gradient: 'radial-gradient(circle at 70% 30%,#ffffff,#c9c1c2 40%,#111111 100%)' },
            { category: 'Travel', title: 'Waypoint App', gradient: 'radial-gradient(circle at 50% 60%,#a81f2c,#1f1718 80%)' },
            { category: 'Commerce', title: 'Kindred Storefront', gradient: 'linear-gradient(135deg,#111111,#e63946 120%)' },
          ]} />
        </div>
      </section>

      {/* ---------- Blog ---------- */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Components · 07" title="Blog cards" lead="Editorial covers built from gradient, not stock photography." />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <BlogCard tag="Design Systems" title="Why frosted glass reads as premium — and when it doesn't" excerpt="A breakdown of blur radius, opacity, and the threshold where glassmorphism turns to mush." author="Priya Shah" readTime="6 min read" cover="linear-gradient(150deg,#e63946,#a81f2c 65%,#111111)" />
            <BlogCard tag="Motion" title="The eight easing curves every glass UI needs" excerpt="Snappy for micro-interactions, glass-slow for anything that floats." author="Owen Marsh" readTime="4 min read" cover="linear-gradient(150deg,#2a2021,#111111 60%,#a81f2c 140%)" />
            <BlogCard tag="Accessibility" title="Contrast checking a crimson-on-white accent system" excerpt="How AMORPH keeps every text pairing above AA — even inside the glass." author="Priya Shah" readTime="5 min read" cover="linear-gradient(150deg,#ffffff,#f5f1f1 50%,#e63946 150%)" />
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead center eyebrow="Components · 08" title="Frequently asked" lead="Straight answers about licensing, performance, and how far the crimson goes." />
          <FAQAccordion items={[
            { q: 'Can I use AMORPH in a client project?', a: 'Yes — the Agency and Enterprise tiers both cover unlimited client work under a standard commercial license. Studio is scoped to one active project at a time.' },
            { q: 'Does all this blur hurt performance?', a: 'Backdrop blur is GPU-composited and capped at 40px, applied only to a handful of stacked surfaces per view — well within budget on integrated graphics from the last six years.' },
            { q: 'Can I retint away from crimson?', a: 'Every accent traces to three Tailwind color tokens — crimson, crimson-deep, crimson-bright. Edit tailwind.config.js and the whole kit retints.' },
            { q: 'Is it accessible out of the box?', a: 'Text pairings are checked against AA, focus states are always visible, and every animated flourish respects prefers-reduced-motion.' },
          ]} />
        </div>
      </section>

      {/* ---------- Timeline ---------- */}
      <section className="relative overflow-hidden bg-ink-2 py-16 sm:py-24">
        <div className="pointer-events-none absolute -top-36 left-1/4 h-[460px] w-[460px] rounded-full opacity-30 blur-[70px]" style={{ background: 'radial-gradient(circle at 30% 30%, #e63946 0%, rgba(230,57,70,0) 72%)' }} />
        <div className="relative mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead dark center eyebrow="Components · 09" title="Timeline" lead="How the kit itself came together — a real build sequence, not a decorative device." />
          <Timeline items={[
            { date: 'Phase 1', title: 'Token audit', body: 'Color, radius, and blur values pulled from the brief and tuned for contrast before a single component was drawn.' },
            { date: 'Phase 2', title: 'Core primitives', body: 'Glass, soft-UI, and frosted classes built once in globals.css, then reused across every component.' },
            { date: 'Phase 3', title: 'Interaction layer', body: 'Magnetic buttons, ripple clicks, mouse-follow glow, and scroll reveal added as small composable hooks.' },
            { date: 'Phase 4', title: 'Accessibility pass', body: 'Contrast re-checked stage by stage; every interactive element re-tested with keyboard only.' },
          ]} />
        </div>
      </section>

      {/* ---------- Dashboard ---------- */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Components · 10" title="Dashboard widgets" lead="A compact product surface — metric cards, a bar chart, and an activity feed." />
          <div className="flex flex-col gap-5 md:flex-row">
            <DashboardRail
              items={[
                { icon: GridIcon, label: 'Overview' },
                { icon: TrendIcon, label: 'Analytics' },
                { icon: LayersIcon, label: 'Projects' },
                { icon: UserIcon, label: 'Team' },
                { icon: BellIcon, label: 'Alerts' },
              ]}
              active={0}
            />
            <div className="flex flex-1 flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <MetricCard label="Active users" icon={UserIcon} value="8,214" delta="↑ 12.4% this week" spark={[30, 50, 40, 70, 55, 90]} />
                <MetricCard label="Revenue" icon={TrendIcon} value="$48.2K" delta="↑ 6.1% this week" spark={[60, 40, 65, 50, 80, 70]} />
                <MetricCard label="Uptime" icon={ShieldIcon} value="99.98%" delta="30-day rolling" deltaClass="text-crimson-deep" spark={[90, 88, 92, 95, 90, 96]} />
              </div>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.3fr_1fr]">
                <ChartCard title="Weekly sessions" tag="Last 7 days" bars={[
                  { label: 'Mon', value: 40 }, { label: 'Tue', value: 60 }, { label: 'Wed', value: 50 },
                  { label: 'Thu', value: 95, peak: true }, { label: 'Fri', value: 70 }, { label: 'Sat', value: 35 }, { label: 'Sun', value: 25 },
                ]} />
                <ActivityFeed items={[
                  { title: 'New workspace created', meta: 'Kindred Storefront · 2m ago', accent: true },
                  { title: 'Design review requested', meta: 'Vaultline Dashboard · 41m ago' },
                  { title: 'Token sheet exported', meta: 'AMORPH core · 2h ago', accent: true },
                  { title: 'Member invited', meta: 'Kian Osei · 5h ago' },
                ]} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Progress ---------- */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Components · 11" title="Progress indicators" lead="Linear, stepped, and circular — all sharing the same crimson gradient fill." />
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-3">
            <div className="glass flex flex-col gap-5 rounded-lg p-7">
              <ProgressBar label="Kit export" value={72} />
              <ProgressBar label="Token sync" value={45} />
            </div>
            <div className="glass rounded-lg p-7">
              <p className="mb-[18px] text-[0.8rem] font-bold text-ontext-soft">Checkout — step 2 of 3</p>
              <Stepper current={2} total={3} />
            </div>
            <div className="glass rounded-lg p-7 text-center">
              <ProgressRing value={82} label="Accessibility score" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Forms ---------- */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Components · 12" title="Login & contact forms" lead="Inset soft-UI fields with a crimson focus glow — no borders required." />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <LoginForm onSubmit={() => push('success', 'Signed in', 'Welcome back to AMORPH.')} />
            <ContactForm onSubmit={() => push('success', 'Message sent', "We'll reply within one business day.")} />
          </div>
        </div>
      </section>

      {/* ---------- Modal + toast demo ---------- */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <SectionHead eyebrow="Components · 13" title="Modals & notifications" lead="Fully wired — open the modal, or trigger a toast to see it stack and auto-dismiss." />
          <div className="flex flex-wrap items-center gap-8">
            <Button variant="primary" onClick={() => setModalOpen(true)}>Open modal</Button>
            <div className="flex flex-wrap gap-3">
              <Button variant="ghost-light" size="sm" magnetic={false} onClick={() => push('success', 'Kit exported', 'Tokens synced to your Figma library.')}>Trigger success</Button>
              <Button variant="ghost-light" size="sm" magnetic={false} onClick={() => push('info', 'New component added', 'Dashboard widgets are ready to use.')}>Trigger info</Button>
              <Button variant="ghost-light" size="sm" magnetic={false} onClick={() => push('alert', 'Contrast warning', 'Crimson text on mist falls below AA — swap to crimson-deep.')}>Trigger alert</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CTA banner ---------- */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
          <CTASection onPrimary={() => push('success', 'Access requested', "We'll be in touch shortly.")} />
        </div>
      </section>

      <Footer />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        icon={ShieldIcon}
        title="Enable ambient lighting?"
        confirmLabel="Enable"
        onConfirm={() => { setAmbient(true); push('info', 'Ambient lighting on', 'Mouse-follow glow and floating motion enabled.') }}
      >
        This turns on the mouse-follow glow and floating card motion across the kit. You can disable it any time from settings.
      </Modal>
    </>
  )
}

function SectionHead({ eyebrow, title, lead, center = false, dark = false }) {
  return (
    <div className={`mb-10 flex flex-wrap items-end gap-5 sm:mb-14 ${center ? 'flex-col items-center text-center' : 'justify-between'}`}>
      <div>
        <span className={`eyebrow ${dark ? '!text-crimson-bright' : ''}`}>{eyebrow}</span>
        <h2 className={`mt-2.5 text-[2rem] sm:text-[2.5rem] ${dark ? 'text-white' : ''} ${center ? 'mx-auto' : ''}`}>{title}</h2>
        {lead && <p className={`mt-3 max-w-[52ch] text-lg ${dark ? 'text-ontext-ink-soft' : 'text-ontext-soft'} ${center ? 'mx-auto' : ''}`}>{lead}</p>}
      </div>
    </div>
  )
}

export default function KitShowcase() {
  return (
    <ToastProvider>
      <div id="top">
        <Kit />
      </div>
    </ToastProvider>
  )
}
