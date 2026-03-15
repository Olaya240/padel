/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#080F15',
        white: '#F9F9F9',
        neon: '#90EB02',
        'neon-dark': '#67A903',
        grey: '#A7A8AA',
        'dark-grey': '#484D50',
        'light-grey': '#6C7889',
        bronze: '#BB8F5D',
      },
      fontFamily: {
        sans: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '20px',
        'full': '999px',
      },
    },
  },
  plugins: [],
}
