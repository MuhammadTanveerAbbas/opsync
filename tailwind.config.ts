import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#fcfcfd",
        "paper-raised": "#ffffff",
        ink: "#1c2024",
        muted: "#60646c",
        faint: "#6e7178",
        line: "#e8e8ec",
        "line-strong": "#cdced6",
        night: "#111113",
        "night-ink": "#edeef0",
        "night-muted": "#a9adb6",
        "night-line": "#363a3f",
        "danger-dark": "#f0a48f",
      },
      fontFamily: {
        sans: [
          "Geist",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        serif: ["Source Serif 4", "Iowan Old Style", "Georgia", "serif"],
        mono: [
          "Geist Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      maxWidth: {
        page: "1320px",
      },
    },
  },
  plugins: [],
};
export default config;
