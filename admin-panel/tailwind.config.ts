import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef8fa",
          100: "#d7eff3",
          200: "#b3dfe7",
          300: "#7fc8d6",
          400: "#42a8bc",
          500: "#1c8ba1",
          600: "#0e6b7e",
          700: "#0b5666",
          800: "#0a4654",
          900: "#0b3b47",
        },
        accent: {
          500: "#f58220",
          600: "#dc6e12",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
