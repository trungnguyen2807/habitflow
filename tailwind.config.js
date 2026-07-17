/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1d2925',
        canvas: '#f6f6f0',
        sage: { 50: '#eef5f0', 100: '#dcebe1', 300: '#9fc8ad', 500: '#4d9168', 600: '#397a55', 700: '#2d6245' },
        coral: '#ee8c72',
        sun: '#f4c95d',
      },
      fontFamily: { sans: ['Manrope', 'system-ui', 'sans-serif'], display: ['Fraunces', 'Georgia', 'serif'] },
      boxShadow: { soft: '0 16px 50px rgba(35, 55, 46, .08)' },
    },
  },
  plugins: [],
}
