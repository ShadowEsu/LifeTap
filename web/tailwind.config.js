/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        lt: {
          bg: "#fafafa",
          panel: "#ffffff",
          panel2: "#f5f5f5",
          border: "#e8e8e8",
          "border-hi": "#d4d4d4",
          text: "#0a0a0a",
          dim: "#6a6a6a",
          faint: "#9a9a9a",
          accent: "#00d68f",
          "accent-dim": "rgba(0, 214, 143, 0.12)",
          danger: "#ff4757",
          amber: "#ffb547",
          info: "#737373",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,0.04), 0 0 0 1px rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [],
};
