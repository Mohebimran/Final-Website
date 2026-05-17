/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Premium wellness palette: warm sand, sage, deep forest, soft cream
      colors: {
        cream: {
          50:  "#FDFBF7",
          100: "#F8F4ED",
          200: "#F0E9DC",
          300: "#E5D9C3",
        },
        sand: {
          100: "#EFE8DA",
          200: "#DDD0B8",
          300: "#C2AF8C",
          400: "#A18C66",
        },
        sage: {
          100: "#E5EAE0",
          200: "#C7D2BE",
          300: "#9DAE91",
          400: "#74876B",
          500: "#556951",
          600: "#3F4F3D",
        },
        forest: {
          700: "#2E3B2E",
          800: "#222C22",
          900: "#1A211A",
        },
        clay: {
          400: "#B98E6E",
          500: "#9C7253",
          600: "#7E5A41",
        },
      },
      fontFamily: {
        // Distinctive serif for display + clean sans for body
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.25em",
      },
      animation: {
        "fade-up": "fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fadeIn 1.2s ease-out both",
        "slow-zoom": "slowZoom 18s ease-out both",
        "shimmer-line": "shimmerLine 2.4s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slowZoom: {
          "0%": { transform: "scale(1.08)" },
          "100%": { transform: "scale(1)" },
        },
        shimmerLine: {
          "0%, 100%": { transform: "scaleX(0.8)", opacity: "0.6" },
          "50%": { transform: "scaleX(1)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
