import React from 'react'
import Button from './Button'

/**
 * Fleet listing card — a gradient placeholder stands in for a photo (no image
 * assets required), a spec row communicates the two or three facts that
 * actually differentiate a rental option, and price stays anchored bottom-right
 * next to the action so scanning many cards stays fast.
 *
 * <BikeCard name="E-Bike Pro" category="Electric" gradient="linear-gradient(...)"
 *   specs={[{icon: BatteryIcon, label:'45km range'}]} price={7} availableCount={6} onReserve={...} />
 *
 * `availableCount`, when passed (e.g. from a live API), disables the Reserve
 * button and swaps the copy once it hits zero — omit it if you don't have a
 * live inventory count and the card just won't claim one.
 */
export default function BikeCard({ name, category, gradient, specs = [], price, priceUnit = '/hr', bestFor, availableCount, reserving = false, onReserve }) {
  const soldOut = availableCount === 0
  return (
    <div className="glass flex flex-col overflow-hidden rounded-lg">
      <div className="relative h-[150px]" style={{ background: gradient }}>
        <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-wide text-crimson-deep backdrop-blur-md">
          {category}
        </span>
        {typeof availableCount === 'number' && (
          <span className={`absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-[0.68rem] font-bold backdrop-blur-md ${soldOut ? 'text-ontext-mute' : 'text-[#1a9e5c]'}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${soldOut ? 'bg-ontext-mute' : 'bg-[#1a9e5c]'}`} />
            {soldOut ? 'Sold out' : `${availableCount} available`}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3.5 p-6">
        <h3 className="text-[1.05rem]">{name}</h3>
        {bestFor && <p className="text-[0.82rem] text-ontext-soft">Best for {bestFor}</p>}
        <ul className="flex flex-col gap-2">
          {specs.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 text-[0.82rem] text-ontext-soft">
              <Icon className="h-4 w-4 flex-none text-crimson" />
              {label}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div>
            <span className="font-display text-[1.5rem] font-extrabold tabular-nums">${price}</span>
            <span className="text-[0.78rem] text-ontext-mute">{priceUnit}</span>
          </div>
          <Button variant="outline" size="sm" magnetic={false} disabled={soldOut || reserving} onClick={onReserve} className={soldOut ? 'cursor-not-allowed opacity-50' : ''}>
            {reserving ? 'Reserving…' : soldOut ? 'Sold out' : 'Reserve'}
          </Button>
        </div>
      </div>
    </div>
  )
}
