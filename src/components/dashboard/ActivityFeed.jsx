import React from 'react'

/** <ActivityFeed items={[{ title:'New workspace created', meta:'Kindred Storefront · 2m ago', accent:true }]} /> */
export default function ActivityFeed({ items = [] }) {
  return (
    <div className="glass flex flex-col gap-3.5 rounded-lg p-5">
      {items.map((item) => (
        <div key={item.title} className="flex items-center gap-3">
          <span className={`h-2.5 w-2.5 flex-none rounded-full ${item.accent ? 'bg-crimson' : 'bg-ink'}`} />
          <div className="flex-1 text-[0.82rem]">
            <b className="block font-bold">{item.title}</b>
            <span className="text-[0.72rem] text-ontext-mute">{item.meta}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
