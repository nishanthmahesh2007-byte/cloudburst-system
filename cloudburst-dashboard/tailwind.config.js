/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3b82f6', // Blue
          dark: '#1e3a8a',    // Dark Blue
          light: '#60a5fa',
        },
        cyan: {
          DEFAULT: '#06b6d4',
        },
        danger: {
          DEFAULT: '#ef4444', // Red
        },
        warning: {
          DEFAULT: '#eab308', // Yellow
        },
        safe: {
          DEFAULT: '#22c55e', // Green
        },
        dark: {
          bg: '#0f172a',
          card: '#1e293b',
          text: '#f8fafc',
        },
        light: {
          bg: '#f8fafc',
          card: '#ffffff',
          text: '#0f172a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
