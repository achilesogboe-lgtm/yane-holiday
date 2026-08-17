import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-navy":   "#0B1F3A",
        "brand-blue":   "#1A3C6E",
        "brand-azure":  "#2563EB",
        "brand-sky":    "#DBEAFE",
        "brand-orange": "#F97316",
        "brand-amber":  "#FB923C",
        "brand-muted":  "#64748B",
        "brand-gray":   "#F1F5F9",
        "brand-cream":  "#FAFAF7",
      },
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
        poppins:    ["Poppins", "sans-serif"],
      },
      spacing: {
        "18": "4.5rem",   // 72px
        "22": "5.5rem",   // 88px
        "28": "7rem",     // 112px — main padding-top
        "30": "7.5rem",
      },
      height: {
        "18": "4.5rem",
        "22": "5.5rem",
        "24": "6rem",
      },
      maxWidth: {
        "screen": "100%",
      },
      boxShadow: {
        card:         "0 4px 24px rgba(11,31,58,0.08)",
        "card-hover": "0 12px 40px rgba(11,31,58,0.15)",
        premium:      "0 20px 60px rgba(11,31,58,0.20)",
        orange:       "0 8px 24px rgba(249,115,22,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
