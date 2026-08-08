import React from 'react'
import Button from './Button'
import { SendIcon } from '../icons'

const fieldClass =
  'soft-in w-full rounded-2xl border-none bg-mist px-4 py-3.5 font-body text-[0.92rem] text-[#141011] outline-none transition-shadow placeholder:text-ontext-mute focus:shadow-[inset_6px_6px_14px_rgba(20,10,11,.08),inset_-6px_-6px_12px_rgba(255,255,255,.88),0_0_0_3px_rgba(230,57,70,.16)]'

/** Self-contained contact form. Wire onSubmit to your own mail/API call. Title/copy are props so the same form fits any site built on the kit. */
export default function ContactForm({
  onSubmit,
  title = 'Talk to the studio',
  subtitle = 'We reply within one business day.',
  namePlaceholder = 'Jordan Wren',
  emailPlaceholder = 'jordan@company.com',
  messagePlaceholder = 'Tell us about your project…',
  submitLabel = 'Send message',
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

      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="c-name" className="text-[0.8rem] font-bold">Name</label>
          <input id="c-name" name="name" type="text" placeholder={namePlaceholder} className={fieldClass} required />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="c-email" className="text-[0.8rem] font-bold">Email</label>
          <input id="c-email" name="email" type="email" placeholder={emailPlaceholder} className={fieldClass} required />
        </div>
      </div>
      <div className="mb-1.5 flex flex-col gap-2">
        <label htmlFor="c-msg" className="text-[0.8rem] font-bold">Message</label>
        <textarea id="c-msg" name="message" rows={3} placeholder={messagePlaceholder} className={`${fieldClass} resize-y`} required />
      </div>

      <Button type="submit" variant="primary" block magnetic={false} className="mt-4" icon={<SendIcon className="h-4 w-4" />}>
        {submitLabel}
      </Button>
    </form>
  )
}
