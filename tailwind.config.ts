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
        spice: {
          dark: "#24140E",
          chocolate: "#382015",
          saffron: "#D98222",
          turmeric: "#E8AA35",
          cream: "#F6E9D2",
          beige: "#D8BE99",
          olive: "#657447",
        },
      },
      fontFamily: {
        arabic: ["var(--font-cairo)", "var(--font-tajawal)", "sans-serif"],
        tajawal: ["var(--font-tajawal)", "var(--font-cairo)", "sans-serif"],
        display: ["var(--font-cormorant)", "serif"],
      },
      backgroundImage: {
        "spice-radial":
          "radial-gradient(circle at 50% 35%, rgba(217, 130, 34, 0.16), rgba(56, 32, 21, 0.45) 45%, rgba(36, 20, 14, 1) 85%)",
        "gold-shimmer":
          "linear-gradient(110deg, transparent 20%, rgba(232, 170, 53, 0.35) 50%, transparent 80%)",
      },
      boxShadow: {
        "amber-glow": "0 20px 60px -15px rgba(217, 130, 34, 0.28)",
        "card-dark": "0 18px 45px -12px rgba(0, 0, 0, 0.55)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(4deg)" },
        },
        smokeDrift: {
          "0%": { transform: "translate3d(-4%, 2%, 0) scale(1)", opacity: "0.28" },
          "50%": { transform: "translate3d(4%, -4%, 0) scale(1.08)", opacity: "0.48" },
          "100%": { transform: "translate3d(-4%, 2%, 0) scale(1)", opacity: "0.28" },
        },
        shimmerSweep: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" },
        },
      },
      animation: {
        "float-slow": "floatSlow 7s ease-in-out infinite",
        "smoke-drift": "smokeDrift 14s ease-in-out infinite",
        "shimmer-sweep": "shimmerSweep 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
