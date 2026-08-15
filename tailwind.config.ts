import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        fren: {
          primary: '#20382F',
          secondary: '#EECFC9',
          bg: '#F6EFE2',
          surface: '#FFFCF8',
          border: '#E7C8C2',
          text: '#20382F',
          muted: '#6E6A63'
        },
        status: {
          new: '#B45309',
          confirmed: '#1D4ED8',
          preparing: '#7C3AED',
          ready: '#0F766E',
          dispatched: '#0369A1',
          delivered: '#15803D',
          cancelled: '#B91C1C'
        },
        source: {
          website: '#20382F',
          hungerstation: '#D97706',
          keeta: '#7C3AED',
          manual: '#6E6A63'
        }
      },
      fontFamily: {
        arabic: ['Cairo', 'sans-serif'],
        display: ['"Playfair Display"', 'serif']
      },
      borderRadius: {
        card: '14px'
      }
    }
  },
  plugins: []
} satisfies Config
