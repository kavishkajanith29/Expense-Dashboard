/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"DM Serif Display"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#fdfcf8',
          100: '#f8f4ec',
          200: '#f0e8d8',
        },
        ink: {
          900: '#0f0f0f',
          800: '#1a1a1a',
          700: '#2a2a2a',
          600: '#3d3d3d',
        },
        emerald: {
          finance: '#0d7a5f',
        },
        amber: {
          finance: '#c17f24',
        },
        rose: {
          finance: '#b5303a',
        },
      },
    },
  },
  plugins: [],
}
