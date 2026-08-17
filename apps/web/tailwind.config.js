/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0C10',
        card: '#12141C',
        cardHover: '#1A1D29',
        cardBorder: '#232738',
        gold: {
          400: '#F3E5AB',
          500: '#D4AF37',
          600: '#AA882C',
        },
        cinemaRed: '#E50914',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
