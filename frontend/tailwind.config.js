/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff8f5',
          100: '#d7efe7',
          200: '#b2dfd2',
          300: '#81c7b4',
          400: '#56ab95',
          500: '#2f8d78',
          600: '#206f60',
          700: '#1c594d',
          800: '#1a473f',
          900: '#173c35'
        },
        ink: '#15212f',
        sand: '#f6f0e5'
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Noto Sans Devanagari', 'sans-serif']
      },
      boxShadow: {
        card: '0 18px 40px rgba(21, 33, 47, 0.08)'
      }
    }
  },
  plugins: []
};
