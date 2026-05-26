/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        lavender: {
          50: '#f8f6fc',
          100: '#efe9f7',
          200: '#ddd2ee',
          300: '#c4b4de',
          400: '#a894c8',
          500: '#8b7aa8',
          600: '#73608f',
          700: '#5d4d76',
          800: '#4d4062',
          900: '#423752',
        },
        honey: {
          50: '#fffbf3',
          100: '#fff5e0',
          200: '#fce9c4',
          300: '#f5d99a',
          400: '#e8c874',
          500: '#d4ad4f',
          600: '#b8913a',
        },
        blush: '#f5ebe8',
        cream: '#faf7f2',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Nunito"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(115, 96, 143, 0.12)',
        card: '0 8px 32px -8px rgba(115, 96, 143, 0.18)',
        glow: '0 0 40px -10px rgba(232, 200, 116, 0.35)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
