/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef4ff',
          100: '#d9e6ff',
          200: '#bcd4ff',
          300: '#8db8ff',
          400: '#5890ff',
          500: '#2f6bf6',
          600: '#1a4fd8',
          700: '#133eb0',
          800: '#0f3088',
          900: '#0c2463',
          950: '#07153b',
        },
        saffron: {
          50: '#fff8ec',
          100: '#ffefd4',
          200: '#ffdca8',
          300: '#ffc270',
          400: '#ff9d36',
          500: '#f97316',
          600: '#e05a0b',
          700: '#b8420b',
          800: '#923510',
          900: '#762e11',
        },
        sevaGreen: {
          50: '#edfbf2',
          100: '#d3f5e0',
          200: '#aaeac5',
          300: '#73d8a1',
          400: '#3abe7a',
          500: '#169f5c',
          600: '#0c8048',
          700: '#0a653b',
          800: '#0a5131',
          900: '#084229',
        },
      },
      fontFamily: {
        sans: ['"Poppins"', '"Noto Sans Kannada"', 'system-ui', '-apple-system', 'sans-serif'],
        kannada: ['"Noto Sans Kannada"', '"Poppins"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(12, 36, 99, 0.14)',
        card: '0 4px 20px -6px rgba(12, 36, 99, 0.10)',
        lift: '0 18px 40px -16px rgba(12, 36, 99, 0.22)',
      },
    },
  },
  plugins: [],
};
