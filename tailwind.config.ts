import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        card: "var(--card)",
        text: "var(--text)",
        muted: "var(--muted)",
        primary: "var(--primary)",
        secondary: "var(--secondary)",
        accent: "var(--accent)",
        border: "var(--border)",
        pill: "var(--pill)",
      },
      borderRadius: { card: "16px", modal: "24px" },
      boxShadow: { glow: "0 0 20px rgba(0,255,156,0.25)", soft: "0 2px 10px rgba(0,0,0,0.25)" },
    },
    container: { center: true, padding: "24px" },
  },
  plugins: [],
};
export default config;
