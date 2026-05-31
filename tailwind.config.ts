import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core brand palette — luxury rose gold & obsidian
        rose: {
          50:  '#FFF0EC',
          100: '#FFE0D4',
          200: '#FFC4A8',
          300: '#FFA07A',
          400: '#E8846A',
          500: '#C9956C',
          600: '#A8734E',
          700: '#7D5238',
          800: '#52341F',
          900: '#2A1A0F',
        },
        champagne: {
          50:  '#FDFAF7',
          100: '#FAF5EE',
          200: '#F5EBD8',
          300: '#EED9BF',
          400: '#E5C8A0',
          500: '#D4AF85',
          600: '#B8916A',
          700: '#8F6F50',
          800: '#614B37',
          900: '#382B20',
        },
        obsidian: {
          50:  '#F2F2F2',
          100: '#E0E0E0',
          200: '#BDBDBD',
          300: '#9E9E9E',
          400: '#6B6B6B',
          500: '#3D3D3D',
          600: '#282828',
          700: '#1A1A1A',
          800: '#111111',
          900: '#080808',
        },
        blush: {
          50:  '#FEF5F5',
          100: '#FDEAEA',
          200: '#FAD0D0',
          300: '#F5AAAA',
          400: '#EE8080',
          500: '#E05C5C',
          600: '#C73D3D',
          700: '#A22D2D',
          800: '#7A2020',
          900: '#4D1313',
        },
        ivory: '#FAF7F4',
        'warm-white': '#FEFCFA',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      fontSize: {
        'display-2xl': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-xl':  ['3.75rem', { lineHeight: '1.1',  letterSpacing: '-0.025em' }],
        'display-lg':  ['3rem',    { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-md':  ['2.25rem', { lineHeight: '1.2',  letterSpacing: '-0.015em' }],
        'display-sm':  ['1.875rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '68': '17rem',
        '84': '21rem',
        '96': '24rem',
        '112': '28rem',
        '128': '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(0, 0, 0, 0.08)',
        'glass-md': '0 8px 40px rgba(0, 0, 0, 0.12)',
        'glass-lg': '0 16px 60px rgba(0, 0, 0, 0.16)',
        'glow': '0 0 40px rgba(201, 149, 108, 0.3)',
        'glow-sm': '0 0 20px rgba(201, 149, 108, 0.2)',
        'inner-glow': 'inset 0 0 30px rgba(201, 149, 108, 0.1)',
        'card': '0 2px 8px rgba(0,0,0,0.04), 0 8px 32px rgba(0,0,0,0.06)',
        'card-hover': '0 4px 16px rgba(0,0,0,0.06), 0 16px 48px rgba(0,0,0,0.1)',
        'luxury': '0 25px 60px -12px rgba(0, 0, 0, 0.35)',
      },
      backgroundImage: {
        'gradient-rose': 'linear-gradient(135deg, #C9956C 0%, #E8B4A0 50%, #C9956C 100%)',
        'gradient-obsidian': 'linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)',
        'gradient-luxury': 'linear-gradient(135deg, #0D0D0D 0%, #1A1A1A 40%, #2A1A0F 100%)',
        'gradient-champagne': 'linear-gradient(135deg, #FAF5EE 0%, #F5EBD8 50%, #FAF5EE 100%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-down': 'fadeDown 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.5s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.5s ease-out forwards',
        'scale-in': 'scaleIn 0.4s ease-out forwards',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeDown: {
          '0%': { opacity: '0', transform: 'translateY(-24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201, 149, 108, 0.2)' },
          '50%': { boxShadow: '0 0 50px rgba(201, 149, 108, 0.5)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
    require('@tailwindcss/aspect-ratio'),
  ],
};

export default config;
