/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 🎨 Beige & White Luxury Palette
        cream: "#fbf9f5",         // Base warm ivory background
        sand: "#f3ede2",          // Secondary section sand canvas
        paper: "#e9e1d3",         // Subtle border and muted background
        porcelain: "#ffffff",     // Clean card background
        ink: {
          DEFAULT: "#1c1917",     // Deep warm charcoal text
          muted: "#57534e",       // Muted secondary text
          subtle: "#78716c",      // Subtle captions/labels
        },
        terracotta: {
          DEFAULT: "#b91c1c",     // Deep crimson terracotta primary accent
          hover: "#991b1b",
          light: "#fef2f2",
        },
        cobalt: {
          DEFAULT: "#1e3a8a",     // Deep navy/cobalt secondary accent
          light: "#eff6ff",
        },
        amber: {
          accent: "#d97706",
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "Inter", "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
      boxShadow: {
        'soft-card': '0 10px 30px -10px rgba(28, 25, 23, 0.07), 0 4px 6px -2px rgba(28, 25, 23, 0.03)',
        'hover-card': '0 20px 40px -15px rgba(28, 25, 23, 0.12), 0 8px 12px -4px rgba(28, 25, 23, 0.05)',
        'floating': '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
      },
    },
  },
  plugins: [],
};
