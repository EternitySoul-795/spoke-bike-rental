import React from 'react'

/** <TeamCard name="Jules Novak" role="Design Director" initials="JN" gradient="from-crimson to-crimson-deep" social={[{icon: LinkedInIcon, href:'#', label:'LinkedIn'}]} /> */
export default function TeamCard({ name, role, initials, gradient = 'from-crimson to-crimson-deep', social = [] }) {
  return (
    <div className="glass flex flex-col items-center gap-2 rounded-lg p-6 text-center">
      <div className={`mb-2 flex h-[84px] w-[84px] items-center justify-center rounded-[26px] bg-gradient-to-br ${gradient} font-display text-[1.3rem] font-extrabold text-white`}>
        {initials}
      </div>
      <h3 className="text-base">{name}</h3>
      <span className="text-[0.8rem] font-semibold text-crimson-deep">{role}</span>
      <div className="mt-2 flex gap-2">
        {social.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-mist-2 text-ontext-soft transition-all hover:-translate-y-0.5 hover:bg-crimson hover:text-white"
          >
            <Icon className="h-3.5 w-3.5" />
          </a>
        ))}
      </div>
    </div>
  )
}
