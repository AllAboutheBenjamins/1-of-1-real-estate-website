/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#000000",
        obsidian: "#0E0E0D",
        surface: "#161614",
        "surface-input": "#1E1D1A",
        "surface-glass": "rgba(22, 22, 20, 0.35)",
        "brand-blue": "#0032E5",
        "brand-blue-hover": "#0026B8",
        "accent-blue": "#194AFF",
        "badge-crimson": "#CA2100",
        ink: "#FFFFFF",
        ivory: "#F2EFE9",
        muted: "#A6A6A6",
        "muted-warm": "#B5AFA6",
        stone: "#7D7870",
        "border-card": "#6E6A63",
        "border-subtle": "rgba(166, 166, 166, 0.25)",
        "border-dashed": "rgba(166, 166, 166, 0.2)",
        sage: "#3F9B66"
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['"Inter"', '"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        footer: ['"Plus Jakarta Sans"', '"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      letterSpacing: {
        hero: "-0.017em",
        nav: "0.22em",
        wideplus: "0.24em",
        brand: "0.28em"
      },
      boxShadow: {
        editorial: "0 24px 60px -15px rgba(0, 0, 0, 0.75)",
        card: "0 16px 40px -10px rgba(0, 0, 0, 0.6)"
      }
    }
  },
  plugins: []
};
