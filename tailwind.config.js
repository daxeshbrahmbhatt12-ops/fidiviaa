/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00A8BC",
        darkAccent: "#08363B",
        midnight: "#0A2E32",
        iceBlue: "#EDF9FC",
        textMuted: "#67787A",
        borderLight: "#CADBDD"
      },
      fontFamily: {
        urbanist: ['Urbanist', 'sans-serif'],
        mulish: ['Mulish', 'sans-serif']
      },
      borderRadius: {
        '4xl': '30px',
        'fullbtn': '10px'
      }
    },
  },
  plugins: [],
}
