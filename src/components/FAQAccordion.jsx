import React, { useState } from 'react'
import { PlusIcon } from '../icons'

/** <FAQAccordion items={[{ q: '...', a: '...' }]} /> — single-open accordion, grid-rows animated height. */
export default function FAQAccordion({ items = [], defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="mx-auto flex max-w-[760px] flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} className="glass overflow-hidden rounded-md">
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-body text-[0.98rem] font-bold text-[#141011]"
            >
              {item.q}
              <span
                className={`flex h-7 w-7 flex-none items-center justify-center rounded-full transition-all duration-300 ease-glass ${
                  isOpen ? 'rotate-[135deg] bg-crimson text-white' : 'bg-mist-2'
                }`}
              >
                <PlusIcon className="h-3.5 w-3.5" />
              </span>
            </button>
            <div className="grid transition-[grid-template-rows] duration-500 ease-glass" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
              <div className="overflow-hidden">
                <p className="max-w-[62ch] px-6 pb-6 text-[0.9rem] leading-relaxed text-ontext-soft">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
