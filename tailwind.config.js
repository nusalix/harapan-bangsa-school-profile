/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Premium brand palette — deep navy + royal blue + warm gold accent
        brand: {
          50: '#eef4ff',
          100: '#d9e6ff',
          200: '#bcd2ff',
          300: '#8eb4ff',
          400: '#598bff',
          500: '#3563ff',
          600: '#1d40f5',
          700: '#162ee1',
          800: '#1828b6',
          900: '#1a298f',
          950: '#101859',
        },
        gold: {
          50: '#fbf8ef',
          100: '#f6efd3',
          200: '#eddcaa',
          300: '#e3c578',
          400: '#dbae4f',
          500: '#d2962f',
          600: '#bd7a24',
          700: '#9d5d20',
          800: '#804a21',
          900: '#6a3e1e',
        },
        ink: {
          DEFAULT: '#0e1525',
          soft: '#3a4256',
          muted: '#6b7385',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(16, 24, 89, 0.18)',
        glow: '0 0 0 1px rgba(255,255,255,0.06), 0 20px 60px -20px rgba(29, 64, 245, 0.45)',
        card: '0 4px 24px -8px rgba(14, 21, 37, 0.12)',
      },
      backgroundImage: {
        'hero-mesh':
          'radial-gradient(at 20% 20%, rgba(53,99,255,0.20) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(210,150,47,0.18) 0px, transparent 50%), radial-gradient(at 80% 80%, rgba(29,64,245,0.18) 0px, transparent 50%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2s infinite',
      },
    },
  },
  plugins: [],
}
