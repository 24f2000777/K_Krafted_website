/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Fresh Palette - NO PURPLE!
        rose: {
          50: '#FFF5F7',
          100: '#FED7E2',
          200: '#FBB6CE',
          300: '#F687B3',
          400: '#F06595',
          500: '#E74C7C',
          600: '#BE185D',
          700: '#9F1239',
        },
        peach: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDB968',
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
        },
        sage: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          300: '#86EFAC',
          400: '#4ADE80',
          500: '#22C55E',
          600: '#16A34A',
          700: '#15803D',
          800: '#166534',
          900: '#14532D',
        },
        cream: {
          50: '#FAFAF9',
          100: '#F5F5F4',
          200: '#E7E5E4',
        },
        sand: {
          50: '#FAFAF9',
          100: '#F5F1ED',
          200: '#EBE3DB',
          300: '#D4C5B3',
        },
      },
      fontFamily: {
        display: ['Lora', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
