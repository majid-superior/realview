/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Tehzeeb Bakers brand palette (red wordmark / banner)
        brand: {
          50: '#fdf2f4',
          100: '#fbe2e7',
          200: '#f7c8d1',
          300: '#f19aab',
          400: '#e7607e',
          500: '#d63a5c',
          600: '#c0123a',
          700: '#a10e30',
          800: '#850f2c',
          900: '#6e0e27',
          950: '#4a0719',
        },
        // Sunburst gold / yellow accent
        gold: {
          50: '#fefbe8',
          100: '#fdf5c4',
          200: '#fce98c',
          300: '#fad550',
          400: '#f7bf1f',
          500: '#e8a51c',
          600: '#c97f14',
          700: '#a66214',
          800: '#884d17',
          900: '#714016',
          950: '#4a2a0a',
        },
        // Warm cream / beige page surfaces
        cream: {
          50: '#fdfbf7',
          100: '#f7f2e8',
          200: '#efe6d3',
          300: '#e3d4b8',
          400: '#d3bc93',
          500: '#c4a670',
          600: '#b08d54',
          700: '#927342',
          800: '#765d37',
          900: '#5f4b30',
        },
        // Bronze/brown for headings, buttons and secondary text
        bronze: {
          50: '#faf6ef',
          100: '#f3ead9',
          200: '#e6d3b3',
          300: '#d5b785',
          400: '#c49b5a',
          500: '#a2742c',
          600: '#8b6224',
          700: '#704e1f',
          800: '#5a3f1d',
          900: '#4a351b',
        },
        // Charcoal body text / dark surfaces
        ink: '#333333',
      },
      fontFamily: {
        display: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
};
