import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "SF Pro Text",
          "Segoe UI",
          "sans-serif"
        ]
      },
      boxShadow: {
        "soft-card": "0 24px 80px rgba(0, 0, 0, 0.12)",
        "soft-dark": "0 28px 90px rgba(0, 0, 0, 0.42)"
      }
    }
  },
  plugins: []
};

export default config;
