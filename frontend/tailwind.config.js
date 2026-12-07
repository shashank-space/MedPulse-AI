/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#F0FDFA",
          100: "#CCFBF1",
          200: "#99F6E4",
          300: "#5EEAD4",
          400: "#2DD4BF",
          500: "#14B8A6",
          600: "#0D9488",
          DEFAULT: "#0F766E",
          700: "#0F766E",
          dark: "#115E59",
          800: "#115E59",
          900: "#134E4A",
          light: "#CCFBF1",
        },
        secondary: {
          50: "#F0F9FF",
          100: "#E0F2FE",
          500: "#0EA5E9",
          DEFAULT: "#0EA5E9",
          600: "#0284C7",
          700: "#0369A1",
        },
        accent: {
          50: "#EEF2FF",
          100: "#E0E7FF",
          500: "#6366F1",
          600: "#4F46E5",
        },
        background: "#F8FAFC",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 15px -3px rgba(15, 23, 42, 0.06), 0 4px 6px -4px rgba(15, 23, 42, 0.04)",
        glow: "0 0 24px -4px rgba(13, 148, 136, 0.28)",
      },
    },
  },
  plugins: [],
};
