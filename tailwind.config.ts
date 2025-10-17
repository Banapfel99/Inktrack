import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        lorcana: {
          primary: "#1e3a8a",
          secondary: "#3b82f6",
          accent: "#fbbf24",
          dark: "#1f2937",
        },
      },
    },
  },
  plugins: [],
};
export default config;
