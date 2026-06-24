const path = require("node:path");

// content 글롭을 설정 파일 기준 절대경로로 고정.
// (부모 폴더에 다른 프로젝트가 있어 cwd가 달라져도 항상 src를 스캔)
const src = path.join(__dirname, "src");

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    path.join(src, "app/**/*.{js,ts,jsx,tsx,mdx}"),
    path.join(src, "components/**/*.{js,ts,jsx,tsx,mdx}"),
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Pretendard",
          "Pretendard Variable",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "Segoe UI",
          "sans-serif",
        ],
      },
      colors: {
        // SugarNope 브랜드 컬러
        brand: {
          DEFAULT: "#B8483B", // Primary
          dark: "#963A30", // Primary Dark
          soft: "#C95A4C",
        },
        accent: {
          DEFAULT: "#C4943A", // Accent (gold)
        },
        ink: "#1A1A2E",
        cream: "#FAEAE8",
      },
    },
  },
  plugins: [],
};
