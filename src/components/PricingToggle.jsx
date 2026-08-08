import React from 'react'

/** <PricingToggle value={billing} onChange={setBilling} /> — feed the value into PricingCard's price prop. */
export default function PricingToggle({ value, onChange }) {
  return (
    <div className="soft-in inline-flex items-center gap-1 rounded-full p-1.5">
      <button
        onClick={() => onChange('monthly')}
        className={`rounded-full px-[18px] py-2 text-[0.82rem] font-bold transition-colors ${
          value === 'monthly' ? 'bg-ink text-white' : 'text-ontext-soft'
        }`}
      >
        Monthly
      </button>
      <button
        onClick={() => onChange('yearly')}
        className={`rounded-full px-[18px] py-2 text-[0.82rem] font-bold transition-colors ${
          value === 'yearly' ? 'bg-ink text-white' : 'text-ontext-soft'
        }`}
      >
        Yearly <span className="ml-1 text-[0.68rem] font-bold text-crimson-deep">−20%</span>
      </button>
    </div>
  )
}
