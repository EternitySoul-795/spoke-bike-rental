import React from 'react'
import { useReveal } from '../hooks/useReveal'

/** <ProgressBar label="Kit export" value={72} /> — fills to `value`% once scrolled into view. */
export default function ProgressBar({ label, value }) {
  const [ref, inView] = useReveal(0.4)
  return (
    <div ref={ref}>
      <div className="mb-2 flex justify-between text-[0.78rem] font-bold">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="soft-in h-2.5 overflow-hidden rounded-full">
        <div
          className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-crimson to-crimson-deep transition-[width] duration-1000 ease-glass"
          style={{ width: inView ? `${value}%` : '0%' }}
        >
          <div className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        </div>
      </div>
    </div>
  )
}
