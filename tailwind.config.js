/* eslint-disable import/no-anonymous-default-export */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ['"Cinzel"', 'serif'],
      },
      colors: {
        'gold-dark': '#c2a76d',
        'gold-soft': '#a88b5d',
      },
      boxShadow: {
        'inset-gold': 'inset 0 0 10px rgba(194, 167, 109, 0.5)',
      },
      textShadow: {
        DEFAULT: '1px 1px 2px #000000',
        gold: '0 0 6px rgba(194, 167, 109, 0.6)',
      },
    },
  },
  plugins: [
    require('tailwindcss-textshadow') // تحتاج تثبيته: npm i tailwindcss-textshadow
  ],
}
