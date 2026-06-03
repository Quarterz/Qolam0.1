import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        arabic: ["var(--font-arabic)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        ink: { DEFAULT: "#1a1a1f", muted: "#54545c" },
        paper: { DEFAULT: "#fbf9f4", elev: "#ffffff" },
        accent: { DEFAULT: "#0f766e", soft: "#5eead4" },
      },
    },
  },
  plugins: [],
};
export default config;
