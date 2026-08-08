/**
 * Thin outline icon set — consistent 1.6–1.75 stroke width, round caps.
 * Pass `className` to size/color them (they inherit currentColor).
 */
const base = (props) => ({
  viewBox: '0 0 24 24',
  fill: 'none',
  'aria-hidden': true,
  ...props,
})

export const MenuIcon = (p) => (
  <svg {...base(p)}><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
)
export const CloseIcon = (p) => (
  <svg {...base(p)}><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
)
export const SearchIcon = (p) => (
  <svg {...base(p)}><circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.75" /><path d="M20 20l-4.3-4.3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
)
export const ArrowRightIcon = (p) => (
  <svg {...base(p)}><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
)
export const CheckIcon = (p) => (
  <svg {...base(p)}><path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
)
export const StarIcon = (p) => (
  <svg {...base(p)}><path d="M12 3l2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L12 16.9 6.4 20.1l1.4-6.3-4.8-4.3 6.4-.6L12 3z" fill="currentColor" /></svg>
)
export const PlusIcon = (p) => (
  <svg {...base(p)}><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>
)
export const BellIcon = (p) => (
  <svg {...base(p)}><path d="M6 10a6 6 0 0112 0c0 4 1.5 5.5 2 6H4c.5-.5 2-2 2-6z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" /><path d="M10 19a2 2 0 004 0" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
)
export const GridIcon = (p) => (
  <svg {...base(p)}>
    <rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
    <rect x="13" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
    <rect x="4" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
    <rect x="13" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)
export const LayersIcon = (p) => (
  <svg {...base(p)}><path d="M12 3l9 5-9 5-9-5 9-5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M3 13l9 5 9-5M3 8l9 5 9-5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
)
export const ShieldIcon = (p) => (
  <svg {...base(p)}><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
)
export const BoltIcon = (p) => (
  <svg {...base(p)}><path d="M13 3L5 14h6l-1 7 9-12h-6l0-6z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
)
export const UserIcon = (p) => (
  <svg {...base(p)}><circle cx="12" cy="8" r="3.4" stroke="currentColor" strokeWidth="1.6" /><path d="M5 20c1.2-3.8 4.2-5.5 7-5.5s5.8 1.7 7 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
)
export const MailIcon = (p) => (
  <svg {...base(p)}><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.6" /><path d="M4.5 7l7.5 6 7.5-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
)
export const LockIcon = (p) => (
  <svg {...base(p)}><rect x="5" y="11" width="14" height="9" rx="2.5" stroke="currentColor" strokeWidth="1.6" /><path d="M8 11V8a4 4 0 018 0v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
)
export const SendIcon = (p) => (
  <svg {...base(p)}><path d="M4 12l16-8-6 16-3-6-7-2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
)
export const TrendIcon = (p) => (
  <svg {...base(p)}><path d="M4 16l6-6 4 4 6-8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /><path d="M15 6h5v5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
)
export const XSocialIcon = (p) => (
  <svg {...base(p)}><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
)
export const DribbbleIcon = (p) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M4.5 9.5c4.5 1.5 10 1.7 15 .3M6 18c2.5-4.5 5-8 8-13.5M20 15.5c-3.5-1-8-.5-11 1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
)
export const LinkedInIcon = (p) => (
  <svg {...base(p)}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="8" cy="8.3" r="1" fill="currentColor" />
    <path d="M8 11v6M12 11v6M12 13.5c0-1.6 1.2-2.5 2.6-2.5 1.5 0 2.4 1 2.4 2.8V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)
export const BikeIcon = (p) => (
  <svg {...base(p)}>
    <circle cx="5.5" cy="17" r="3.5" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="18.5" cy="17" r="3.5" stroke="currentColor" strokeWidth="1.6" />
    <path d="M5.5 17l4-8.5h5l3.5 8.5M9.5 8.5H8M12.5 8.5l2.5 4.5h-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="9.5" cy="8.5" r="1.1" fill="currentColor" stroke="none" />
  </svg>
)
export const MapPinIcon = (p) => (
  <svg {...base(p)}>
    <path d="M12 21s7-6.4 7-11.5a7 7 0 10-14 0C5 14.6 12 21 12 21z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <circle cx="12" cy="9.5" r="2.4" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)
export const ClockIcon = (p) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
    <path d="M12 7.5V12l3.2 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
export const BatteryIcon = (p) => (
  <svg {...base(p)}>
    <rect x="2.5" y="8" width="16" height="8" rx="2" stroke="currentColor" strokeWidth="1.6" />
    <path d="M21 10.5v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="5" y="10.2" width="9" height="3.6" rx="1" fill="currentColor" stroke="none" />
  </svg>
)
export const GithubIcon = (p) => (
  <svg {...base(p)} viewBox="0 0 24 24"><path d="M12 3a9 9 0 00-2.8 17.5c.5.1.6-.2.6-.5v-1.7c-2.5.5-3-1.1-3-1.1-.4-1-1-1.3-1-1.3-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.3-2-.2-4.1-1-4.1-4.4 0-1 .3-1.7.9-2.4-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.5 1a8.6 8.6 0 014.6 0c1.7-1.3 2.5-1 2.5-1 .5 1.3.2 2.3.1 2.5.6.7.9 1.4.9 2.4 0 3.4-2.1 4.2-4.1 4.4.3.3.6.9.6 1.8v2.6c0 .3.2.6.6.5A9 9 0 0012 3z" fill="currentColor" /></svg>
)
