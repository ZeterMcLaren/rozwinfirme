/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#090A0C',
        graphite: '#17191D',
        gold: {
          DEFAULT: '#D5AD62',
          light: '#E8C987',
          deep: '#B88A3E',
        },
        silver: '#E7E8EA',
        danger: '#F2A8A8',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
