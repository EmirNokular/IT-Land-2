/**
 * Tailwind CSS Konfiguration für die Lernplattform. 
 * Definiert eine Farbpalette, die den Avataren entspricht, und aktiviert Dark‑Mode über die Klasse `dark`.
 */
module.exports = {
  content: [
    './src/**/*.{ts,tsx,mdx}',
    './content/**/*.{mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#00C4FF',
        secondary: '#FF9F1C',
        accent: '#2EC4B6',
        danger: '#E71D36',
      },
    },
  },
  plugins: [],
};