import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#FFFDF5', // Cream
        foreground: '#000000', // Pure Black
        surface: '#FFFDF5',
        card: '#FFFDF5',
        'neo-accent': '#FF6B6B', // Hot Red
        'neo-secondary': '#FFD93D', // Vivid Yellow
        'neo-muted': '#C4B5FD', // Soft Violet
        'neo-yellow': '#FFD93D',
        'neo-pink': '#FF6B6B',
        'neo-blue': '#4ECDC4',
        'neo-purple': '#C4B5FD',
        'neo-green': '#A8E6CF',
        accent: '#FF6B6B', // Fallback
        accent2: '#FFD93D', // Fallback
        accent3: '#C4B5FD', // Fallback
        textPrimary: '#000000',
        textMuted: '#000000',
        border: '#000000',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Space Grotesk"', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        '9xl': '8rem',
        '10xl': '10rem',
        'sz-hero': ['clamp(4rem, 8vw, 7rem)', { lineHeight: '0.92', letterSpacing: '-0.06em' }],
        'sz-section-title': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'sz-body-text': ['18px', { lineHeight: '1.8', letterSpacing: '-0.01em' }],
        'sz-label-small': ['14px', { lineHeight: '1.5', letterSpacing: '0.2em' }],
        'counter-xl': ['120px', { lineHeight: '100px', letterSpacing: '-0.05em', fontWeight: '900' }],
        'counter-xl-mobile': ['64px', { lineHeight: '64px', letterSpacing: '-0.05em', fontWeight: '900' }]
      },
      boxShadow: {
        'neo-sm': '4px 4px 0px 0px #000',
        'neo-md': '8px 8px 0px 0px #000',
        'neo-lg': '12px 12px 0px 0px #000',
        'neo-xl': '16px 16px 0px 0px #000',
        // Fallbacks
        'glow-accent': '8px 8px 0px 0px #000',
        'glow-accent2': '8px 8px 0px 0px #000',
        'glow-accent3': '8px 8px 0px 0px #000'
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        shimmer: 'shimmer 2s linear infinite',
        'scroll-left': 'scrollLeft 30s linear infinite',
        'scroll-right': 'scrollRight 30s linear infinite',
        'spin-slow': 'spin-slow 10s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.5' }
        },
        shimmer: {
          from: { backgroundPosition: '200% 0' },
          to: { backgroundPosition: '-200% 0' }
        },
        scrollLeft: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        scrollRight: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' }
        }
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
} satisfies Config;
