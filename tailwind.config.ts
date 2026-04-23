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
        // TOWA brand tokens
        towa: {
          ink: "#0a0a0a",
          white: "#fafaf8",
          gold: "#c9a84c",
          "gold-light": "#e8d5a3",
          indigo: "#1a1f3c",
          "indigo-deep": "#0d1024",
          vermilion: "#c0392b",
          "vermilion-dark": "#8b1a1a",
          sumi: "#1c1c1c",
          mist: "#f0ede8",
          "mist-dark": "#d9d4cc",
        },
      },
      fontFamily: {
        serif: ["Noto Serif JP", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["Noto Sans JP", "Inter", "system-ui", "sans-serif"],
        display: ["Cormorant Garamond", "Noto Serif JP", "serif"],
      },
      animation: {
        "ring-spin": "ringRotate 8s linear infinite",
        "fade-in": "fadeIn 1.2s ease-out forwards",
        "fade-up": "fadeUp 1s ease-out forwards",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
      },
      keyframes: {
        ringRotate: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
