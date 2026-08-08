import React from 'react'
import Button from './Button'
import { ArrowRightIcon } from '../icons'

/** Full-bleed matte-black closing banner with ambient crimson blobs. */
export default function CTASection({
  eyebrow = 'Get the kit',
  title = 'Start building with AMORPH today.',
  lead = 'One token sheet, twenty-one components, three morphism styles — ready to fork into your own palette.',
  primaryLabel = 'Request access',
  secondaryLabel = 'View documentation',
  onPrimary,
  onSecondary,
}) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-ink px-6 py-14 text-center text-ontext-ink sm:px-14 sm:py-20">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-28 left-[10%] h-[420px] w-[420px] rounded-full opacity-55 blur-[70px]" style={{ background: 'radial-gradient(circle at 30% 30%, #e63946 0%, rgba(230,57,70,0) 72%)' }} />
        <div className="absolute -bottom-28 right-[10%] h-[320px] w-[320px] rounded-full opacity-30 blur-[70px]" style={{ background: 'radial-gradient(circle at 30% 30%, #e63946 0%, rgba(230,57,70,0) 72%)' }} />
      </div>
      <div className="relative z-[2]">
        <span className="eyebrow !text-crimson-bright">{eyebrow}</span>
        <h2 className="mx-auto mt-3.5 max-w-[20ch] text-[2rem] text-white sm:text-[2.75rem]">{title}</h2>
        <p className="mx-auto mt-4 max-w-[56ch] text-lg text-ontext-ink-soft">{lead}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <Button variant="primary" onClick={onPrimary} icon={<ArrowRightIcon className="h-4 w-4" />}>{primaryLabel}</Button>
          <Button variant="ghost-dark" onClick={onSecondary}>{secondaryLabel}</Button>
        </div>
      </div>
    </div>
  )
}
