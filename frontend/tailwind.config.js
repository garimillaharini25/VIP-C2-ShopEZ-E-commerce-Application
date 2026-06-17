/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // supports class-based dark mode
  theme: {
    extend: {
      colors: {
        premium: {
          dark: '#080512', // Deep Space Amethyst Black
          card: '#110E26', // Rich Velvet Amethyst Card
          border: '#2A1D4E', // Rich purple border
          accent: '#C084FC', // Glowing Violet/Lilac Accent
          gold: '#F472B6', // Fuchsia Pink Accent
          glow: '#A855F7'
        },
        brand: {
          light: '#FAFAFA',
          dark: '#090714',
          primary: '#1A1138',
          secondary: '#C084FC'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif']
      }
    },
  },
  plugins: [],
}
