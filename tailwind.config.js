/** @type {import('tailwindcss').Config} */
const v = (name) => `var(--${name})`;
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        page: v("page"),
        panel: v("panel"),
        line: { DEFAULT: v("line"), strong: v("line-strong") },
        ink: v("ink"),
        muted: v("muted"),
        faint: v("faint"),
        front: v("front"),
        brand: { 50: v("brand-50"), 100: v("brand-100"), 600: v("brand-600"), 700: v("brand-700"), 800: v("brand-800") },
        good: { DEFAULT: v("good"), soft: v("good-soft") },
        warn: { DEFAULT: v("warn"), soft: v("warn-soft") },
        bad: { DEFAULT: v("bad"), soft: v("bad-soft") },
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque Variable"', "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
        serif: ['"Literata Variable"', "Georgia", "Cambria", "serif"],
      },
    },
  },
  plugins: [],
};
