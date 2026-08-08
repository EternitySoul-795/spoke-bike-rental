import React, { createContext, useCallback, useContext, useState } from 'react'
import { CheckIcon, BellIcon, ShieldIcon, CloseIcon } from '../icons'

const ToastContext = createContext(null)

const ICONS = { success: CheckIcon, info: BellIcon, alert: ShieldIcon }
const DOT_CLASS = { success: 'bg-[#1a9e5c]', info: 'bg-ink', alert: 'bg-gradient-to-br from-crimson to-crimson-deep' }

let idSeq = 0

/** Wrap your app in <ToastProvider> once, then call useToast() anywhere. */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismiss = useCallback((id) => {
    setToasts((list) => list.map((t) => (t.id === id ? { ...t, leaving: true } : t)))
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 350)
  }, [])

  const push = useCallback(
    (type, title, body, duration = 4000) => {
      const id = ++idSeq
      setToasts((list) => [...list, { id, type, title, body, leaving: false }])
      setTimeout(() => dismiss(id), duration)
    },
    [dismiss],
  )

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div
        className="fixed top-5 right-5 z-[1100] flex w-[min(340px,calc(100vw-32px))] flex-col gap-2.5"
        aria-live="polite"
      >
        {toasts.map((t) => {
          const Icon = ICONS[t.type] || BellIcon
          return (
            <div
              key={t.id}
              className={`glass relative flex items-start gap-3 overflow-hidden rounded-md p-4 transition-all duration-300 ${
                t.leaving ? 'translate-x-8 scale-95 opacity-0' : 'animate-toast-in'
              }`}
            >
              <span className={`flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full text-white ${DOT_CLASS[t.type]}`}>
                <Icon className="h-4 w-4" />
              </span>
              <span className="flex-1">
                <b className="block text-sm font-bold text-[#141011]">{t.title}</b>
                <span className="text-[13px] text-ontext-soft">{t.body}</span>
              </span>
              <button
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss notification"
                className="absolute top-2.5 right-2.5 text-ontext-mute hover:text-[#141011]"
              >
                <CloseIcon className="h-3 w-3" />
              </button>
              <span
                className="absolute bottom-0 left-0 h-0.5 bg-crimson"
                style={{ animation: t.leaving ? 'none' : 'toastBar 4s linear forwards' }}
              />
            </div>
          )
        })}
      </div>
      <style>{`@keyframes toastBar { from { width: 100%; } to { width: 0%; } }`}</style>
    </ToastContext.Provider>
  )
}

/** { push } = useToast(); push('success' | 'info' | 'alert', title, body) */
export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within a <ToastProvider>')
  return ctx
}
