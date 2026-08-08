import React from 'react'

/** Soft-UI toggle switch. Controlled: <Switch checked={on} onChange={setOn} /> */
export default function Switch({ checked, onChange, label = 'Toggle setting' }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-[27px] w-[46px] flex-none rounded-full transition-colors duration-300 ${
        checked ? 'bg-gradient-to-br from-crimson to-crimson-deep' : 'soft-in bg-mist-2'
      }`}
    >
      <span
        className="absolute top-[3px] left-[3px] h-[21px] w-[21px] rounded-full bg-white shadow-ambient transition-transform duration-300 ease-soft"
        style={{ transform: checked ? 'translateX(19px)' : 'translateX(0)' }}
      />
    </button>
  )
}
