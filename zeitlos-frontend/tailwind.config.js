/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        zeitlos: {
          black: '#111111',
          dark: '#1E1E1E',
          gold: '#D4AF37',
          white: '#FFFFFF',
          cream: '#F8F7F4',
          grey: '#7A7A7A',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Poppins', 'sans-serif'],
      },
      letterSpacing: {
        luxury: '0.15em',
        ultra: '0.25em',
      }
    },
  },
  plugins: [],
}
