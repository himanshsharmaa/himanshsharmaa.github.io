/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void: '#05070B',
        abyss: '#080D15',
        starlight: '#F3F6FA',
        mist: '#B2C0CE',
        muted: '#8D9FB0',
        solar: '#D4AF7A',
        ion: '#84CEEE',
      },
      fontFamily: {
        display: ['Zodiak', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['Switzer', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      maxWidth: {
        editorial: '78rem',
      },
    },
  },
  plugins: [],
};
