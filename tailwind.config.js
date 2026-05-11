/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        warm:     '#f7f4f0',
        stone:    '#edeae4',
        ink:      '#1c1c1c',
        mist:     '#7a7772',
        dust:     '#b0aca5',
        sage:     '#7b9178',
        line:     '#e5e1db',
        cream:    '#f9f7f4',
        charcoal: '#1c1c1c',
      },
      fontFamily: {
        serif:     ['Playfair Display', 'Georgia', 'serif'],
        cormorant: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans:      ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.03em',
        widest:  '0.2em',
      },
    },
  },
  plugins: [],
}
