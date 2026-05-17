/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    screens: {
      'xs': '400px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        dakitos: {
          50:  '#fff8e6',
          100: '#ffefc1',
          200: '#ffe089',
          300: '#fcc94b',
          400: '#f5b724',
          500: '#e8a317',
          600: '#c98610',
          700: '#9c6610',
          800: '#7a4f12',
          900: '#5f3e10',
        },
        cream: {
          50: '#fffdf7',
          100: '#fdf6e3',
          200: '#f9ebc4',
        },
        venezuela: {
          yellow: '#FCD116',
          blue: '#00247D',
          red: '#CE1126',
        },
        ink: {
          900: '#1a1208',
          800: '#2a1d10',
          700: '#3b2a18',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Pacifico"', 'cursive'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'fade-in':   'fadeIn 1.2s ease-out forwards',
        'fade-up':   'fadeUp 1s ease-out forwards',
        'slow-pan':  'slowPan 25s ease-in-out infinite alternate',
        'shimmer':   'shimmer 4s ease-in-out infinite',
        'float':     'float 5s ease-in-out infinite',
        'float-lg':  'floatLg 7s ease-in-out infinite',
        'spin-slow': 'spin 25s linear infinite',
        'spin-rev':  'spinRev 30s linear infinite',
        'pulse-glow':'pulseGlow 3s ease-in-out infinite',
        'wiggle':    'wiggle 4s ease-in-out infinite',
        'bounce-slow':'bounceSlow 2.5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slowPan: {
          '0%':   { transform: 'scale(1.1) translate(-2%, -2%)' },
          '100%': { transform: 'scale(1.25) translate(2%, 2%)' },
        },
        shimmer: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%':      { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-25px)' },
        },
        floatLg: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0)' },
          '33%':      { transform: 'translateY(-30px) translateX(10px)' },
          '66%':      { transform: 'translateY(-15px) translateX(-10px)' },
        },
        spinRev: {
          'to': { transform: 'rotate(-360deg)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 40px -10px rgba(245,183,36,0.5)' },
          '50%':      { boxShadow: '0 0 80px -10px rgba(245,183,36,0.9)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%':      { transform: 'rotate(3deg)' },
        },
        bounceSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-15px)' },
        },
      },
      boxShadow: {
        'glow':    '0 0 60px -10px rgba(245, 183, 36, 0.6)',
        'glow-lg': '0 0 100px -10px rgba(245, 183, 36, 0.5)',
        'soft':    '0 10px 40px -10px rgba(26, 18, 8, 0.25)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':  'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gold-shimmer':    'linear-gradient(90deg, #c98610 0%, #f5b724 25%, #ffe089 50%, #f5b724 75%, #c98610 100%)',
        'hero-overlay':    'linear-gradient(180deg, rgba(26,18,8,0.6) 0%, rgba(26,18,8,0.3) 40%, rgba(26,18,8,0.9) 100%)',
      },
    },
  },
  plugins: [],
};
