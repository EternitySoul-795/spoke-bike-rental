import React from 'react'

/** <Segmented options={['Grid','List','Table']} value={view} onChange={setView} /> */
export default function Segmented({ options = [], value, onChange }) {
  return (
    <div className="soft-in inline-flex gap-0.5 rounded-full p-1.5">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`rounded-full px-4 py-2 text-[0.82rem] font-semibold transition-colors ${
            value === opt ? 'bg-white text-[#141011] shadow-ambient' : 'text-ontext-soft'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}
