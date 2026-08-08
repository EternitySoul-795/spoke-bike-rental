import React from 'react'
import Button from './Button'
import { MapPinIcon, ClockIcon, ArrowRightIcon } from '../icons'

/**
 * Inline booking widget — three soft-UI fields plus a primary action, built
 * to sit inside a hero or page header. Stations/durations are passed in so
 * this stays reusable outside a bike context (any location + slot booking flow).
 * <BookingBar stations={['Station 03', ...]} durations={['1 hour', ...]} onSearch={(data) => ...} />
 */
export default function BookingBar({ stations = [], durations = [], onSearch }) {
  return (
    <form
      className="glass flex flex-col gap-3 rounded-lg p-3 sm:flex-row sm:items-center sm:rounded-full sm:p-3"
      onSubmit={(e) => {
        e.preventDefault()
        onSearch?.(Object.fromEntries(new FormData(e.currentTarget)))
      }}
    >
      <label className="flex flex-1 items-center gap-2.5 rounded-full px-3.5 py-2.5">
        <MapPinIcon className="h-[18px] w-[18px] flex-none text-ontext-mute" />
        <span className="sr-only">Pickup station</span>
        <select name="station" defaultValue="" className="w-full appearance-none border-none bg-transparent font-body text-[0.88rem] text-[#141011] outline-none">
          <option value="" disabled>Pickup station</option>
          {stations.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>
      <span className="hidden h-6 w-px bg-black/10 sm:block" />
      <label className="flex flex-1 items-center gap-2.5 rounded-full px-3.5 py-2.5">
        <ClockIcon className="h-[18px] w-[18px] flex-none text-ontext-mute" />
        <span className="sr-only">Duration</span>
        <select name="duration" defaultValue="" className="w-full appearance-none border-none bg-transparent font-body text-[0.88rem] text-[#141011] outline-none">
          <option value="" disabled>Duration</option>
          {durations.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </label>
      <Button type="submit" variant="primary" size="sm" magnetic={false} className="sm:flex-none" icon={<ArrowRightIcon className="h-4 w-4" />}>
        Find a bike
      </Button>
    </form>
  )
}
