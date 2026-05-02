/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: {
          50: '#f4f3f0', 100: '#e8e6e1', 200: '#d1cec6',
          300: '#b5b0a5', 400: '#948d80', 500: '#7a7267',
          600: '#635c53', 700: '#524d45', 800: '#44403a',
          900: '#3b3832', 950: '#1f1d1a',
        },
        azure: {
          400: '#3b82f6', 500: '#2563eb', 600: '#1d4ed8', 700: '#1e40af',
        },
        gold: {
          400: '#fbbf24', 500: '#f59e0b', 600: '#d97706',
        }
      }
    }
  },
  plugins: []
}
