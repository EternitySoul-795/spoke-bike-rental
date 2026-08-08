import React from 'react'

/** <ChartCard title="Weekly sessions" tag="Last 7 days" bars={[{label:'Mon',value:40},{label:'Thu',value:95,peak:true}]} /> */
export default function ChartCard({ title, tag, bars = [] }) {
  return (
    <div className="glass rounded-lg p-5">
      <div className="flex items-center justify-between">
        <span className="text-[0.74rem] font-semibold text-ontext-mute">{title}</span>
        <span className="text-xs font-semibold tabular-nums text-ontext-mute">{tag}</span>
      </div>
      <div className="mt-4 flex h-[130px] items-end gap-2.5">
        {bars.map((b) => (
          <div key={b.label} className="flex flex-1 flex-col items-center justify-end gap-2">
            {/*
              A percentage height here would resolve against this column's own
              height — which is auto (this div isn't stretched by the parent's
              items-end), so it collapses to 0. Compute a literal pixel height
              against the track instead; BAR_TRACK leaves room for the gap + label.
            */}
            <div
              className={`w-full rounded-t-lg rounded-b ${b.peak ? 'bg-gradient-to-b from-crimson to-crimson-deep' : 'bg-mist-2'}`}
              style={{ height: `${Math.max(4, (b.value / 100) * 84)}px` }}
            />
            <span className="text-[0.66rem] font-semibold text-ontext-mute">{b.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
