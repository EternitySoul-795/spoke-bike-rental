import React from 'react'

/** <DashboardRail items={[{icon: GridIcon, label:'Overview'}]} active={0} /> */
export default function DashboardRail({ items = [], active = 0 }) {
  return (
    <nav className="glass flex flex-row gap-1 overflow-x-auto rounded-lg p-3 md:w-[220px] md:flex-col md:overflow-visible">
      {items.map(({ icon: Icon, label }, i) => (
        <a
          key={label}
          className={`flex flex-none items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold ${
            i === active ? 'bg-gradient-to-br from-crimson to-crimson-deep text-white shadow-glow' : 'text-ontext-soft'
          }`}
        >
          <Icon className="h-[17px] w-[17px] flex-none" />
          {label}
        </a>
      ))}
    </nav>
  )
}
