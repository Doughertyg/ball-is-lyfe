/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{html,js,jsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      /*
       * Design tokens. Use these names instead of hard-coded values so a
       * redesign is a change here, not a search-and-replace across the app.
       */
      colors: {
        brand: 'rgb(85, 82, 219)',          // initials avatar
        accent: '#008080',                   // link / hover accent (teal)
        muted: '#696969',                    // secondary text (dimgrey)
        line: 'rgb(0 0 0 / 0.1)',            // hairline borders and dividers
        ring: '#6366f1',                     // focus rings (indigo-500)
        surface: {
          DEFAULT: '#ffffff',                // cards, menus, modals
          muted: '#efefef',                  // neutral badge / banner fill
          disabled: '#d3d3d3',               // disabled card (lightgrey)
        },
        panel: {
          DEFAULT: 'rgba(139, 139, 139, 0.2)', // nested "create" forms
          border: 'rgb(105, 105, 105)',
        },
        danger: {
          DEFAULT: '#ff0000',
          subtle: 'rgba(255, 0, 0, 0.1)',
        },
        status: {
          active: '#00ff7f',
          confirmed: '#1e90ff',
          inactive: '#696969',
          draft: '#ff8c00',
          cancelled: '#ff0000',
        },
      },
      boxShadow: {
        card: '0 0 10px rgba(0, 0, 0, 0.07)',
        'card-hover': '0 0 15px rgba(0, 0, 0, 0.1)',
        popover: '0 0 5px 5px rgba(0, 0, 0, 0.07)',
        modal: '0 0 5px 5px rgba(0, 0, 0, 0.1)',
        'glow-default': '0 0 5px 5px rgba(0, 0, 0, 0.1)',
        'glow-active': '0 0 5px 5px rgba(173, 255, 47, 0.8)',
        'glow-confirmed': '0 0 5px 5px rgba(30, 144, 255, 0.3)',
        'glow-inactive': '0 0 5px 5px rgba(105, 105, 105, 0.5)',
        'glow-draft': '0 0 5px 5px rgba(255, 140, 0, 0.5)',
        'glow-cancelled': '0 0 5px 5px rgba(255, 0, 0, 0.3)',
      },
      zIndex: {
        dropdown: '1000',                    // dropdown root, tooltips, raised cards
        modal: '2000',
        popover: '10000',                    // menu panel inside a dropdown
      },
      spacing: {
        control: '46px',                     // height of inputs and buttons attached to them
        row: '45px',                         // section header rows
        'avatar-lg': '65px',
        'tile-w': '165px',                   // Card / PlayerCard tile
        'tile-h': '200px',
        card: '400px',
        page: '800px',                       // main content column
      },
      maxWidth: {
        card: '400px',
        page: '800px',
      },
      borderRadius: {
        pill: '20px',
      },
      transitionDuration: {
        expand: '240ms',                     // collapsible search fields
        fade: '2000ms',                      // FadeInTransition
      },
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
