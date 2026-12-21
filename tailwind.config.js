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
          50: '#FAF3E3',
          100: '#EFE2C8',
          200: '#E5CFA8',
          300: '#D4B486',
          400: '#A07058',
          500: '#7D4F3B',
          600: '#5C3729',
          700: '#42251B',
          800: '#2E1A14', // Tamarind Espresso (Desi Heritage Primary)
          900: '#22120E',
          950: '#160B08',
        },
        terracotta: {
          50: '#fdf2ee',
          100: '#fae0d6',
          200: '#f3beac',
          300: '#e89376',
          400: '#d76947',
          500: '#B84A2D', // Baked Sindoor Terracotta (Primary Accent)
          600: '#9B3B21',
          700: '#7D2F1A',
          800: '#632615',
        },
        sage: {
          50: '#f2f8f5',
          100: '#e0efe7',
          200: '#e2dac9',
          300: '#c7b89e',
          400: '#5fa382',
          500: '#2D6A4F', // Mehndi Verified Accent
          600: '#245640',
          700: '#1D4534',
          800: '#17372A',
          900: '#122B21',
        },
        sand: {
          50: '#FFFCF6',
          100: '#FAF3E3', // Warm Handloom Khadi Cream
          200: '#EFE2C8', // Sandalwood Beige
          300: '#D4B486', // Carved Sandstone Border
          400: '#C49F6E',
          500: '#9F7A4D',
        },
        gold: {
          50: '#fefaf0',
          100: '#fdf2d4',
          200: '#fbe2a6',
          300: '#E09F3E', // Haldi Mustard & Antique Brass
          400: '#C98A2B',
          500: '#A96E18',
          600: '#84520D',
        },
        charcoal: {
          DEFAULT: '#2E1A14',
          50: '#FAF3E3',
          100: '#EFE2C8',
          200: '#E2CFB0',
          300: '#C9B190',
          400: '#9E7D6A',
          500: '#7B5A49',
          600: '#5A3A2E',
          700: '#452A20',
          800: '#2E1A14',
          900: '#1E100C',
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
