import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        abyss: {
          950: "#02060d",
          900: "#040b18",
          800: "#061327",
          700: "#0a1c3a",
        },
        deep: {
          900: "#031526",
          800: "#04263f",
          700: "#073554",
          500: "#0a4a72",
        },
        teal: {
          glow: "#5ee9ff",
          deep: "#0a3a4a",
        },
        sang: {
          900: "#3a0606",
          700: "#7a0e0e",
          500: "#c91414",
          400: "#ff3232",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Heebo", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "Heebo", "system-ui", "sans-serif"],
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        rise: {
          "0%": { transform: "translateY(0) scale(0.6)", opacity: "0" },
          "20%": { opacity: "0.7" },
          "100%": { transform: "translateY(-120vh) scale(1)", opacity: "0" },
        },
        sweep: {
          "0%": { transform: "translateX(-30%)", opacity: "0" },
          "50%": { opacity: "0.45" },
          "100%": { transform: "translateX(130%)", opacity: "0" },
        },
        flicker: {
          "0%, 100%": { opacity: "0.95" },
          "50%": { opacity: "0.6" },
        },
        lightning: {
          "0%, 88%, 100%": { opacity: "0" },
          "89%": { opacity: "1" },
          "90%": { opacity: "0.2" },
          "91%": { opacity: "1" },
          "93%": { opacity: "0" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.08)" },
        },
        ripple: {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(2.4)", opacity: "0" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        wave: {
          "0%": { transform: "translateX(0) translateY(0)" },
          "50%": { transform: "translateX(-25%) translateY(-4px)" },
          "100%": { transform: "translateX(-50%) translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseGlow: {
          "0%, 100%": { filter: "drop-shadow(0 0 12px rgba(94,233,255,0.35))" },
          "50%": { filter: "drop-shadow(0 0 28px rgba(94,233,255,0.85))" },
        },
      },
      animation: {
        floaty: "floaty 7s ease-in-out infinite",
        sweep: "sweep 22s linear infinite",
        flicker: "flicker 4s ease-in-out infinite",
        ripple: "ripple 1.6s ease-out infinite",
        spinSlow: "spinSlow 60s linear infinite",
        wave: "wave 14s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        pulseGlow: "pulseGlow 3.5s ease-in-out infinite",
        lightning: "lightning 10s ease-in-out infinite",
        glowPulse: "glowPulse 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
