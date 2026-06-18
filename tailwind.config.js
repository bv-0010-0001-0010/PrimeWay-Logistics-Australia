/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A2A66',
          deep: '#081D49',
          600: '#123A8A',
        },
        orange: {
          DEFAULT: '#F57C00',
          hover: '#FF9A1F',
        },
        offwhite: '#F8F6F2',
        sand: '#F3EFE8',
        cardwhite: '#FFFFFF',
        ink: '#1A1A1A',
        muted: '#6B7280',
        hairline: '#E8E3DB',
      },
      fontFamily: {
        display: ['Montserrat', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px rgba(10, 42, 102, 0.06)',
        cardhover: '0 18px 50px rgba(10, 42, 102, 0.16)',
        glow: '0 10px 40px rgba(245, 124, 0, 0.28)',
        nav: '0 4px 30px rgba(8, 29, 73, 0.08)',
      },
      maxWidth: {
        content: '1240px',
      },
      backgroundImage: {
        'navy-gradient': 'linear-gradient(135deg, #0A2A66 0%, #123A8A 100%)',
        'orange-gradient': 'linear-gradient(135deg, #F57C00 0%, #FF9A1F 100%)',
      },
      keyframes: {
        'truck-drift': {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(14px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'truck-drift': 'truck-drift 6s ease-in-out infinite',
        shimmer: 'shimmer 1.6s infinite',
      },
    },
  },
  plugins: [],
}
