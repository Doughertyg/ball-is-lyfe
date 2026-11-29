/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{html,js,jsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      transitionProperty: {
        'width': 'width',
        'height': 'height'
      },
      keyframes: {
        'ball-roll': {
          '0%': { transform: 'translateY(20px) translateX(0px) rotate(0deg)' },
          '25%': { transform: 'translateY(0) translateX(10px) rotate(90deg)' },
          '37%': { transform: 'translateY(20px) translateX(15px) rotate(135deg)' },
          '50%': { transform: 'translateY(10px) translateX(20px) rotate(180deg)' },
          '62%': { transform: 'translateY(20px) translateX(25px) rotate(225deg)' },
          '75%': { transform: 'translateY(15px) translateX(30px) rotate(270deg)' },
          '100%': { transform: 'translateY(20px) translateX(40px) rotate(360deg)' },
        },
        'ball-roll-back': {
          '0%': { transform: 'translateY(20px) translateX(0px) rotate(0deg)' },
          '15%': { transform: 'translateY(0) translateX(10px) rotate(90deg)' },
          '21%': { transform: 'translateY(20px) translateX(15px) rotate(135deg)' },
          '29%': { transform: 'translateY(10px) translateX(20px) rotate(180deg)' },
          '35%': { transform: 'translateY(20px) translateX(25px) rotate(225deg)' },
          '42%': { transform: 'translateY(15px) translateX(30px) rotate(270deg)' },
          '56%': { transform: 'translateY(20px) translateX(40px) rotate(360deg)' },
          '75%': { transform: 'translateY(20px) translateX(60px) rotate(490deg)' },
          '100%': { transform: 'translateY(20px) translateX(0) rotate(0deg)' },
        },
        'ball-bounce': {
          '0%': { transform: 'translateY(20px) rotate(0deg)' },
          '25%': { transform: 'translateY(0) rotate(90deg)' },
          '37%': { transform: 'translateY(20px) rotate(135deg)' },
          '50%': { transform: 'translateY(10px) rotate(180deg)' },
          '62%': { transform: 'translateY(20px) rotate(225deg)' },
          '75%': { transform: 'translateY(15px) rotate(270deg)' },
          '100%': { transform: 'translateY(20px) rotate(360deg)' },
        },
        'ball-roll-long': {
          '0%': { transform: 'translateY(20px) translateX(0px) rotate(0deg)' },
          '19%': { transform: 'translateY(0) translateX(10px) rotate(90deg)' },
          '28%': { transform: 'translateY(20px) translateX(15px) rotate(135deg)' },
          '38%': { transform: 'translateY(10px) translateX(20px) rotate(180deg)' },
          '47%': { transform: 'translateY(20px) translateX(25px) rotate(225deg)' },
          '56%': { transform: 'translateY(15px) translateX(30px) rotate(270deg)' },
          '75%': { transform: 'translateY(20px) translateX(40px) rotate(360deg)' },
          '100%': { transform: 'translateY(20px) translateX(60px) rotate(490deg)' },
        },
        'ball-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'ball-roll': 'ball-roll 1s ease infinite',
        'ball-roll-back': 'ball-roll-back 1s ease infinite',
        'ball-bounce': 'ball-bounce 1s ease infinite',
        'ball-roll-long': 'ball-roll-long 1s ease infinite',
        'ball-spin': 'ball-spin 1s ease infinite',
      },
    },
  },
  plugins: [],
}
