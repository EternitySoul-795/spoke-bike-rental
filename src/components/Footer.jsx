import React from 'react'
import { GithubIcon, XSocialIcon, DribbbleIcon, LinkedInIcon } from '../icons'

const DEFAULT_COLUMNS = [
  { title: 'Kit', links: ['Tokens', 'Components', 'Dashboard', 'Forms'] },
  { title: 'Resources', links: ['Figma library', 'Changelog', 'Icon set', 'FAQ'] },
  { title: 'Company', links: ['About', 'Studio journal', 'Careers'] },
  { title: 'Legal', links: ['License', 'Privacy', 'Terms'] },
]

const SOCIALS = [
  { icon: GithubIcon, label: 'GitHub' },
  { icon: XSocialIcon, label: 'X' },
  { icon: DribbbleIcon, label: 'Dribbble' },
  { icon: LinkedInIcon, label: 'LinkedIn' },
]

/** Dark multi-column footer with brand block, link columns, and social row. Copy is all props — none of it is kit-specific. */
export default function Footer({
  columns = DEFAULT_COLUMNS,
  brand = 'AMORPH',
  description = 'A premium Aesthetic Morphism UI kit — glass, soft shadow, and light, tuned to crimson, white, and matte black.',
  copyrightName,
  tagline = 'Manrope + Inter · Crimson #E63946',
  year = new Date().getFullYear(),
}) {
  return (
    <footer className="bg-ink-2 py-16 text-ontext-ink">
      <div className="mx-auto max-w-[1264px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/[.13] pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-extrabold text-white">
              <span className="relative h-[30px] w-[30px] flex-none">
                <span className="absolute inset-0 right-2 bottom-2 rounded-[9px] bg-white/20" />
                <span className="absolute inset-0 top-2 left-2 rounded-[9px] bg-crimson/90" />
              </span>
              {brand}
            </a>
            <p className="mt-3 max-w-[32ch] text-[0.88rem] leading-relaxed text-ontext-ink-soft">{description}</p>
            <div className="mt-6 flex gap-2">
              {SOCIALS.map(({ icon: Icon, label }) => (
                <a key={label} href="#" aria-label={label} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[.13] bg-white/[.06] text-ontext-ink-soft transition-colors hover:border-transparent hover:bg-crimson hover:text-white">
                  <Icon className="h-[15px] w-[15px]" />
                </a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-xs uppercase tracking-[0.1em] text-ontext-ink-mute">{col.title}</h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-[0.88rem] text-ontext-ink-soft hover:text-crimson-bright">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-6">
          <p className="text-xs text-ontext-ink-mute">© {year} {copyrightName ?? `${brand} Studio`}. All rights reserved.</p>
          <p className="text-xs text-ontext-ink-mute">{tagline}</p>
        </div>
      </div>
    </footer>
  )
}
