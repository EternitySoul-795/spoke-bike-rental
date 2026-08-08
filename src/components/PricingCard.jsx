import React from 'react'
import Button from './Button'
import { CheckIcon } from '../icons'

/**
 * <PricingCard name="Agency" featured badge="Most popular" desc="..."
 *   price={billing === 'yearly' ? 39 : 49} period="/ month"
 *   features={['Everything in Studio', 'Unlimited projects']}
 *   cta="Choose Agency" />
 */
export default function PricingCard({ name, featured = false, badge, desc, price, period = '/ month', features = [], cta = 'Choose plan' }) {
  return (
    <div
      className={`relative flex flex-col gap-4 rounded-lg p-8 ${
        featured ? 'glass-dark bg-gradient-to-br from-ink to-ink-3 text-ontext-ink' : 'glass'
      }`}
    >
      {badge && (
        <span className="absolute -top-3.5 right-7 rounded-full bg-gradient-to-br from-crimson to-crimson-deep px-3.5 py-1.5 text-[0.68rem] font-bold tracking-wide text-white shadow-glow">
          {badge}
        </span>
      )}
      <h3 className={`text-[1.05rem] ${featured ? 'text-ontext-ink' : ''}`}>{name}</h3>
      <p className={`text-[0.85rem] ${featured ? 'text-ontext-ink-soft' : 'text-ontext-soft'}`}>{desc}</p>
      <div className="mt-1.5 flex items-baseline gap-1.5">
        <span className={`font-display text-[2.6rem] font-extrabold tracking-tight tabular-nums ${featured ? 'text-ontext-ink' : ''}`}>
          {typeof price === 'number' ? `$${price}` : price}
        </span>
        {typeof price === 'number' && (
          <span className={`text-[0.85rem] ${featured ? 'text-ontext-ink-mute' : 'text-ontext-mute'}`}>{period}</span>
        )}
      </div>
      <ul className="mt-4 flex flex-col gap-2.5">
        {features.map((f) => (
          <li key={f} className={`flex items-start gap-2.5 text-[0.86rem] ${featured ? 'text-ontext-ink-soft' : 'text-ontext-soft'}`}>
            <CheckIcon className={`mt-0.5 h-4 w-4 flex-none ${featured ? 'text-crimson-bright' : 'text-crimson'}`} />
            {f}
          </li>
        ))}
      </ul>
      <Button variant={featured ? 'primary' : 'outline'} block magnetic={false} className="mt-auto">
        {cta}
      </Button>
    </div>
  )
}
