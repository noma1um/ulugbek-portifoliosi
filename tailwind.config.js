/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#0A0A0A",
          card: "#121212",
          surface: "#1B1B1B",
          border: "#2A2A2A",
          orange: "#FF5500",
          orangeHover: "#FF6E26",
          gray: "#9CA3AF"
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        }
      }
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        ulugbekDark: {
          "primary": "#FF5500",
          "secondary": "#2A2A2A",
          "accent": "#FF6E26",
          "neutral": "#121212",
          "base-100": "#0A0A0A",
          "base-200": "#121212",
          "base-300": "#1B1B1B",
          "info": "#3ABFF8",
          "success": "#36D399",
          "warning": "#FBBD23",
          "error": "#F87272",
        },
      },
    ],
  },
}
