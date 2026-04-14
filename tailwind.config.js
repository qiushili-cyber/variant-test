/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        urbanist: ['Urbanist', 'sans-serif'],
        manrope: ['Manrope', 'sans-serif'],
      },
      colors: {
        primary: '#eafe63',
        secondary: '#0b2938',
        'secondary-dark': '#003c3a',
        black: '#0d1519',
        'body-text': '#595959',
        grey: '#c0c3c2',
        'light-grey': '#ececec',
        'mid-grey': '#dedede',
      },
      borderRadius: {
        card: '30px',
        pill: '500px',
        input: '10px',
      },
    },
  },
  plugins: [],
}
