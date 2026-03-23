import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark surfaces (Hero, CTA sections)
        charcoal: {
          DEFAULT: "#0D0F12",
          900: "#0D0F12",
          800: "#13171E",
          700: "#1A2030",
          600: "#1E2530",
        },
        // Industrial amber accent
        amber: {
          DEFAULT: "#E8A020",
          600: "#E8A020",
          700: "#D4911A",
          100: "#FEF3DC",
          50:  "#FFFAF0",
        },
        // Steel blue (secondary accent)
        steel: {
          DEFAULT: "#3A6EA8",
          600: "#3A6EA8",
          700: "#2E5C8E",
          100: "#E8F0F8",
        },
        // Light backgrounds
        surface: {
          DEFAULT: "#F8F9FA",
          50: "#FFFFFF",
          100: "#F8F9FA",
          200: "#F1F3F5",
          300: "#E9ECEF",
        },
        // Text
        ink: {
          DEFAULT: "#1A1F2E",
          800: "#1A1F2E",
          600: "#3D4554",
          400: "#6B7585",
          200: "#8A95A3",
        },
      },
      fontFamily: {
        display: ["var(--font-dm-serif)", "Georgia", "serif"],
        body: ["var(--font-ibm-plex)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["4.5rem", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["3.5rem", { lineHeight: "1.1",  letterSpacing: "-0.015em" }],
        "display-md": ["2.5rem", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "display-sm": ["2rem",   { lineHeight: "1.2",  letterSpacing: "-0.01em" }],
      },
      maxWidth: {
        "8xl": "88rem",
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(0,0,0,0.06), 0 1px 2px -1px rgba(0,0,0,0.04)",
        "card-hover": "0 10px 30px -8px rgba(0,0,0,0.12), 0 4px 8px -4px rgba(0,0,0,0.06)",
        amber: "0 4px 24px -4px rgba(232, 160, 32, 0.35)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
