/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#0a0a0a',
          DEFAULT: '#111111',
        },
        surface: {
          light: '#f8f8f8',
          DEFAULT: '#ffffff',
        },
        accent: {
          green: '#22c55e',
          hover: '#16a34a',
        },
        muted: '#555555',
        subtle: '#ebebeb'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        base: '0 8px 30px rgba(0, 0, 0, 0.04)',
        hover: '0 20px 40px rgba(0, 0, 0, 0.08)',
        btn: '0 8px 16px rgba(34, 197, 94, 0.25)',
        heavy: '0 30px 60px rgba(0, 0, 0, 0.12)'
      },
      spacing: {
        'section': '120px'
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      }
    },
  },
  plugins: [],
}
