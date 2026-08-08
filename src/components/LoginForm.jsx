import React from 'react'
import Button from './Button'
import { ArrowRightIcon } from '../icons'

const fieldClass =
  'soft-in w-full rounded-2xl border-none bg-mist px-4 py-3.5 font-body text-[0.92rem] text-[#141011] outline-none transition-shadow placeholder:text-ontext-mute focus:shadow-[inset_6px_6px_14px_rgba(20,10,11,.08),inset_-6px_-6px_12px_rgba(255,255,255,.88),0_0_0_3px_rgba(230,57,70,.16)]'

/** Self-contained login form. Wire onSubmit to your own auth call. Title/copy are props so the same form fits any site built on the kit. */
export default function LoginForm({
  onSubmit,
  title = 'Welcome back',
  subtitle = 'Sign in to your AMORPH workspace.',
  emailPlaceholder = 'you@studio.com',
  submitLabel = 'Sign in',
}) {
  return (
    <form
      className="glass rounded-lg p-8"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit?.(Object.fromEntries(new FormData(e.currentTarget)))
      }}
    >
      <h3 className="text-[1.15rem]">{title}</h3>
      <p className="mb-[22px] mt-1 text-[0.85rem] text-ontext-soft">{subtitle}</p>

      <div className="mb-4 flex flex-col gap-2">
        <label htmlFor="login-email" className="text-[0.8rem] font-bold">Email</label>
        <input id="login-email" name="email" type="email" placeholder={emailPlaceholder} className={fieldClass} required />
      </div>
      <div className="mb-4 flex flex-col gap-2">
        <label htmlFor="login-pass" className="text-[0.8rem] font-bold">Password</label>
        <input id="login-pass" name="password" type="password" placeholder="••••••••••" className={fieldClass} required />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
        <label className="flex items-center gap-2 text-[0.82rem] text-ontext-soft">
          <input type="checkbox" name="remember" defaultChecked className="h-4 w-4 accent-crimson" />
          Stay signed in
        </label>
        <a href="#" className="text-[0.82rem] font-semibold text-crimson-deep">Forgot password?</a>
      </div>

      <Button type="submit" variant="primary" block magnetic={false} className="mt-[22px]" icon={<ArrowRightIcon className="h-4 w-4" />}>
        {submitLabel}
      </Button>
    </form>
  )
}
