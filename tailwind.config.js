/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Couleurs de la maquette Figma « Monster Dex »
      colors: {
        ink: "#120f0b",
        gold: "#e0b252",
        parchment: {
          DEFAULT: "#efe6d2",
          strong: "#fff6e4",
          title: "#fff3da",
          soft: "#dcd1ba",
          muted: "#b3a68c",
          line: "#fff0d2",
        },
        element: { fire: "#f0642e", water: "#3d93e8", thunder: "#f5c531", ice: "#8fdcf0", dragon: "#a673f0" },
      },
    },
  },
  plugins: [],
};
