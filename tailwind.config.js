/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: 'var(--color-ink)',
        ember: 'var(--color-ember)',
        paper: 'var(--color-paper)',
        primary: 'var(--color-ink)',
        'primary-dark': '#122e27',
        accent: 'var(--color-ember)',
        bg: 'var(--color-paper)',
        // Text colors — keep `text` for body, use `text-paper`/`.text-accent` etc. for specific roles
        text: 'var(--color-ink)',
        'text-paper': 'var(--color-paper)',
        'text-accent': 'var(--color-ember)',
        'text-muted': '#4f625b',
        stroke: 'var(--color-stroke)',
      },
      fontFamily: {
        display: ['var(--font-inter-tight)'],
        serif: ['var(--font-cormorant-garamond)'],
      },
      fontSize: {
        h1: ['4.25rem'],
        h2: ['3.25rem'],
        h3: ['2.5rem'],
        h4: ['2rem'],
        h5: ['1.5rem'],
        h6: ['1.25rem'],
        body: ['1rem'],
        caption: ['0.75rem'],
      },
      lineHeight: {
        tight: ['1.1'],
        normal: ['1.5'],
        relaxed: ['1.625'],
      },
      letterSpacing: {
        tight: ['-0.03em'],
        normal: ['0.01em'],
      },
      borderRadius: {
        sm: '6px',
        md: '8px',
        lg: '12px',
        full: '9999px',
        card: '16px',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgba(0,0,0,0.05)',
        sm: '0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px 0 rgba(0,0,0,0.06)',
        md: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
        lg: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)',
        xl: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
      },
      transitionProperty: {
        DEFAULT: 'var(--transition-base)',
      },
    },
  },
  plugins: [],
};