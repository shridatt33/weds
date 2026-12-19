/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FFFDFB',
        blush: {
          50: '#FFF8FA',
          100: '#FDF0F5',
          200: '#F9DCE8',
          300: '#F2BFD3',
          400: '#E698B6',
          500: '#D46E96',
        },
        rose: {
          silk: '#C85A82',
          deep: '#A33862',
          plum: '#7D1E4B',
        },
        gold: {
          pale: '#F3E5C3',
          champagne: '#D4B26F',
          antique: '#B58D44',
          deep: '#8C6929',
        },
        ink: {
          DEFAULT: '#3B222D',
          muted: '#6E4C5B',
          soft: '#967484',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        royal: ['"Cinzel Decorative"', '"Playfair Display"', 'serif'],
        script: ['"Great Vibes"', '"Cormorant Garamond"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 24px 60px -18px rgba(125, 30, 75, 0.14), 0 8px 20px -8px rgba(201, 164, 92, 0.16)',
        goldGlow: '0 10px 34px -8px rgba(201, 164, 92, 0.42)',
        card: '0 18px 48px -20px rgba(59, 34, 45, 0.12), 0 0 0 1px rgba(212, 178, 111, 0.22)',
      },
      backgroundImage: {
        'gold-shimmer':
          'linear-gradient(120deg, #B58D44 0%, #EBD7A7 30%, #C9A45C 55%, #F3E5C3 78%, #A8803B 100%)',
        'petal-wash':
          'radial-gradient(ellipse at 20% 20%, rgba(249, 220, 232, 0.55) 0%, transparent 55%), radial-gradient(ellipse at 80% 10%, rgba(243, 229, 195, 0.4) 0%, transparent 50%), radial-gradient(ellipse at 50% 90%, rgba(253, 240, 245, 0.75) 0%, transparent 60%)',
      },
    },
  },
  plugins: [],
};
