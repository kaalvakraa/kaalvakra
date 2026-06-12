/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#06040e',
        'kv-black': '#060608',
        'kv-red': '#8b1a1a',
        'kv-red2': '#c0392b',
        redglow: '#e84118',
        'kv-blue': '#0d1f3c',
        blue2: '#1a3a6e',
        blueglow: '#3b6cf7',
        'kv-purple': '#3a0a5e',
        purpleglow: '#8b3aff',
        'kv-gold': '#c9a84c',
        goldl: '#e8d5a3',
        goldd: '#7a5a18',
        'kv-white': '#f0ece4',
        cream: '#d4c9b0',
      },
      fontFamily: {
        'cinzel-deco': ['"Cinzel Decorative"', 'serif'],
        cinzel: ['Cinzel', 'serif'],
        'im-fell': ['"IM Fell English"', 'serif'],
        devanagari: ['"Noto Serif Devanagari"', 'serif'],
      },
      animation: {
        'rotate-slow': 'rotateSlow 60s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'fade-in': 'fadeIn 0.6s ease forwards',
      },
      keyframes: {
        rotateSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
