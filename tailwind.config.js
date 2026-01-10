
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./index.tsx",
    "./App.tsx",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./services/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      },
      colors: {
        slate: {
          850: '#1e293b',
          950: '#020617',
        }
      },
      boxShadow: {
        'premium': '0 25px 50px -12px rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
}
