/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#051426',
          900: '#0b2b4c',
          800: '#123e6b'
        },
        medical: {
          50: '#f0f7ff',
          100: '#e0effe',
          500: '#1484cb',
          600: '#0e6ba8',
          700: '#0a5384'
        },
        pulse: {
          50: '#fff1f3',
          500: '#ef445c',
          600: '#d92d46',
          700: '#b91c34'
        },
        heal: {
          50: '#effcf9',
          500: '#14b8a6',
          600: '#0d9488'
        }
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glass: '0 20px 50px rgba(6, 24, 44, 0.12)',
        glow: '0 14px 34px rgba(14, 107, 168, 0.28)',
        pulseGlow: '0 14px 34px rgba(217, 45, 70, 0.32)'
      }
    }
  },
  plugins: []
};
