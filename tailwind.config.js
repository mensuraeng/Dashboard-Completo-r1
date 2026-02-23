/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // MIA Engenharia Color Palette
        mia: {
          dark: '#111111',      // Preto grafite
          light: '#E6E2DC',     // Off-white sofisticado
          gold: '#C6A95E',      // Dourado discreto
          red: '#7A1E1E',       // Vermelho profundo
          surface: '#1a1a1a',   // Darker surface for cards
        },
        // Status colors
        status: {
          success: '#4F7E5E',   // Verde discreto
          warning: '#D4A574',   // Alerta suave
          critical: '#7A1E1E',  // Vermelho crítico
          info: '#5B7A99',      // Azul suave
        },
      },
    },
  },
  plugins: [],
}
