/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hotel-dark':       '#1a2e22',
        'hotel-mid':        '#2d4a35',
        'hotel-gold':       '#c9a84c',
        'hotel-gold-light': '#e8c96d',
        'hotel-cream':      '#f9f5ed',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body:    ['"Lato"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}