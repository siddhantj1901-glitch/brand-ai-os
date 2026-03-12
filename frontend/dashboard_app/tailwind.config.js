/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fdf4f0",
          100: "#fae3d4",
          500: "#e07040",
          600: "#c85a2a",
          900: "#3d1a0a",
        }
      }
    },
  },
  plugins: [],
}
