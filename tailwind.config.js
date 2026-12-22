/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#EFEBE3',
        bonedeep: '#E5DFD2',
        ink: '#141414',
        inksoft: '#3A3835',
        chilli: '#C8402B',
        chillideep: '#A93322',
        leaf: '#34502A',
        leafdeep: '#273D1F',
        turmeric: '#E2A93B',
      },
      fontFamily: {
        heading: ['"Bricolage Grotesque"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        body: ['Geist', 'sans-serif'],
        marathi: ['"Tiro Devanagari Marathi"', 'serif'],
      },
      borderRadius: {
        card: '8px',
      },
    },
  },
  plugins: [],
};
