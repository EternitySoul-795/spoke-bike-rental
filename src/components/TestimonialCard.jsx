import React from 'react'
import { StarIcon } from '../icons'

/** <TestimonialCard quote="..." name="Maren Kessler" role="Head of Design, Loom Studio" initials="MK" gradient="from-crimson to-crimson-deep" /> */
export default function TestimonialCard({ quote, name, role, initials, gradient = 'from-crimson to-crimson-deep', stars = 5 }) {
  return (
    <div className="glass flex flex-col gap-4 rounded-lg p-8">
      <div className="flex gap-0.5">
        {Array.from({ length: stars }).map((_, i) => (
          <StarIcon key={i} className="h-[15px] w-[15px] text-crimson" />
        ))}
      </div>
      <p className="text-[0.98rem] leading-relaxed text-[#141011]">"{quote}"</p>
      <div className="mt-auto flex items-center gap-3 pt-1.5">
        <div className={`flex h-[42px] w-[42px] flex-none items-center justify-center rounded-full bg-gradient-to-br ${gradient} font-display text-[0.85rem] font-extrabold text-white`}>
          {initials}
        </div>
        <div>
          <div className="text-[0.88rem] font-bold">{name}</div>
          <div className="text-[0.76rem] text-ontext-mute">{role}</div>
        </div>
      </div>
    </div>
  )
}
