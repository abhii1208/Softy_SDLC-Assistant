/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          900: "#14532d"
        }
      },
      boxShadow: {
        soft: "0 12px 40px -18px rgba(22, 101, 52, 0.35)"
      }
    }
  },
  plugins: []
};
