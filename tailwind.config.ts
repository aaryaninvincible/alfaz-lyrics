import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        dark: {
          base: "#030306",
          surface: "#0A0A10",
          card: "rgba(18, 18, 28, 0.7)",
          glass: "rgba(255, 255, 255, 0.05)",
          border: "rgba(255, 255, 255, 0.1)",
        },
        yjhd: {
          pink: "#FF2E93",
          pinkHover: "#FF5DAA",
          neon: "#FF007F",
          gold: "#FBBF24",
          amber: "#F59E0B",
          purple: "#A855F7",
          electric: "#6366F1",
          white: "#FFFFFF",
          subtle: "#94A3B8",
        },
      },
      fontFamily: {
        bebas: ["var(--font-bebas)", "Bebas Neue", "sans-serif"],
        montserrat: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        caveat: ["var(--font-caveat)", "Caveat", "cursive"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
