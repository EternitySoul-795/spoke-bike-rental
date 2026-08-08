import React from 'react'

/**
 * A single step in a real, ordered process — the number is load-bearing
 * (step 2 only makes sense after step 1), not decorative. For unordered
 * content, use FeatureCard instead.
 * <StepCard index={1} icon={MapPinIcon} title="Find a bike" dark>...</StepCard>
 */
export default function StepCard({ index, icon: Icon, title, children, dark = false }) {
  return (
    <div className={`relative flex flex-col gap-3.5 rounded-lg p-7 ${dark ? 'glass-dark' : 'glass'}`}>
      <div className="flex items-center gap-3">
        <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-crimson to-crimson-deep text-white shadow-glow`}>
          <Icon className="h-5 w-5" />
        </span>
        <span className={`font-display text-2xl font-extrabold tabular-nums ${dark ? 'text-white/20' : 'text-black/10'}`}>
          {String(index).padStart(2, '0')}
        </span>
      </div>
      <h3 className={`text-[1.05rem] ${dark ? 'text-ontext-ink' : ''}`}>{title}</h3>
      <p className={`text-[0.88rem] leading-relaxed ${dark ? 'text-ontext-ink-soft' : 'text-ontext-soft'}`}>{children}</p>
    </div>
  )
}
