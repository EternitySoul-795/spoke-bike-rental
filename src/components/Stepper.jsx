import React from 'react'
import { CheckIcon } from '../icons'

/** <Stepper current={2} total={3} /> — 1-indexed current step. */
export default function Stepper({ current = 1, total = 3 }) {
  return (
    <div className="flex items-center">
      {Array.from({ length: total }).map((_, i) => {
        const step = i + 1
        const done = step < current
        const active = step === current
        return (
          <React.Fragment key={step}>
            {i > 0 && <div className={`h-0.5 flex-1 ${step <= current ? 'bg-crimson' : 'bg-mist-2'}`} />}
            <div
              className={`flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full text-[0.78rem] font-extrabold ${
                done
                  ? 'bg-gradient-to-br from-crimson to-crimson-deep text-white'
                  : active
                  ? 'bg-white text-crimson-deep shadow-[0_0_0_3px_rgba(230,57,70,.25)]'
                  : 'bg-mist-2 text-ontext-mute'
              }`}
            >
              {done ? <CheckIcon className="h-3.5 w-3.5" /> : step}
            </div>
          </React.Fragment>
        )
      })}
    </div>
  )
}
