/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        glass: {
          100: "rgba(255, 255, 255, 0.1)",
          200: "rgba(255, 255, 255, 0.05)",
          300: "rgba(0, 0, 0, 0.1)",
          400: "rgba(0, 0, 0, 0.2)",
          500: "rgba(0, 0, 0, 0.3)",
        },
        neon: {
          purple: "#b14bf4",
          blue: "#4b8df4",
          pink: "#f44b8d",
          cyan: "#00f0ff",
        },
        dark: {
          bg: "#000000",
          card: "#0a0a0a",
          border: "#1a1a1a"
        }
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'neon': '0 0 15px rgba(177, 75, 244, 0.5), 0 0 30px rgba(177, 75, 244, 0.3)',
        'premium': '0 20px 40px -10px rgba(0,0,0,0.2)',
      },
      backdropBlur: {
        'xs': '2px',
        'glass': '16px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
};