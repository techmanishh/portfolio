import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void: '#060606',
        obsidian: '#0A0A0A',
        charcoal: '#111111',
        surface: '#161616',
        'surface-hover': '#1D1D1D',
        ink: '#F4F2ED',
        stone: '#A8A49C',
        ash: '#8F8B84',
        ember: '#FF5722',
        flame: '#E53017',
        amber: '#F5A623',
        // Semantic aliases mapped cleanly so any legacy reference renders consistently
        white: '#F4F2ED',
        green: '#0A0A0A',
        yellow: '#FF5722',
        grey: '#111111',
      },
      fontFamily: {
        headline: ['"Space Grotesk"', 'sans-serif'],
        condensed: ['"Barlow Condensed"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        body: ['Inter', 'sans-serif'],
        label: ['"JetBrains Mono"', 'monospace'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        none: '0px',
        sm: '2px',
        DEFAULT: '4px',
        md: '4px',
        lg: '6px',
        xl: '8px',
        full: '9999px',
      },
      keyframes: {
        scroll: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-100%)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'pulse-ember': {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.04)' },
        },
      },
      animation: {
        scroll: 'scroll 45s linear infinite',
        'scroll-reverse': 'scroll 45s linear infinite reverse',
        'scroll-slow': 'scroll 65s linear infinite',
        'fade-in': 'fade-in 0.45s ease-out forwards',
        'pulse-ember': 'pulse-ember 8s ease-in-out infinite',
      },
    },
  },
  plugins: [forms],
};
