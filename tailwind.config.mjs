/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f6f3ff',
          100: '#eee8ff',
          200: '#ddd4ff',
          300: '#c6b5ff',
          400: '#9f7aea',
          500: '#7c3aed',
          600: '#6d28d9',
          700: '#5b21b6',
          800: '#46178f'
        },
        signal: {
          blue: '#2f7bff',
          cyan: '#00b8d9',
          pink: '#ff4ecd',
          orange: '#ff8a00',
          green: '#22c55e'
        }
      }
    }
  },
  plugins: []
};
