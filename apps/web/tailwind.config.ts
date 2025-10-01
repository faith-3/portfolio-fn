import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        sidebar: {
          bg: '#0f172a',
          accent: '#38bdf8'
        },
        brand: {
          bg: '#0a0a0a',
          text: '#f8fafc',
          accent: '#ff7a00'
        }
      }
    }
  },
  plugins: []
} satisfies Config

