import type { Config } from "tailwindcss";

// Interrial-inspired look, re-coloured with the Jsquaredlogistics logo: deep charcoal, logo red and logo amber.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: "#ffffff", deep: "#f3f5f5" },
        ink: { DEFAULT: "#1e1c1f", soft: "#2a272b", body: "#3c373d", muted: "#5d5960", faint: "#8a868c" },
        slate: { DEFAULT: "#646e78", soft: "#a1afb0", band: "#8c8b90" },
        brand: { DEFAULT: "#cc1f1f", dark: "#a8161a", light: "#fde3e1" },
        gold: { DEFAULT: "#de8f0a", dark: "#b87406", light: "#fbeed6" },
      },
      fontFamily: {
        sans: ['"Lora"', "Georgia", "Times New Roman", "serif"],
        display: ['"Poppins"', "system-ui", "-apple-system", "Segoe UI", "Arial", "sans-serif"],
      },
      maxWidth: { site: "1280px" },
      boxShadow: {
        card: "0 30px 60px -25px rgba(30,28,31,0.28)",
      },
    },
  },
  plugins: [],
} satisfies Config;
