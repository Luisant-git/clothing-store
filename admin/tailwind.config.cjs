/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(250, 80%, 60%)",
        'primary-glow': "hsla(250, 80%, 60%, 0.3)",
        'dark-bg': "hsl(240, 10%, 4%)",
        'dark-card': "hsla(240, 10%, 10%, 0.7)",
        'dark-sidebar': "hsl(240, 10%, 7%)",
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
