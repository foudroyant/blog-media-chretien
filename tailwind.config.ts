import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F7F3EA",
        "paper-deep": "#EFE6D5",
        cream: "#FBF8F1",
        ink: "#14231B",
        "ink-soft": "#425147",
        forest: "#14523B",
        "forest-deep": "#0C3528",
        moss: "#5E7F63",
        amber: "#D9A441",
        "amber-soft": "#F2D08A",
        clay: "#A9543A",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      maxWidth: {
        "8xl": "88rem",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      letterSpacing: {
        tightest: "-0.05em",
      },
      boxShadow: {
        soft: "0 24px 70px -40px rgba(20, 35, 27, 0.45)",
        card: "0 1px 0 rgba(20, 35, 27, 0.06), 0 24px 55px -40px rgba(20, 35, 27, 0.45)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
