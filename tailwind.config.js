/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bg: {
          DEFAULT: '#0e0e10',
          surface: '#15151a',
          elevated: '#1c1c24',
          border: '#2a2a35',
        },
        accent: {
          green: '#34d399',
          'green-dim': '#059669',
          cyan: '#22d3ee',
          'cyan-dim': '#0891b2',
          amber: '#fbbf24',
          'amber-dim': '#d97706',
        },
        text: {
          primary: '#f0f0f5',
          secondary: '#9090a8',
          muted: '#5a5a70',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'flow': 'flow 3s linear infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        pulseSoft: { '0%,100%': { opacity: 0.6 }, '50%': { opacity: 1 } },
        flow: { '0%': { strokeDashoffset: 24 }, '100%': { strokeDashoffset: 0 } },
      }
    },
  },
  plugins: [],
}
