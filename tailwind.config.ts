import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // IgniteIQ Brand Palette
        brand: {
          slate: {
            900: "#1E293B", // Primary text, logo "Ignite"
            100: "#F1F5F9", // Secondary backgrounds
          },
          red: {
            500: "#EF4444", // CTAs, accents, logo "IQ"
          },
          background: "#FAF9F7", // Page backgrounds
          hero: "#172033", // Dark sections, hero
          blue: "#3B82F6", // Links, highlights
          muted: "#64748B", // Secondary text
          border: "#E2E8F0", // Borders, dividers
        },
      },
      fontFamily: {
        inter: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        // IgniteIQ Type Scale
        eyebrow: ["0.875rem", { lineHeight: "1.25rem", letterSpacing: "0.1em", fontWeight: "500" }],
        h1: ["clamp(3rem, 5vw, 4rem)", { lineHeight: "1.08", fontWeight: "700", letterSpacing: "-0.03em" }],
        h2: ["clamp(2.25rem, 4vw, 3rem)", { lineHeight: "1.12", fontWeight: "700", letterSpacing: "-0.02em" }],
        h3: ["clamp(1.5rem, 3vw, 1.875rem)", { lineHeight: "1.25", fontWeight: "600" }],
        h4: ["1.25rem", { lineHeight: "1.4", fontWeight: "600" }],
      },
      borderRadius: {
        DEFAULT: "0.5rem", // 8px - cards
        button: "0.375rem", // 6px - buttons
        pill: "9999px", // Pills/tags
      },
      spacing: {
        section: "6rem", // 96px - section padding
      },
      maxWidth: {
        container: "72rem", // max-w-6xl content
        page: "80rem", // max-w-7xl outer
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-up": "slideUp 0.5s ease-out forwards",
        "score-fill": "scoreFill 1.5s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scoreFill: {
          "0%": { strokeDashoffset: "var(--circumference)" },
          "100%": { strokeDashoffset: "var(--target-offset)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
