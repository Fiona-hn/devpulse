import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink) / <alpha-value>)",
        paper: "rgb(var(--paper) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-subtle":
          "rgb(var(--surface-subtle) / <alpha-value>)",
        inverse: "rgb(var(--inverse) / <alpha-value>)",
        "inverse-foreground":
          "rgb(var(--inverse-foreground) / <alpha-value>)",
        pulse: "#d9f95e",
        ember: "#ff7a59",
        sky: "#9cc7ff",
        lilac: "#c9b9f6",
        mint: "#a8e6cf",
      },
      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "PingFang SC",
          "Microsoft YaHei",
          "Noto Sans SC",
          "sans-serif",
        ],
        mono: [
          "var(--font-geist-mono)",
          "SFMono-Regular",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        card: "0 24px 48px -32px rgba(24, 25, 22, 0.32)",
      },
    },
  },
  plugins: [],
};
export default config;
