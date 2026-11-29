/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{njk,html,js}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        /* ── Semantic palette (see website/DESIGN.md §3) ──────────
         * Backed by CSS variables in main.css so light/dark switch
         * without duplicating class names. `<alpha-value>` keeps
         * opacity modifiers (bg-canvas/85) working. */
        canvas: "rgb(var(--c-canvas) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        "surface-muted": "rgb(var(--c-surface-muted) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        "ink-soft": "rgb(var(--c-ink-soft) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        faint: "rgb(var(--c-faint) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        "line-strong": "rgb(var(--c-line-strong) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--c-accent) / <alpha-value>)",
          strong: "rgb(var(--c-accent-strong) / <alpha-value>)",
          soft: "rgb(var(--c-accent-soft) / <alpha-value>)",
        },

        /* ── Warm remap of Tailwind's cool `slate` scale ──────────
         * Legacy templates use slate-*; remapping here applies the
         * paper palette globally without touching every page. */
        slate: {
          50: "#FAF8F3",
          100: "#F3EFE7",
          200: "#E6E0D5",
          300: "#D2CBBD",
          400: "#ADA595",
          500: "#8A8273",
          600: "#6E6759",
          700: "#565043",
          800: "#403B32",
          900: "#2C2822",
          950: "#1D1A16",
        },

        /* ── Muted clay remap of the old saturated po33 orange ────
         * 600 is the light-mode link colour; 400 the dark-mode one. */
        po33: {
          50: "#FBF3ED",
          100: "#F3E5DA",
          200: "#E7CDBB",
          300: "#D6AC91",
          400: "#CB8D6E",
          500: "#BA7250",
          600: "#A04A2E",
          700: "#833A22",
          800: "#67301D",
          900: "#482215",
          950: "#2B150C",
        },

        /* Code/terminal surfaces (warm charcoal in both themes). */
        code: {
          bg: "#26231E",
          ink: "#E8E3D9",
          line: "#3A362F",
        },
      },

      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        serif: [
          "ui-serif",
          "Iowan Old Style",
          "Palatino Linotype",
          "Palatino",
          "Georgia",
          "Cambria",
          "Times New Roman",
          "serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },

      borderRadius: {
        sm: "0.25rem", /* 4px  — badges, keycaps */
        DEFAULT: "0.375rem", /* 6px  — controls */
        md: "0.375rem",
        lg: "0.5rem", /* 8px  — cards */
        xl: "0.75rem", /* 12px — large surfaces */
        "2xl": "1rem",
      },

      boxShadow: {
        sm: "0 1px 2px rgb(31 30 27 / 0.04)",
        md: "0 8px 24px -18px rgb(31 30 27 / 0.18)",
        lg: "0 18px 48px -28px rgb(31 30 27 / 0.22)",
      },

      transitionDuration: {
        DEFAULT: "250ms",
        200: "200ms",
        250: "250ms",
        300: "300ms",
        400: "400ms",
        700: "700ms",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      },

      keyframes: {
        reveal: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fade: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        reveal: "reveal 700ms cubic-bezier(0.22, 0.61, 0.36, 1) both",
        fade: "fade 300ms cubic-bezier(0.22, 0.61, 0.36, 1) both",
      },

      maxWidth: {
        measure: "68ch",
      },
    },
  },
  plugins: [],
};
