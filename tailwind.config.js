/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', '"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        navy: {
          950: '#0B1B2B',
          900: '#0F243A',
          800: '#162E48',
          700: '#1E3A5F',
          600: '#2B4C74',
        },
        gold: {
          DEFAULT: '#E5A93C',
          light: '#FDE68A',
          dark: '#D97706',
          warm: '#F59E0B',
        },
        cream: '#FAF8F5',
        ivory: '#F4EFEA',
        warm: '#EDE5D8',
        ink: '#0B1B2B',
        charcoal: '#1E293B',
        sienna: '#8B5E3C',
        sage: '#4D6B53',
        mist: '#94A3B8',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-10px) rotate(0.5deg)' },
          '66%': { transform: 'translateY(-5px) rotate(-0.5deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
