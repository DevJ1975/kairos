/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.tsx', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0A',
        surface1: '#141414',
        surface2: '#1E1E1E',
        surface3: '#282828',
        border: '#2A2A2A',
        amber: {
          DEFAULT: '#F59E0B',
          light: '#FCD34D',
          dark: '#D97706',
        },
        teal: '#00B4D8',
        success: '#22C55E',
        error: '#EF4444',
      },
    },
  },
  plugins: [],
};
