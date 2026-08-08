import React from 'react'
import { SearchIcon } from '../icons'

/** Soft-UI search field with an inset shadow and a "/" shortcut hint. */
export default function SearchBar({ placeholder = 'Search components, tokens, patterns…', shortcut = '/', ...props }) {
  return (
    <div className="soft flex w-full max-w-[520px] items-center gap-2.5 rounded-full px-4 py-3.5 transition-shadow focus-within:shadow-[8px_8px_20px_rgba(20,10,11,.09),-8px_-8px_18px_rgba(255,255,255,.92),0_0_0_3px_rgba(230,57,70,.18)]">
      <SearchIcon className="h-[19px] w-[19px] flex-none text-ontext-mute" />
      <input
        type="text"
        placeholder={placeholder}
        className="flex-1 border-none bg-transparent font-body text-[0.92rem] text-[#141011] outline-none placeholder:text-ontext-mute"
        {...props}
      />
      {shortcut && (
        <span className="rounded-md border border-black/10 bg-black/[.06] px-1.5 py-0.5 font-body text-[0.7rem] font-bold text-ontext-mute">
          {shortcut}
        </span>
      )}
    </div>
  )
}
