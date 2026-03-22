/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        navy: { DEFAULT: '#0F2044', light: '#1A3260', dark: '#081428' },
        slate: { DEFAULT: '#4A5568', light: '#718096', lighter: '#A0AEC0' },
        gold: { DEFAULT: '#C9A84C', light: '#E2C97E', dark: '#A8893A' },
        offwhite: '#F8F9FC',
        surface: '#FFFFFF',
      },
      boxShadow: {
        card: '0 4px 24px rgba(15,32,68,0.08)',
        'card-hover': '0 8px 40px rgba(15,32,68,0.14)',
        nav: '0 2px 20px rgba(15,32,68,0.1)',
      },
    },
  },
  plugins: [],
}
