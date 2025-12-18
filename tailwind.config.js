/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'tiza-blue': '#1A2238',
        'tiza-green': '#21E6C1',
        'tiza-gray': '#F4F4F4',
      },
      fontFamily: {
        'sans': ['Montserrat', 'Lato', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
