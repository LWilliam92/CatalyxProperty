import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#050a1a',
          900: '#071027',
          850: '#0a1633',
        },
        accent: {
          red: '#e11d48',
          redHover: '#be123c',
        },
      },
      boxShadow: {
        card: '0 20px 70px rgba(0,0,0,0.55)',
      },
    },
  },
  plugins: [],
}

export default config
