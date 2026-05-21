import type { Config } from "tailwindcss";

const withAlpha = (varName: string) => `rgb(var(${varName}) / <alpha-value>)`;

const config: Config = {
  darkMode: ["class", "[data-theme='dark']"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Semantic tokens — theme-aware via CSS variables
        bg: withAlpha("--bg"),
        surface: withAlpha("--surface"),
        elev: withAlpha("--elev"),
        fg: withAlpha("--fg"),
        muted: withAlpha("--muted"),
        hairline: withAlpha("--hairline"),
        accent: withAlpha("--accent"),
        "inv-bg": withAlpha("--inv-bg"),
        "inv-fg": withAlpha("--inv-fg"),

        // Legacy tokens kept for hardcoded gradients on cover images
        ink: {
          DEFAULT: "#0b0a09",
          900: "#0b0a09",
          800: "#15130f",
          700: "#1d1a16",
          600: "#2a2520",
          500: "#3a342d",
        },
        bone: {
          DEFAULT: "#efe6d6",
          50: "#fbf7ee",
          100: "#f5ecda",
          200: "#efe6d6",
          300: "#e2d4ba",
          400: "#cdbb98",
        },
        ember: {
          DEFAULT: "#c9a063",
          50: "#f6eddc",
          100: "#e8d3a8",
          200: "#d8b885",
          300: "#c9a063",
          400: "#b48246",
          500: "#8c5a2a",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "ui-serif", "Georgia", "serif"],
        display: ["var(--font-instrument)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(4rem, 14vw, 18rem)", { lineHeight: "0.86", letterSpacing: "-0.04em" }],
        "display-lg": ["clamp(3rem, 9vw, 10rem)", { lineHeight: "0.92", letterSpacing: "-0.035em" }],
        "display-md": ["clamp(2.25rem, 6vw, 6rem)", { lineHeight: "0.96", letterSpacing: "-0.03em" }],
        "display-sm": ["clamp(1.75rem, 4vw, 3.75rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
        "eyebrow": ["0.72rem", { lineHeight: "1", letterSpacing: "0.28em" }],
      },
      letterSpacing: {
        widest2: "0.32em",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.65, 0.05, 0.36, 1)",
        soft: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        grain: {
          "0%, 100%": { transform: "translate(0,0)" },
          "10%": { transform: "translate(-5%,-5%)" },
          "20%": { transform: "translate(-10%,5%)" },
          "30%": { transform: "translate(5%,-10%)" },
          "40%": { transform: "translate(-5%,15%)" },
          "50%": { transform: "translate(-10%,5%)" },
          "60%": { transform: "translate(15%,0)" },
          "70%": { transform: "translate(0,10%)" },
          "80%": { transform: "translate(-15%,0)" },
          "90%": { transform: "translate(10%,5%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      animation: {
        grain: "grain 8s steps(10) infinite",
        marquee: "marquee 40s linear infinite",
        "marquee-slow": "marquee 80s linear infinite",
        blink: "blink 1.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
