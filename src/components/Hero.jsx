import React, { useRef } from 'react'
import Button from './Button'
import { ArrowRightIcon, BoltIcon, ShieldIcon } from '../icons'

/** Full hero: eyebrow, headline, CTAs, chip row, and a floating glass dashboard mock with mouse-follow glow. */
export default function Hero() {
  const visualRef = useRef(null)
  const glowRef = useRef(null)

  const onPointerMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = visualRef.current.getBoundingClientRect()
    const mx = ((e.clientX - r.left) / r.width) * 100
    const my = ((e.clientY - r.top) / r.height) * 100
    glowRef.current.style.background = `radial-gradient(circle at ${mx}% ${my}%, rgba(230,57,70,.28), transparent 55%)`
  }

  return (
    <section className="relative overflow-hidden bg-paper py-16 sm:py-24 lg:py-28">
      {/* ambient blobs */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="animate-drift1 absolute -left-32 -top-40 h-[520px] w-[520px] rounded-full opacity-55 blur-[70px]" style={{ background: 'radial-gradient(circle at 30% 30%, #e63946 0%, rgba(230,57,70,0) 72%)' }} />
        <div className="animate-drift2 absolute -right-20 -bottom-44 h-[420px] w-[420px] rounded-full opacity-[.14] blur-[70px]" style={{ background: 'radial-gradient(circle at 60% 40%, rgba(17,17,17,.9) 0%, rgba(17,17,17,0) 72%)' }} />
      </div>

      <div className="relative z-[2] mx-auto grid max-w-[1264px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <span className="eyebrow">Aesthetic Morphism · UI System</span>
          <h1 className="mt-4 text-[2.6rem] leading-[1.03] sm:text-[3.6rem] lg:text-[4.4rem]">
            Interfaces poured in{' '}
            <em className="bg-gradient-to-r from-crimson to-crimson-deep bg-clip-text not-italic text-transparent">glass</em>, light, and crimson.
          </h1>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-ontext-soft sm:text-xl">
            A premium component system fusing glassmorphism, soft UI, and frosted layers — tuned to a single crimson,
            white, and matte-black palette.
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <Button variant="primary" icon={<ArrowRightIcon className="h-[18px] w-[18px]" />}>Explore the kit</Button>
            <Button variant="ghost-light" className="shine">View components</Button>
          </div>
          <div className="mt-9 flex flex-wrap gap-2.5">
            {['21 components', '3 morphism layers', '20–40px blur range'].map((t) => (
              <span key={t} className="glass inline-flex items-center gap-2 rounded-full py-2.5 pl-2.5 pr-4 text-[0.8rem] font-semibold text-ontext-soft">
                <span className="h-2 w-2 rounded-full bg-crimson shadow-[0_0_0_4px_rgba(230,57,70,.38)]" />
                {t}
              </span>
            ))}
          </div>
        </div>

        <div ref={visualRef} onPointerMove={onPointerMove} className="relative isolate min-h-[380px] sm:min-h-[420px]">
          <div ref={glowRef} className="pointer-events-none absolute -inset-[20%] z-0 rounded-full transition-[background] duration-200" />

          <div className="glass-deep animate-[floaty_8.5s_ease-in-out_infinite] relative z-[2] rounded-xl p-5" style={{ transform: 'rotate(-1.2deg)' }}>
            <div className="mb-4 flex gap-[7px]">
              <span className="h-[11px] w-[11px] rounded-full bg-crimson" />
              <span className="h-[11px] w-[11px] rounded-full bg-black/15" />
              <span className="h-[11px] w-[11px] rounded-full bg-black/15" />
            </div>
            <div className="relative mb-4 h-[150px] overflow-hidden rounded-[18px]" style={{ background: 'linear-gradient(135deg,#111111 0%,#1f1718 55%,#a81f2c 130%)' }}>
              <div className="absolute -right-8 -top-10 h-[140px] w-[140px] rounded-full blur-[6px]" style={{ background: 'radial-gradient(circle, rgba(230,57,70,.65), transparent 70%)' }} />
            </div>
            <div className="flex h-[60px] items-end gap-2 px-1">
              {[38, 62, 44, 80, 56, 70, 34, 90].map((h, i) => (
                <span key={i} className="flex-1 rounded-t-md bg-gradient-to-b from-crimson to-crimson-deep opacity-85" style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-[0.78rem] font-semibold text-ontext-mute">Ambient revenue</span>
              <span className="font-display text-[1.3rem] font-extrabold tabular-nums">$482K</span>
            </div>
          </div>

          <div className="glass animate-floaty absolute -right-4 -top-6 z-[3] flex min-w-[170px] items-center gap-2.5 rounded-md p-3.5">
            <BoltIcon className="h-5 w-5 flex-none text-crimson" />
            <div>
              <div className="text-[0.72rem] font-semibold text-ontext-mute">Live sync</div>
              <div className="font-display text-[1.05rem] font-extrabold">Instant</div>
            </div>
          </div>
          <div className="glass animate-floaty-rev absolute -left-9 bottom-[6%] z-[3] flex min-w-[170px] items-center gap-2.5 rounded-md p-3.5">
            <ShieldIcon className="h-5 w-5 flex-none text-crimson" />
            <div>
              <div className="text-[0.72rem] font-semibold text-ontext-mute">Contrast</div>
              <div className="font-display text-[1.05rem] font-extrabold">AA rated</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
