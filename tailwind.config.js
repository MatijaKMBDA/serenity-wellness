/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          50:  '#f4f8f5',
          100: '#e6f0e9',
          200: '#c9dfd0',
          400: '#7db897',
          600: '#4A8B6A',
          800: '#1E4A34',
          900: '#0D2219',
        },
        gold: '#C4973A',
        cream: '#F5EDD8',
        charcoal: '#1A1A1A',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.03em',
        widest:  '0.2em',
      },
    },
  },
  plugins: [],
}
