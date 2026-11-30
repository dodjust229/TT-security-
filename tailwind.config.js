/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        nuit: {
          50: '#F1F6FA',
          100: '#DCE8F2',
          300: '#7C97AE',
          500: '#33506B',
          600: '#1B4468',
          700: '#113250',
          800: '#0B2440',
          900: '#071A2D',
          950: '#050D16',
        },
        vert: {
          100: '#DCF5E5',
          200: '#B4EBC9',
          300: '#7DD6A3',
          400: '#34BE72',
          500: '#17A34A',
          600: '#128A3E',
          700: '#0C6B31',
          800: '#095427',
        },
      },
      fontFamily: {
        display: ['Manrope', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
