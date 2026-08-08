import React from 'react'

/** <MetricCard label="Active users" icon={UserIcon} value="8,214" delta="↑ 12.4% this week" spark={[30,50,40,70,55,90]} /> */
export default function MetricCard({ label, icon: Icon, value, delta, deltaClass = 'text-[#1a9e5c]', spark = [] }) {
  return (
    <div className="glass rounded-lg p-5">
      <div className="flex items-start justify-between">
        <span className="text-[0.74rem] font-semibold text-ontext-mute">{label}</span>
        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-xl bg-mist-2 text-crimson-deep">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-2.5 font-display text-[1.7rem] font-extrabold tabular-nums">{value}</div>
      <div className={`mt-0.5 text-[0.74rem] font-bold ${deltaClass}`}>{delta}</div>
      <div className="mt-2.5 flex h-[30px] items-end gap-[3px]">
        {spark.map((h, i) => (
          <span key={i} className="flex-1 rounded-t-[3px] bg-gradient-to-b from-crimson to-crimson-deep opacity-85" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  )
}
