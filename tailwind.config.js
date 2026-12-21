/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: '#FBF8F3',
        linen: '#F3ECE0',
        sandstone: '#E5DDD0',
        umber: { DEFAULT: '#3E2723', soft: '#5D4037', deep: '#2A1916' },
        tullahan: { DEFAULT: '#1B4332', soft: '#2D6A4F', tint: '#E8F0EC' },
        gold: { DEFAULT: '#B8860B', soft: '#D4A838', tint: '#F7F0DC' },
        charcoal: { DEFAULT: '#1F1A17', muted: '#574F4A' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 10px 30px -12px rgba(62, 39, 35, 0.12)',
        sacred: '0 18px 44px -16px rgba(31, 26, 23, 0.18)',
      },
    },
  },
  plugins: [],
};
