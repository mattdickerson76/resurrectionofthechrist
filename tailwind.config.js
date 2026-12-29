/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,mdx}'],
  theme: {
    extend: {
      colors: {
        pitch: '#070504',
        tomb: '#110c08',
        edge: '#3a2a19',
        gold: '#e2a94a',
        flame: '#ffd890',
        linen: '#f4eadb',
        ash: '#b9a995',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
