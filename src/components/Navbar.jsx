import React, { useEffect, useState } from 'react'
import Button from './Button'
import { MenuIcon, ArrowRightIcon } from '../icons'

const DEFAULT_LINKS = [
  { label: 'Tokens', href: '#tokens' },
  { label: 'Components', href: '#components' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'FAQ', href: '#faq' },
]

/** Sticky glass navbar. Blurs/solidifies once the page scrolls. */
export default function Navbar({ links = DEFAULT_LINKS, brand = 'AMORPH' }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="sticky top-0 z-[200] px-4 py-3.5 sm:px-6">
      <div
        className={`mx-auto flex max-w-[1264px] items-center justify-between gap-6 rounded-full border px-4 py-2.5 backdrop-blur-md backdrop-saturate-150 transition-all duration-500 ${
          scrolled ? 'bg-white/80 shadow-elevated border-white/70' : 'bg-white/50 shadow-ambient border-white/60'
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight">
          <span className="relative h-[30px] w-[30px] flex-none">
            <span className="absolute inset-0 right-2 bottom-2 rounded-[9px] bg-ink" />
            <span className="absolute inset-0 top-2 left-2 rounded-[9px] bg-crimson/90" />
          </span>
          {brand}
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="inline-block rounded-full px-4 py-2 text-sm font-medium text-ontext-soft transition-colors hover:bg-black/[.06] hover:text-[#141011]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <Button as="a" href="#cta" variant="primary" size="sm" className="hidden sm:inline-flex" icon={<ArrowRightIcon className="h-4 w-4" />}>
            Request access
          </Button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Open menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/[.06] md:hidden"
          >
            <MenuIcon className="h-[19px] w-[19px]" />
          </button>
        </div>

        {open && (
          <div className="glass absolute left-3.5 right-3.5 top-[calc(100%+8px)] flex flex-col gap-1 rounded-lg p-3.5 md:hidden">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-3.5 py-3 font-medium text-[#141011] hover:bg-black/[.06]"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
