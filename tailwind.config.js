/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ninja-orange': '#FF6B35',
        'ninja-blue': '#004E89',
        'ninja-dark': '#1A1A1A',
      },
    },
  },
  plugins: [],
}

