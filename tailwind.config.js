/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  // dark: styles follow the visitor's system setting (no toggle on the site).
  darkMode: 'media',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './views/**/*.{ts,tsx}', './content/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: v('bg'),
        surface: v('surface'),
        ink: v('ink'),
        muted: v('muted'),
        line: v('line'),
        royal: v('royal'),
        btn: v('btn'),
        gold: v('gold'),
        goldtext: v('gold-text'),
      },
      fontFamily: {
        display: ['"Cormorant Variable"', 'Georgia', 'serif'],
        sans: ['"Source Sans 3 Variable"', 'system-ui', 'sans-serif'],
        reading: ['"Source Serif 4 Variable"', '"Noto Serif Bengali Variable"', 'Georgia', 'serif'],
        // Literata was designed for long reading on screens: used for translated stories.
        story: ['"Literata Variable"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
