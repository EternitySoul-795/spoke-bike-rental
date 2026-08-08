import React, { useRef, useState } from 'react'
import { useMagnetic } from '../hooks/useMagnetic'

const VARIANTS = {
  primary: 'text-white bg-gradient-to-br from-crimson to-crimson-deep shadow-glow hover:shadow-[0_0_0_1px_rgba(230,57,70,.3),0_20px_44px_-10px_rgba(230,57,70,.5)]',
  'ghost-light': 'text-[#141011] bg-white/55 border border-black/10 backdrop-blur-sm hover:bg-white/85 hover:shadow-ambient',
  'ghost-dark': 'text-ontext-ink bg-white/[.06] border border-white/20 backdrop-blur-sm hover:bg-white/[.14]',
  outline: 'text-crimson-deep bg-transparent border border-current hover:bg-crimson/10',
}

const SIZES = {
  md: 'px-[26px] py-[14px] text-[0.95rem]',
  sm: 'px-[18px] py-[10px] text-[0.85rem]',
}

/**
 * <Button variant="primary" magnetic ripple icon={<ArrowRightIcon className="h-[18px] w-[18px]" />}>
 *   Get started
 * </Button>
 */
export default function Button({
  as: Tag = 'button',
  variant = 'primary',
  size = 'md',
  magnetic = true,
  ripple = true,
  block = false,
  icon = null,
  iconPosition = 'right',
  className = '',
  children,
  onPointerDown,
  ...props
}) {
  const magRef = useMagnetic(0.18)
  const [ripples, setRipples] = useState([])

  const handlePointerDown = (e) => {
    if (ripple && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rect = e.currentTarget.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height) * 1.4
      const id = Date.now() + Math.random()
      setRipples((r) => [
        ...r,
        { id, size, x: e.clientX - rect.left - size / 2, y: e.clientY - rect.top - size / 2 },
      ])
      setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 700)
    }
    onPointerDown?.(e)
  }

  return (
    <Tag
      ref={magnetic ? magRef : undefined}
      onPointerDown={handlePointerDown}
      className={[
        'relative isolate inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-semibold transition-[transform,box-shadow,background] duration-300 ease-glass active:scale-[.97]',
        VARIANTS[variant],
        SIZES[size],
        block ? 'w-full' : '',
        className,
      ].join(' ')}
      {...props}
    >
      {icon && iconPosition === 'left' && icon}
      {children}
      {icon && iconPosition === 'right' && icon}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute rounded-full bg-white/55"
          style={{ width: r.size, height: r.size, left: r.x, top: r.y, animation: 'rippleAnim .7s ease-out forwards' }}
        />
      ))}
      <style>{`@keyframes rippleAnim { to { transform: scale(2.6); opacity: 0; } }`}</style>
    </Tag>
  )
}
