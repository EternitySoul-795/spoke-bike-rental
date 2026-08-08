import React from 'react'
import { useReveal } from '../hooks/useReveal'
import { useCountUp } from '../hooks/useCountUp'

const DEFAULT_STATS = [
  { value: 21, unit: '', label: 'Components documented' },
  { value: 3, unit: '×', label: 'Morphism styles fused' },
  { value: 40, unit: 'px', label: 'Maximum backdrop blur' },
  { value: 100, unit: '%', label: 'Responsive, edge to edge' },
]

function StatCell({ stat, inView, i }) {
  const count = useCountUp(stat.value, inView)
  return (
    <div className={`border-r border-white/[.13] bg-gradient-to-br from-white/[.09] to-white/[.02] px-6 py-9 backdrop-blur-md last:border-r-0 sm:px-8 sm:py-11`}>
      <div className="font-display text-[2.1rem] font-extrabold tabular-nums tracking-tight text-ontext-ink sm:text-[3rem]">
        {count}
        <span className="text-crimson-bright">{stat.unit}</span>
      </div>
      <div className="mt-1.5 text-sm font-medium text-ontext-ink-mute">{stat.label}</div>
    </div>
  )
}

/** Dark strip of animated count-up metrics. Drop anywhere as social proof. */
export default function StatsBand({ stats = DEFAULT_STATS }) {
  const [ref, inView] = useReveal(0.4)
  return (
    <section className="bg-ink-2 py-16">
      <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
        <div ref={ref} className="grid grid-cols-2 overflow-hidden rounded-xl shadow-dark-elevated sm:grid-cols-4">
          {stats.map((s, i) => (
            <StatCell key={s.label} stat={s} inView={inView} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
