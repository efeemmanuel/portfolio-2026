/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Geist Variable"', 'system-ui', 'sans-serif'],
        head: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
      },
      colors: { page: '#fafafa', ink: '#0f0f10', soft: '#5c5c61', line: '#e8e8ea', go: '#0b7a48', mint: '#e6f4ec' },
      boxShadow: {
        card: '0 1px 2px rgb(15 15 16 / 0.04), 0 8px 24px -12px rgb(15 15 16 / 0.10)',
        lift: '0 2px 4px rgb(15 15 16 / 0.05), 0 40px 80px -30px rgb(15 15 16 / 0.35)',
      },
    },
  },
  plugins: [({ addVariant }) => addVariant('wide', '@media (min-width: 1024px) and (min-height: 600px) { .motion & }')],
}
