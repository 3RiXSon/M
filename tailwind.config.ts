import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: { center: true, padding: "1rem", screens: { "2xl": "1400px" } },
    extend: {
      colors: {
        ink: "#111018",
        parchment: "#FFF9F0",
        champagne: "#F7E7CE",
        rose: "#E9A7B1",
        plum: "#4B244A",
        aurora: "#6C5CE7",
        mint: "#BFE7D5",
        gold: "#C6A15B",
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: "hsl(var(--muted))",
        card: "hsl(var(--card))",
        primary: "hsl(var(--primary))",
        secondary: "hsl(var(--secondary))"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Playfair Display", "Georgia", "serif"]
      },
      boxShadow: {
        glow: "0 24px 90px rgba(108,92,231,.28)",
        card: "0 24px 80px rgba(17,16,24,.12)"
      },
      keyframes: {
        shimmer: { "0%": { backgroundPosition: "0% 50%" }, "100%": { backgroundPosition: "200% 50%" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } }
      },
      animation: { shimmer: "shimmer 6s linear infinite", float: "float 5s ease-in-out infinite" }
    }
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")]
};
export default config;
