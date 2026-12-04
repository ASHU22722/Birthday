/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        script: ['Dancing Script', 'cursive'],
      },
      colors: {
        ink: '#160b2b',
        blush: '#ffd1e8',
        rose: '#ff8ec2',
        lilac: '#c8a8ff',
        periwinkle: '#a6c1ff',
        butter: '#ffe3a3',
      },
      boxShadow: {
        glow: '0 0 40px rgba(255, 150, 205, 0.35)',
        card: '0 22px 60px rgba(15, 5, 40, 0.45)',
      },
      animation: {
        'float-slow': 'float-soft 7s ease-in-out infinite',
      },
      keyframes: {
        'float-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
