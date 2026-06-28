/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'ph-black':  '#090909',
        'ph-dark':   '#111111',
        'ph-card':   '#181818',
        'ph-border': '#242424',
        'ph-gray':   { DEFAULT: '#888888', light: '#BBBBBB', muted: '#555555' },
        'ph-gold':   { DEFAULT: '#C9A96E', light: '#E8D0A0', dark: '#9E7A45', soft: '#2A2010' },
        'ph-white':  '#F0EDE8',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
