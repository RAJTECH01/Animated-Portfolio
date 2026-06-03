/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#030303',
          darker: '#010101',
          cyan: '#00f0ff',
          orange: '#ff5c00',
          purple: '#bd00ff',
          white: '#ffffff',
          glass: 'rgba(3, 3, 3, 0.45)',
          border: 'rgba(255, 255, 255, 0.08)',
          glowCyan: 'rgba(0, 240, 255, 0.25)',
          glowOrange: 'rgba(255, 92, 0, 0.25)',
        }
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        space: ['Space Grotesk', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s infinite ease-in-out',
        'pulse-glow-orange': 'pulseGlowOrange 2s infinite ease-in-out',
        'float': 'float 6s infinite ease-in-out',
        'spin-slow': 'spin 15s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.8', filter: 'drop-shadow(0 0 5px rgba(0, 240, 255, 0.4))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 15px rgba(0, 240, 255, 0.8))' },
        },
        pulseGlowOrange: {
          '0%, 100%': { opacity: '0.8', filter: 'drop-shadow(0 0 5px rgba(255, 92, 0, 0.4))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 15px rgba(255, 92, 0, 0.8))' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
