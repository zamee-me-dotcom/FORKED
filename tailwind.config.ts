import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./hooks/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        panel: "#121826",
        panelSoft: "#182235",
        field: "#223047",
        cyan: "#38bdf8",
        amber: "#f5b642",
        green: "#4ade80",
        rose: "#fb7185"
      },
      boxShadow: {
        command: "0 18px 60px rgba(2, 8, 23, 0.32)"
      }
    }
  },
  plugins: []
};

export default config;
