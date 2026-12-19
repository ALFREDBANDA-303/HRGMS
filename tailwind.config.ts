import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1e3a5f",
          50: "#f0f4f8",
          100: "#d9e4ef",
          200: "#b3c9df",
          300: "#86a8c9",
          400: "#5a86b0",
          500: "#3a6690",
          600: "#2c5278",
          700: "#1e3a5f",
          800: "#172d4a",
          900: "#112238",
        },
        slateblue: {
          DEFAULT: "#475569",
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
        brand: {
          primary: "#1e3a5f",
          secondary: "#475569",
          bg: "#f5f7fa",
          surface: "#ffffff",
          success: "#16a34a",
          warning: "#d97706",
          danger: "#dc2626",
          text: "#1f2937",
          muted: "#6b7280",
        },
      },
      fontFamily: {
        sans: ["Inter", "Roboto", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(0,0,0,0.06), 0 1px 2px -1px rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [],
};
export default config;
