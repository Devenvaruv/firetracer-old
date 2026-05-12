/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#f6f2eb',
        ink: '#13202b',
        ember: {
          50: '#fff3eb',
          100: '#ffe2d0',
          200: '#ffc2a0',
          300: '#ff9a68',
          400: '#ff723c',
          500: '#ef5521',
          600: '#c94216',
          700: '#973315',
          800: '#7a2d18',
          900: '#642819',
        },
        slate: {
          950: '#111c26',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Fraunces', 'serif'],
      },
      boxShadow: {
        card: '0 18px 40px -24px rgba(15, 23, 42, 0.32)',
        glow: '0 20px 60px -30px rgba(239, 85, 33, 0.55)',
      },
      backgroundImage: {
        'dashboard-radial':
          'radial-gradient(circle at top left, rgba(239, 85, 33, 0.18), transparent 34%), radial-gradient(circle at top right, rgba(14, 165, 233, 0.12), transparent 28%)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.82' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        rise: 'rise 0.55s ease-out both',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
