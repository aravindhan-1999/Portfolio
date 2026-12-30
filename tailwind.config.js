import plugin from 'tailwindcss/plugin';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coral: {
          50: '#fef7f5',
          100: '#fdecea',
          200: '#fbddd9',
          300: '#f7c3ba',
          400: '#f19d8d',
          500: '#ff6b6b',
          600: '#e85a5a',
          700: '#d24545',
          800: '#b83838',
          900: '#9a3030',
        },
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 3s infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      },
      backdropBlur: {
        xs: '2px',
      },
      perspective: {
        '1000': '1000px',
      },
    },
  },
  plugins: [
    // Styles for screens without hover (phones, tablets)
    plugin(({ addVariant }) => addVariant('touch', '@media (hover: none)')),
  ],
};