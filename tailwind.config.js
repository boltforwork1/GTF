/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#5CA941',
          hover: '#4A8C33',
          50: '#F3FAEF',
          100: '#E4F4DA',
          200: '#C9E8B5',
          300: '#A6D98B',
          400: '#7CBB58',
          500: '#5CA941',
          600: '#4A8C33',
          700: '#3C6F2A',
          800: '#325923',
          900: '#2A4A1E',
        },
        charcoal: {
          DEFAULT: '#232323',
          50: '#F6F6F6',
          100: '#E7E7E7',
          200: '#D1D1D1',
          300: '#B0B0B0',
          400: '#888888',
          500: '#6D6D6D',
          600: '#5D5D5D',
          700: '#4F4F4F',
          800: '#333333',
          900: '#232323',
        },
        surface: '#F8FAFC',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Cairo', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'progress-fill': {
          from: { width: '0%' },
          to: { width: '100%' },
        },
      },
      animation: {
        'progress-fill': 'progress-fill linear forwards',
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(to right, rgba(18, 24, 14, 0.85), rgba(18, 24, 14, 0.45) 55%, rgba(18, 24, 14, 0.15))',
      },
    },
  },
  plugins: [],
};
