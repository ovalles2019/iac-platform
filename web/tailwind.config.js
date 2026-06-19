/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#FAF7F2",
          muted: "#F0EBE3",
          deep: "#E8E0D5",
        },
        surface: {
          DEFAULT: "#FFFCF7",
          raised: "#FFFFFF",
        },
        ink: {
          DEFAULT: "#2A2520",
          soft: "#4A4541",
          muted: "#7A7268",
          faint: "#A69E94",
        },
        accent: {
          DEFAULT: "#C17B57",
          hover: "#A86544",
          light: "#E8D4C8",
          wash: "#F5EBE4",
        },
        sage: {
          DEFAULT: "#8B9A7C",
          light: "#D4DDD0",
          wash: "#EEF2EB",
        },
        espresso: {
          DEFAULT: "#3A342E",
          light: "#524A42",
        },
        status: {
          healthy: "#6B8F71",
          warning: "#C4A35A",
          idle: "#A69E94",
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Source Sans 3"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 20px -4px rgba(42, 37, 32, 0.08)",
        card: "0 4px 24px -6px rgba(42, 37, 32, 0.1)",
        elevated: "0 12px 40px -12px rgba(42, 37, 32, 0.15)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-up": "slideUp 0.5s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
