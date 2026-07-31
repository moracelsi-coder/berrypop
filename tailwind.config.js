/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        berry: {
          DEFAULT: '#68030B', // vino, color principal del logo
          dark: '#4A0208',
          light: '#8F1420',
        },
        cream: '#FDFBD4', // amarillo crema, color complementario
        blush: '#F6E7EC', // rosa muy suave, de las placas de Instagram
        rose: '#D64C8E', // rosa fuerte, de los subrayados de las placas
        ink: '#1A1416', // negro cálido para el texto largo
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        script: ['var(--font-script)', 'cursive'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        prose: '38rem',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
