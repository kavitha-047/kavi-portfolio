import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        neonGreen: {
          DEFAULT: "#00FF66",
          dark: "#00CC52",
          light: "#33FF85",
          glow: "rgba(0, 255, 102, 0.15)",
          border: "rgba(0, 255, 102, 0.2)",
        },
        darkBg: {
          DEFAULT: "#000000",
          card: "#080808",
          elevated: "#121212",
          border: "rgba(255, 255, 255, 0.05)",
        }
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "var(--font-sans)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "var(--font-mono)", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "float-medium": "float 6s ease-in-out infinite",
        "marquee": "marquee 25s linear infinite",
        "scroll-indicator": "scrollIndicator 2s cubic-bezier(0.16, 1, 0.3, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-15px) rotate(3deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        scrollIndicator: {
          "0%": { transform: "translateY(0) scaleY(0)", transformOrigin: "top" },
          "50%": { transform: "translateY(0) scaleY(1)", transformOrigin: "top" },
          "50.1%": { transform: "translateY(0) scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "translateY(100%) scaleY(0)", transformOrigin: "bottom" },
        }
      },
      boxShadow: {
        "neon": "0 0 20px rgba(0, 255, 102, 0.25)",
        "neon-large": "0 0 40px rgba(0, 255, 102, 0.4)",
        "neon-border": "0 0 1px rgba(0, 255, 102, 0.5)",
      }
    },
  },
  plugins: [],
} satisfies Config;
