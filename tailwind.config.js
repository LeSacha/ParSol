/** @type {import('tailwindcss').Config} */
// export default {
//   content: [],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }
// module.exports = {

//   plugins: [
//       require('flowbite/plugin')
//   ],
//   content: [
//     "./node_modules/flowbite/**/*.js"
// ]
// }

module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './node_modules/flowbite-react/lib/esm/**/*.js',
    './node_modules/flowbite/**/*.js' //ajouté par Jean pour essayer de faire marcher les scripts
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('flowbite/plugin')
  ],
}
