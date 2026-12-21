/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#fbf3f5',
          100: '#f5e2e6',
          200: '#eac4cd',
          300: '#d899a8',
          400: '#bd657b',
          500: '#9e3e57',
          600: '#7f2a41',
          700: '#5b1e2f',
          800: '#36151E', // Deep Roasted Plum-Burgundy (Primary)
          900: '#260E15',
          950: '#18070C',
        },
        terracotta: {
          50: '#fdf4ed',
          100: '#fae5d3',
          200: '#f4c7a5',
          300: '#eda36d',
          400: '#e48341',
          500: '#E0662E', // Burnt Marigold / Coral CTA Accent
          600: '#C85522',
          700: '#9B4214',
          800: '#7C3515',
        },
        sage: {
          50: '#f2f8f5',
          100: '#e0efe7',
          200: '#c3dfd0',
          300: '#96c5ad',
          400: '#5fa382',
          500: '#2D6A4F', // Forest-Sage Verified Accent
          600: '#245640',
          700: '#1D4534',
          800: '#17372A',
          900: '#122B21',
        },
        sand: {
          50: '#FFFFFF',
          100: '#FAF4EA', // Warm Sandalwood Ivory (Canvas)
          200: '#F1E6D6',
          300: '#E2D0B9',
          400: '#CBB295',
          500: '#B09271',
        },
        gold: {
          50: '#fefaf0',
          100: '#fdf2d4',
          200: '#fbe2a6',
          300: '#F2B138', // Warm Saffron Gold
          400: '#E29B1E',
          500: '#C57F11',
          600: '#9C5E0B',
        },
        charcoal: {
          DEFAULT: '#2B1118',
          50: '#f8f5f6',
          100: '#eee7e9',
          200: '#dacecf',
          300: '#bdabaf',
          400: '#967d83',
          500: '#745960',
          600: '#5c4249',
          700: '#493138',
          800: '#36151E',
          900: '#220B12',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        editorial: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'soft': '0 2px 12px -2px rgba(54, 21, 30, 0.06)',
        'premium': '0 14px 36px -8px rgba(54, 21, 30, 0.14)',
        'glow': '0 8px 24px -4px rgba(217, 107, 39, 0.30)',
      }
    },
  },
  plugins: [],
}
