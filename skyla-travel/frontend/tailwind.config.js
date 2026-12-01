import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    path.resolve(__dirname, 'index.html').replace(/\\/g, '/'),
    path.resolve(__dirname, 'src/**/*.{js,jsx,html}').replace(/\\/g, '/'),
    './index.html',
    './src/**/*.{js,jsx,html}',
  ],
  theme: {
    extend: {
      colors: {
        skyla: {
          // Exact Palette from user reference image (media_1794927361219_7e09ef1c.jpg)
          midnight: '#050505',       // Primary Deep Black
          deep: '#0A0A0A',           // Deep Black base
          surface: '#101010',        // Secondary Rich Charcoal Black
          card: '#121212',           // Luxury Card background
          cardHover: '#181818',      // Card Hover tone
          border: '#2A2315',         // Subtle Dark Gold Border
          borderGold: 'rgba(212, 166, 74, 0.22)',
          gold: '#D4A64A',           // Primary Accent: Metallic Gold
          goldLight: '#F5D58A',      // Secondary Accent: Champagne Gold
          goldGlow: '#FFD98A',       // Highlight: Warm Golden Glow
          goldDark: '#9E7628',       // Deep shadow gold
          ivory: '#FDFBF7',          // Warm White
          ivoryMuted: '#E8D8B8',     // Champagne Text
          champagne: '#F5D58A',      // Champagne
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
};
