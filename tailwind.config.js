/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { kid: ['Fredoka', 'Baloo 2', 'Nunito', 'ui-rounded', 'system-ui', 'sans-serif'] },
      colors: {
        langit: '#BDE8FF',
        daun: '#5FCB6B',
        mentari: '#FFD43B',
        jeruk: '#FF9F43',
        tinta: '#25405C',
      },
    },
  },
  plugins: [],
}
