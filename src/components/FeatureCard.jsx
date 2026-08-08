import React from 'react'

/** Frosted card that lifts on hover. Pass any icon component (e.g. from src/icons). */
export default function FeatureCard({ icon: Icon, title, children }) {
  return (
    <div className="glass flex flex-col gap-3.5 rounded-lg p-8 transition-all duration-500 ease-glass hover:-translate-y-2 hover:shadow-floating">
      <div className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-gradient-to-br from-crimson to-crimson-deep text-white shadow-glow">
        {Icon && <Icon className="h-6 w-6" />}
      </div>
      <h3 className="text-[1.12rem]">{title}</h3>
      <p className="text-[0.92rem] leading-relaxed text-ontext-soft">{children}</p>
    </div>
  )
}
