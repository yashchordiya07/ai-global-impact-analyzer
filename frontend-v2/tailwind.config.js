/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        surface: {
          900: "#0a0b0f",
          800: "#0f1117",
          700: "#161820",
          600: "#1c1f2a",
          500: "#232736",
        },
        accent: {
          DEFAULT: "#4f8ef7",
          dim: "#2a4a8a",
          glow: "rgba(79,142,247,0.15)",
        },
        emerald: {
          glow: "rgba(52,211,153,0.12)",
        },
        amber: {
          glow: "rgba(251,191,36,0.12)",
        },
        rose: {
          glow: "rgba(251,113,133,0.12)",
        },
      },
      boxShadow: {
        "glow-accent": "0 0 24px rgba(79,142,247,0.18), 0 1px 3px rgba(0,0,0,0.5)",
        "glow-emerald": "0 0 20px rgba(52,211,153,0.14)",
        "glow-amber": "0 0 20px rgba(251,191,36,0.14)",
        card: "0 1px 1px rgba(0,0,0,0.4), 0 4px 16px rgba(0,0,0,0.3)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        "pulse-ring": {
          "0%, 100%": { opacity: 0.6, transform: "scale(1)" },
          "50%": { opacity: 1, transform: "scale(1.04)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.6s linear infinite",
        "pulse-ring": "pulse-ring 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
