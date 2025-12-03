/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#BC172F',
        error: '#ed7765',
        success: '#C1E647',
        bg: {
          DEFAULT: '#000000',
          paper: '#1a1a1a',
          card: '#242424',
        },

        finished: '#4787E6',
        seated: '#47E673',
        upcoming: '#E6BF47',
        cancelled: '#BC172F',
      },
    },
  },
  corePlugins: {
    preflight: false, // disables Tailwind's base reset to prevent conflicts with MUI
  },
  plugins: [],
};
