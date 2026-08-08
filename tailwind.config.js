/**
 * AMORPH design tokens, expressed as Tailwind theme extensions.
 * These are the single source of truth for color, radius, blur, and shadow —
 * every component in src/components pulls from these classes rather than
 * hard-coded values, so retinting the kit means editing this file only.
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#ffffff',
        mist: { DEFAULT: '#f5f1f1', 2: '#ece5e5', 3: '#e3dada' },
        ink: { DEFAULT: '#111111', 2: '#161213', 3: '#1f1718', 4: '#2a2021' },
        crimson: {
          DEFAULT: '#e63946',
          mid: '#c62839',
          deep: '#a81f2c',
          bright: '#ff5c68',
        },
        ontext: {
          soft: '#635a5c',
          mute: '#8a8082',
          ink: '#f6f1f1',
          'ink-soft': '#c9bfc1',
          'ink-mute': '#8f8385',
        },
      },
      fontFamily: {
        display: ['"Manrope Var"', 'Manrope', '"SF Pro Display"', '-apple-system', 'Segoe UI', 'sans-serif'],
        body: ['"Inter Var"', 'Inter', '"SF Pro Text"', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        sm: '20px',
        md: '24px',
        lg: '28px',
        xl: '32px',
      },
      backdropBlur: {
        sm: '20px',
        md: '28px',
        lg: '40px',
      },
      boxShadow: {
        ambient: '0 1px 2px rgba(20,10,11,.05), 0 10px 26px -12px rgba(20,10,11,.16)',
        elevated: '0 2px 4px rgba(20,10,11,.05), 0 28px 54px -18px rgba(20,10,11,.22), inset 0 1px 0 rgba(255,255,255,.55)',
        floating: '0 36px 72px -22px rgba(10,6,7,.34), inset 0 1px 0 rgba(255,255,255,.5)',
        glow: '0 0 0 1px rgba(230,57,70,.22), 0 14px 34px -10px rgba(230,57,70,.4)',
        'dark-elevated': '0 30px 60px -20px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.08)',
        'neu-out': '8px 8px 20px rgba(20,10,11,.09), -8px -8px 18px rgba(255,255,255,.92)',
        'neu-in': 'inset 6px 6px 14px rgba(20,10,11,.08), inset -6px -6px 12px rgba(255,255,255,.88)',
      },
      keyframes: {
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        floatyRev: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(12px)' } },
        drift1: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(4%,6%) scale(1.08)' } },
        drift2: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(-5%,-4%) scale(.95)' } },
        shimmer: { '0%': { transform: 'translateX(-100%)' }, '100%': { transform: 'translateX(100%)' } },
        toastIn: { from: { opacity: 0, transform: 'translateX(30px) scale(.95)' }, to: { opacity: 1, transform: 'none' } },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        'floaty-rev': 'floatyRev 7s ease-in-out infinite',
        drift1: 'drift1 22s ease-in-out infinite',
        drift2: 'drift2 26s ease-in-out infinite',
        shimmer: 'shimmer 2.2s linear infinite',
        'toast-in': 'toastIn .5s cubic-bezier(.19,1,.22,1)',
      },
      transitionTimingFunction: {
        glass: 'cubic-bezier(.19,1,.22,1)',
        soft: 'cubic-bezier(.34,1.3,.64,1)',
      },
    },
  },
  plugins: [],
}
