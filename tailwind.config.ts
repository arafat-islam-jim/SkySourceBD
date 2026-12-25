import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          brand: "#0E6B7E",
          dark: "#0B5666",
          darker: "#08424E",
          light: "#E6F3F6",
        },
        orange: {
          brand: "#F58220",
          dark: "#DC6E12",
          light: "#FEF1E4",
        },
        cyan: {
          pale: "#DDF3F7",
          hover: "#C8EBF1",
        },
        navy: "#17202A",
        muted: "#6B7280",
        surface: "#F5F5F5",
        line: "#E5E7EB",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "Poppins", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 10px rgba(23, 32, 42, 0.045)",
        "card-hover": "0 8px 24px rgba(14, 107, 126, 0.12)",
        floating: "0 4px 16px rgba(14, 107, 126, 0.16)",
        header: "0 2px 12px rgba(8, 66, 78, 0.14)",
      },
      borderRadius: {
        card: "14px",
      },
    },
  },
  plugins: [],
};

export default config;
