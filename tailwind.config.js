/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          50: '#F8FAFE',
          100: '#EFF4FB',
          200: '#E1E9F4',
          300: '#CBD6E6',
        },
        ink: {
          950: '#111C36',
          900: '#1A2948',
          700: '#3C4F70',
          600: '#526582',
          500: '#687A95',
          300: '#9AA9BD',
          100: '#DDE5F0',
        },
        electric: {
          300: '#A8BBFF',
          400: '#7796FF',
          500: '#3B67F5',
          600: '#2A50D8',
          700: '#213EA8',
        },
        cyan: {
          300: '#95E7FF',
          400: '#4BD2F5',
          500: '#17B8E5',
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
