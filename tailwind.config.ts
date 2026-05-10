import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-deep':    '#0d0618',
        'bg-surface': '#1a0a2e',
        'bg-elevated':'#2d1b4e',
        'gold':       '#ffd200',
        'amber':      '#ff6b6b',
      },
      boxShadow: {
        'glow-gold': '0 4px 20px rgba(255,210,0,0.3)',
        'glow-gold-lg': '0 0 40px rgba(255,210,0,0.15)',
      },
    },
  },
  plugins: [],
} satisfies Config
