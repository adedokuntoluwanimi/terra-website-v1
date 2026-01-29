/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'terra': {
          50: '#f7f8f8',
          100: '#eef0f1',
          200: '#d9dde0',
          300: '#b8c0c5',
          400: '#919da5',
          500: '#738089',
          600: '#5d6770',
          700: '#4c545b',
          800: '#41474d',
          900: '#393e42',
          950: '#1a1d1f',
        },
        'accent': {
          DEFAULT: '#2563eb',
          dark: '#1d4ed8',
        },
        'status': {
          live: '#059669',
          coming: '#d97706',
          planned: '#6b7280',
        }
      },
      fontFamily: {
        'display': ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        'body': ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        'mono': ['"IBM Plex Mono"', 'monospace'],
      },
      maxWidth: {
        'content': '1200px',
      }
    },
  },
  plugins: [],
}
