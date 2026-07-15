import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1F3A",
          light: "#14284A",
          dark: "#071427",
        },
        paper: {
          DEFAULT: "#FFFFFF",
          muted: "#F4F6F8",
          line: "#E2E8F0",
        },
        ink: {
          DEFAULT: "#1B2430",
          muted: "#5B6472",
          faint: "#8A93A0",
        },
        gold: {
          DEFAULT: "#B08D4F",
          light: "#D8C08A",
          dark: "#8A6C36",
        },
        accent: {
          DEFAULT: "#2C5282",
          light: "#3D6BA8",
        },
        purchase: "#2F7D5A",
        sale: "#9B3B3B",
        exchange: "#8A6C36",
      },
      fontFamily: {
        display: ["var(--font-source-serif)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "seal-lines":
          "repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(11,31,58,0.05) 28px)",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,31,58,0.06), 0 1px 8px rgba(11,31,58,0.04)",
        stamp: "inset 0 0 0 1px rgba(176,141,79,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
