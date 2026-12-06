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
        ink: "#0a0a0c",
        "ink-soft": "#131317",
        "ink-elevated": "#1a1a20",
        line: "#26262d",
        paper: "#f4f2ec",
        "paper-dim": "#9c9ca4",
        accent: {
          DEFAULT: "#e8a13a",
          soft: "#f4c477",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      maxWidth: {
        content: "72rem",
      },
      backgroundImage: {
        grid: "linear-gradient(to right, rgba(244,242,236,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,242,236,0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
export default config;
