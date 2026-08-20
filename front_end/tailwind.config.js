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
        brand: {
          50: '#fff1eb',
          100: '#ffe4d9',
          200: '#f7c0ad',
          300: '#ee987b',
          400: '#e27d5d',
          500: '#d46a45',
          600: '#bd5636',
          700: '#9f452c',
          800: '#843b29',
          900: '#6e3326',
          950: '#4a241c',
        },
        slate: {
          850: '#f1ece3',
          900: '#fffdf8',
          950: '#f4f1eb',
        }
      },
      fontFamily: {
        sans: ['Manrope', 'Avenir Next', 'Segoe UI', 'sans-serif'],
        mono: ['DM Mono', 'Consolas', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'pulse-subtle': 'pulseSubtle 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        }
      }
    },
  },
  plugins: [],
}
