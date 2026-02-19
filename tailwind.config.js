
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        neutral: {
          50: '#F8F7F5', // Main canvas
          100: '#F0EFE9',
          200: '#E1E0DA',
          800: '#2D2D2D', // Body text
          900: '#1C1C1E', // Headlines
        },
        brand: {
          pink: '#E91E8C',
          light: '#FF6EC7',
          panel: '#FDF0F7',
          panelDark: '#FAE8F5',
        },
        dark: {
          bg: '#111111',
          surface: '#1A1A1A',
        }
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #E91E8C 0%, #FF6EC7 100%)',
        'gradient-brand-hover': 'linear-gradient(135deg, #D81B82 0%, #F06292 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
