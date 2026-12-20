/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--ui-bg) / <alpha-value>)',
        surface: 'rgb(var(--ui-surface) / <alpha-value>)',
        'surface-2': 'rgb(var(--ui-surface-2) / <alpha-value>)',
        primary: 'rgb(var(--ui-primary) / <alpha-value>)',
        'primary-hover': 'rgb(var(--ui-primary-hover) / <alpha-value>)',
        'primary-dim': 'rgb(var(--ui-primary-dim) / 0.2)',
        text: 'rgb(var(--ui-text) / <alpha-value>)',
        muted: 'rgb(var(--ui-muted) / <alpha-value>)',
        border: 'rgb(var(--ui-border) / <alpha-value>)',
        success: 'rgb(var(--ui-success) / <alpha-value>)',
        warning: 'rgb(var(--ui-warning) / <alpha-value>)',
        danger: 'rgb(var(--ui-danger) / <alpha-value>)',
        info: 'rgb(var(--ui-info) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        display: ['"Manrope"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
      },
      boxShadow: {
        glow: '0 6px 20px rgba(117, 49, 220, 0.24)',
        'glow-sm': '0 4px 14px rgba(117, 49, 220, 0.16)',
        card: '0 4px 24px rgba(0,0,0,0.4)',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        pulse2: 'pulse2 2s cubic-bezier(0.4,0,0.6,1) infinite',
        // Duration is set per-instance from the content length — see PromoTicker.
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        pulse2: {
          '0%,100%': { opacity: 1 },
          '50%': { opacity: 0.4 },
        },
        // Half the track, because the ticker renders its items twice.
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
