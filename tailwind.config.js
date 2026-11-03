/** Design tokens mirror the Figma variable collections "Colors" and "Spacing". */
module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "var(--color-brand-primary)",
          dark: "var(--color-brand-primary-dark)",
          tint: "var(--color-brand-tint)",
        },
        page: "var(--color-bg-page)",
        card: "var(--color-bg-card)",
        ink: {
          DEFAULT: "var(--color-text-primary)",
          muted: "var(--color-text-muted)",
          dark: "var(--color-bg-dark)",
        },
        line: "var(--color-border-subtle)",
      },
      borderRadius: { md: "12px", lg: "20px" },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
