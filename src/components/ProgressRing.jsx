import React from 'react'
import { useReveal } from '../hooks/useReveal'

/** <ProgressRing value={82} label="Accessibility score" /> */
export default function ProgressRing({ value, label, size = 120 }) {
  const [ref, inView] = useReveal(0.4)
  const r = 48
  const circumference = 2 * Math.PI * r

  return (
    <div ref={ref} className="text-center">
      <div className="relative mx-auto" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 110 110" className="-rotate-90">
          <defs>
            <linearGradient id="amorph-ring-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e63946" />
              <stop offset="100%" stopColor="#a81f2c" />
            </linearGradient>
          </defs>
          <circle cx="55" cy="55" r={r} fill="none" stroke="#ece5e5" strokeWidth="9" />
          <circle
            cx="55"
            cy="55"
            r={r}
            fill="none"
            stroke="url(#amorph-ring-grad)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={inView ? circumference * (1 - value / 100) : circumference}
            style={{ transition: 'stroke-dashoffset 1.6s cubic-bezier(.19,1,.22,1)' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-display text-[1.3rem] font-extrabold">
          {value}%
        </div>
      </div>
      {label && <p className="mt-2.5 text-[0.78rem] text-ontext-mute">{label}</p>}
    </div>
  )
}
