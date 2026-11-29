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
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Inter Tight"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#4f46e5',               // primary actions, active tabs (indigo-600)
          hover: '#4338ca',                 // indigo-700
          soft: '#eef2ff',                  // tinted chips / selected rows (indigo-50)
          ring: '#c7d2fe',                  // indigo-200
        },
        ink: {
          DEFAULT: '#0f172a',               // headings, dark buttons (slate-900)
          soft: '#1e293b',                  // slate-800
        },
        canvas: '#f5f6fa',                  // app background behind cards
        accent: '#4f46e5',                  // link / hover accent
        muted: '#64748b',                   // secondary text (slate-500)
        line: '#e2e8f0',                    // hairline borders and dividers (slate-200)
        ring: '#6366f1',                    // focus rings (indigo-500)
        surface: {
          DEFAULT: '#ffffff',               // cards, menus, modals
          muted: '#f8fafc',                 // neutral badge / banner fill (slate-50)
          disabled: '#f1f5f9',              // disabled card (slate-100)
        },
        panel: {
          DEFAULT: '#f8fafc',               // nested "create" forms
          border: '#e2e8f0',
        },
        danger: {
          DEFAULT: '#dc2626',
          subtle: '#fef2f2',
        },
        status: {
          active: '#10b981',
          confirmed: '#3b82f6',
          inactive: '#94a3b8',
          draft: '#f59e0b',
          cancelled: '#ef4444',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgb(15 23 42 / 0.04), 0 4px 16px -4px rgb(15 23 42 / 0.08)',
        'card-hover': '0 2px 4px rgb(15 23 42 / 0.05), 0 12px 28px -8px rgb(15 23 42 / 0.16)',
        popover: '0 10px 30px -10px rgb(15 23 42 / 0.25), 0 1px 3px rgb(15 23 42 / 0.08)',
        modal: '0 24px 48px -12px rgb(15 23 42 / 0.35)',
        brand: '0 6px 16px -4px rgb(79 70 229 / 0.45)',
        'glow-default': '0 0 0 3px rgb(148 163 184 / 0.25)',
        'glow-active': '0 0 0 3px rgb(16 185 129 / 0.25)',
        'glow-confirmed': '0 0 0 3px rgb(59 130 246 / 0.25)',
        'glow-inactive': '0 0 0 3px rgb(148 163 184 / 0.25)',
        'glow-draft': '0 0 0 3px rgb(245 158 11 / 0.25)',
        'glow-cancelled': '0 0 0 3px rgb(239 68 68 / 0.25)',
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
        'tile-w': '220px',                   // Card / PlayerCard tile
        'tile-h': '220px',
        card: '400px',
        page: '1040px',                      // main content column
      },
      maxWidth: {
        card: '400px',
        page: '1040px',
      },
      borderRadius: {
        pill: '9999px',
        card: '1.25rem',                     // cards and panels
        hero: '1.75rem',                     // page banners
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
