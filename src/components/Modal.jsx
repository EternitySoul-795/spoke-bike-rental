import React, { useEffect, useRef } from 'react'
import Button from './Button'
import { CloseIcon } from '../icons'

/**
 * <Modal open={open} onClose={() => setOpen(false)} icon={ShieldIcon} title="..." confirmLabel="Enable"
 *   onConfirm={...}>Body copy</Modal>
 * Closes on Escape or backdrop click; restores focus to the trigger on close.
 */
export default function Modal({ open, onClose, icon: Icon, title, children, cancelLabel = 'Not now', confirmLabel = 'Confirm', onConfirm }) {
  const closeRef = useRef(null)
  const lastFocus = useRef(null)

  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement
      closeRef.current?.focus()
      const onEsc = (e) => e.key === 'Escape' && onClose()
      document.addEventListener('keydown', onEsc)
      return () => {
        document.removeEventListener('keydown', onEsc)
        lastFocus.current?.focus()
      }
    }
  }, [open, onClose])

  return (
    <div
      className={`fixed inset-0 z-[1000] flex items-center justify-center p-5 backdrop-blur-md transition-opacity duration-300 ease-glass ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      style={{ background: 'rgba(10,6,7,.55)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`glass-deep relative w-full max-w-[420px] rounded-xl p-8 transition-all duration-500 ease-glass ${
          open ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-2.5 scale-[.92] opacity-0'
        }`}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-mist-2"
        >
          <CloseIcon className="h-3.5 w-3.5" />
        </button>
        {Icon && (
          <div className="mb-[18px] flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-gradient-to-br from-crimson to-crimson-deep text-white shadow-glow">
            <Icon className="h-6 w-6" />
          </div>
        )}
        <h3 className="text-xl">{title}</h3>
        <p className="mt-2.5 text-[0.9rem] leading-relaxed text-ontext-soft">{children}</p>
        <div className="mt-6 flex gap-2.5">
          <Button variant="ghost-light" block magnetic={false} onClick={onClose}>{cancelLabel}</Button>
          <Button variant="primary" block magnetic={false} onClick={() => { onConfirm?.(); onClose() }}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  )
}
