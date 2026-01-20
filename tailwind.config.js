/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"], // Police propre et lisible
      },
      colors: {
        shifters: {
          dark: "#1e293b", // Gris ardoise foncé (pour le texte principal et header)
          primary: "#10b981", // Vert émeraude (Action, validation)
          secondary: "#3b82f6", // Bleu (Information)
          light: "#f8fafc", // Fond très clair (pour la lisibilité)
        },
      },
    },
  },
  plugins: [],
};
