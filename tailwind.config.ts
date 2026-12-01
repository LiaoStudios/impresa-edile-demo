import type { Config } from 'tailwindcss'

// Palette "cantiere premium": pietra calda, grafite, e cotto (il rosso dei mattoni bolognesi) come accento per le CTA.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        stone: { DEFAULT: '#F3F0EA', deep: '#E7E2D9', line: '#D9D3C7' },
        ink: { DEFAULT: '#151617', soft: '#4B4D50', mute: '#7A7C7F' },
        graphite: { DEFAULT: '#1C1E20', deep: '#111213', line: '#2E3134' },
        cotto: { DEFAULT: '#C2532A', deep: '#9E3F1C', soft: '#E9B9A3' },
      },
      fontFamily: {
        display: ['"Archivo Variable"', 'Arial Narrow', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans Variable"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { label: '0.2em' },
      boxShadow: {
        card: '0 1px 2px rgba(21,22,23,.04), 0 12px 32px -12px rgba(21,22,23,.18)',
        lift: '0 24px 60px -20px rgba(21,22,23,.35)',
      },
    },
  },
  plugins: [],
} satisfies Config
