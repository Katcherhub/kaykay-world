import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        pink:     '#FF3D7F',
        coral:    '#FF6B6B',
        peach:    '#FFB347',
        gold:     '#FFD700',
        mint:     '#00D68F',
        sky:      '#00C9FF',
        lavender: '#B388FF',
        cream:    '#FFFAF4',
        dark:     '#1A1A2E',
      },
      fontFamily: {
        display: ['"Fredoka One"', 'cursive'],
        body:    ['"Nunito"', 'sans-serif'],
      },
      fontSize: {
        // Minimum visible text is 18px — nothing smaller
        'xs':  ['1.125rem', { lineHeight: '1.6' }],  // 18px (overrides Tailwind xs)
        'sm':  ['1.125rem', { lineHeight: '1.6' }],  // 18px
        'base':['1.25rem',  { lineHeight: '1.7' }],  // 20px
        'lg':  ['1.375rem', { lineHeight: '1.6' }],  // 22px
        'xl':  ['1.5rem',   { lineHeight: '1.5' }],  // 24px
        '2xl': ['1.875rem', { lineHeight: '1.4' }],  // 30px
        '3xl': ['2.25rem',  { lineHeight: '1.3' }],  // 36px
        '4xl': ['2.75rem',  { lineHeight: '1.2' }],  // 44px
        '5xl': ['3.5rem',   { lineHeight: '1.1' }],  // 56px
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'bounce-soft': 'bounce-soft 0.6s ease-in-out',
        'pulse-ring':  'pulse-ring 1.5s ease-out infinite',
        'shimmer':     'shimmer 2s linear infinite',
      },
      keyframes: {
        'bounce-soft': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%':       { transform: 'scale(1.15)' },
        },
        'pulse-ring': {
          '0%':   { boxShadow: '0 0 0 0 rgba(255, 61, 127, 0.4)' },
          '70%':  { boxShadow: '0 0 0 12px rgba(255, 61, 127, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(255, 61, 127, 0)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
