import React from 'react'

/** Vertical timeline, alternating sides on desktop, single column on mobile. Meant for real sequences (a build log, a roadmap) — order should carry meaning. <Timeline items={[{ date, title, body }]} /> */
export default function Timeline({ items = [] }) {
  return (
    <div className="relative mx-auto max-w-[880px]">
      <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/[.13] to-transparent sm:left-1/2 sm:-translate-x-1/2" />
      {items.map((item, i) => {
        const even = i % 2 === 1
        return (
          <div key={item.title} className="mb-8 grid grid-cols-[32px_1fr] items-start gap-5 sm:grid-cols-[1fr_40px_1fr]">
            {!even && (
              <div className="glass-dark order-2 col-start-2 rounded-md p-5 sm:order-1 sm:col-start-1 sm:text-right">
                <TlBody item={item} />
              </div>
            )}
            <div className="order-1 col-start-1 mt-1.5 h-4 w-4 flex-none justify-self-center rounded-full bg-crimson shadow-[0_0_0_6px_rgba(230,57,70,.2)] sm:order-2 sm:col-start-2" />
            {even && (
              <div className="glass-dark order-2 col-start-2 rounded-md p-5 sm:order-3 sm:col-start-3">
                <TlBody item={item} />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

function TlBody({ item }) {
  return (
    <>
      <div className="text-[0.72rem] font-bold uppercase tracking-wide text-crimson-bright">{item.date}</div>
      <h3 className="mt-1.5 text-[1.02rem] text-ontext-ink">{item.title}</h3>
      <p className="mt-1.5 text-[0.85rem] leading-relaxed text-ontext-ink-soft">{item.body}</p>
    </>
  )
}
