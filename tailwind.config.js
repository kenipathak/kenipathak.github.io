/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#f5f7fc", // page background
        panel: "#ffffff", // cards
        line: "#dfe3ee", // borders
        mute: "#545c74", // secondary text
        text: "#151a2d", // main text
        blue: "#2563eb",
        violet: "#7c3aed",
        cyan: "#0e7490",
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
        display: ["Sora", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
