/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './node_modules/flowbite-react/lib/esm/**/*.js',
  ],
  
  theme: {
    extend: {
      colors: {
        'bleuPastel': '#6071D7',
        'fauxBlanc' : '#F9FAFF',
        'bleuFonce' : '#03045E',
      },
    },
  },

  plugins: [
    require('flowbite/plugin')
  ],
}


