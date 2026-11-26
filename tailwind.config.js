/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'obsidian': '#0D0D0F',
        'charcoal': '#16161A',
        'gold': '#D4AF37',
        'gold-light': '#F3E5AB',
        'gold-dark': '#9E7B1F',
        'ivory': '#F7F3EB',
        'warm-gray': '#B5AFA4',
      },
      fontFamily: {
        'display': ['"Cormorant Garamond"', 'serif'],
        'body': ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F3E5AB, #D4AF37, #9E7B1F)',
        'gold-sheen': 'linear-gradient(90deg, #F3E5AB, #D4AF37, #9E7B1F, #D4AF37, #F3E5AB)',
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(212, 175, 55, 0.25)',
        'gold-glow-sm': '0 0 10px rgba(212, 175, 55, 0.15)',
        'glass': '0 8px 32px rgba(0,0,0,0.4)',
      },
      backdropBlur: {
        'glass': '12px',
      },
      animation: {
        'shimmer': 'shimmer 2.5s infinite',
        'fadeIn': 'fadeIn 0.4s ease-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
