/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        sand: {
          50: '#faf8f5', 100: '#f4f0ea', 200: '#e8e0d3', 300: '#d6c8b3',
          400: '#bfa98a', 500: '#a38866', 600: '#856b4f', 700: '#6a5640',
          800: '#4d3f30', 900: '#332a20', 950: '#1f1812',
        },
        clay: {
          50: '#fdf6f3', 100: '#fae8e1', 200: '#f4cfc2', 300: '#ebab94',
          400: '#dd8060', 500: '#c9613e', 600: '#b04d2e', 700: '#8f3d25',
          800: '#723322', 900: '#5c2c20',
        },
        sage: {
          50: '#f5f7f4', 100: '#e8ece7', 200: '#cdd7c8', 300: '#a7baa0',
          400: '#7e9874', 500: '#5e7a55', 600: '#496140', 700: '#3a4e34',
          800: '#2e3e2b', 900: '#1f2b1d',
        },
        ink: {
          50: '#f7f7f6', 100: '#ededeb', 200: '#dcdcd9', 300: '#c2c2bd',
          400: '#9d9d96', 500: '#7d7d75', 600: '#64645e', 700: '#52524e',
          800: '#3f3f3c', 900: '#2a2a28', 950: '#1a1a18',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
        'fade-in': 'fadeIn 0.5s ease-out both',
        'slide-in': 'slideIn 0.3s ease-out both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
