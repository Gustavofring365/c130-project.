/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        'xs': '480px',
      },
      colors: {
        base:    '#07070a',
        surface: '#0f0e14',
        gold:    '#c8a84b',
        red:     '#b02a2a',
      },
      animation: {
        'scroll-line': 'scrollLine 2.5s ease-in-out infinite',
        'pulse-slow':  'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        scrollLine: {
          '0%, 100%': { opacity: '0.3', transform: 'scaleY(1)' },
          '50%':      { opacity: '1',   transform: 'scaleY(1.2)' },
        },
      },
    },
  },
  plugins: [],
}
