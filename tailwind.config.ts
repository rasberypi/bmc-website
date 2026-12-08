import type { Config } from "tailwindcss";

/**
 * Brand palette
 * - navy:  deep, trustworthy base (backgrounds, headings)
 * - teal:  primary brand colour (buttons, highlights, icons)
 * - coral: warm accent used sparingly (badges, emphasis, hover states)
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        navy: {
          50: "#EEF3FA",
          100: "#D6E1F1",
          200: "#A9BEDF",
          300: "#7393C4",
          400: "#4A6CA6",
          500: "#2F4F86",
          600: "#213C6B",
          700: "#182E54",
          800: "#10223F",
          900: "#0A1A31",
          950: "#06111F",
        },
        teal: {
          50: "#E8FBF8",
          100: "#C6F4EC",
          200: "#8FE8DA",
          300: "#55D6C4",
          400: "#22C0AC",
          500: "#0EA594",
          600: "#09857A",
          700: "#0B6A62",
          800: "#0D544F",
          900: "#0E4642",
        },
        coral: {
          50: "#FFF3EE",
          100: "#FFE3D6",
          200: "#FFC3A8",
          300: "#FF9C72",
          400: "#FF7A45",
          500: "#F25C22",
          600: "#D24515",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(10, 26, 49, 0.18)",
        card: "0 1px 2px rgba(10, 26, 49, 0.04), 0 8px 24px -8px rgba(10, 26, 49, 0.12)",
        lift: "0 24px 48px -16px rgba(10, 26, 49, 0.28)",
        glow: "0 10px 30px -8px rgba(14, 165, 148, 0.55)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        "ping-slow": {
          "0%": { transform: "scale(1)", opacity: "0.7" },
          "100%": { transform: "scale(2.6)", opacity: "0" },
        },
      },
      animation: {
        // Client-logo strip (uses the `marquee` keyframes defined in globals.css)
        logos: "marquee 36s linear infinite",
        // Top-bar phrase ticker (same `marquee` keyframes)
        ticker: "marquee 40s linear infinite",
        "ping-slow": "ping-slow 2.4s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
