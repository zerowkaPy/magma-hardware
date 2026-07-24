/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#050505',
          900: '#090909',
          850: '#0E0E0E',
          800: '#121212',
          750: '#181818',
          700: '#1E1E1E',
          600: '#2A2A2A',
          500: '#3D3D3D',
        },
        magma: {
          500: '#FF3B00',
          600: '#FF4D00',
          700: '#E03400',
          orange: '#FF5500',
          amber: '#FF7700',
          yellow: '#FFB700',
          glow: 'rgba(255, 77, 0, 0.4)',
        },
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'magma-sm': '0 0 10px rgba(255, 77, 0, 0.2)',
        'magma-md': '0 0 25px rgba(255, 77, 0, 0.35)',
        'magma-lg': '0 0 50px rgba(255, 77, 0, 0.5)',
        'magma-glow': '0 0 80px rgba(255, 77, 0, 0.25), inset 0 0 15px rgba(255, 119, 0, 0.15)',
        'glass-border': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.08)',
      },
      backgroundImage: {
        'magma-gradient': 'linear-gradient(135deg, #FF3B00 0%, #FF5500 50%, #FF7700 100%)',
        'magma-radial': 'radial-gradient(circle at center, rgba(255, 77, 0, 0.2) 0%, rgba(9, 9, 9, 0.95) 75%)',
        'obsidian-glass': 'linear-gradient(180deg, rgba(24, 24, 24, 0.75) 0%, rgba(14, 14, 14, 0.85) 100%)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite alternate',
        'lava-flow': 'lavaFlow 10s ease infinite',
        'ember-float': 'emberFloat 8s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%': { filter: 'drop-shadow(0 0 10px rgba(255, 77, 0, 0.3))' },
          '100%': { filter: 'drop-shadow(0 0 30px rgba(255, 119, 0, 0.7))' },
        },
        lavaFlow: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        emberFloat: {
          '0%': { transform: 'translateY(0px) rotate(0deg)', opacity: '0.8' },
          '50%': { transform: 'translateY(-20px) rotate(180deg)', opacity: '0.4' },
          '100%': { transform: 'translateY(0px) rotate(360deg)', opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
};