/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--primary)',
          80: 'var(--primary-80)',
          60: 'var(--primary-60)',
          20: 'var(--primary-20)',
        },
        secondary: 'var(--secondary)',
        'on-surface': 'var(--on-surface)',
        tertiary: 'var(--tertiary)',
        neutral: 'var(--neutral)',
        page: 'var(--neutral)',
        surface: {
          DEFAULT: 'var(--surface)',
          2: 'var(--surface-2)',
        },
        error: '#ff5a67',
        'border-subtle': 'var(--border-subtle)',
        'border-strong': 'var(--border-strong)',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"Cascadia Code"', '"JetBrains Mono"', 'Consolas', 'monospace'],
      },
      fontSize: {
        'headline-display': ['clamp(3.25rem, 8.5vw, 7.5rem)', { lineHeight: '1.04', letterSpacing: '-0.045em' }],
        'headline-lg': ['clamp(2.35rem, 5.2vw, 4.5rem)', { lineHeight: '1.1', letterSpacing: '-0.03em' }],
        'headline-md': ['clamp(1.85rem, 3.6vw, 3rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'headline-sm': ['1.85rem', { lineHeight: '2.25rem', letterSpacing: '-0.015em' }],
        'body-lg': ['1.125rem', { lineHeight: '1.65rem', letterSpacing: '-0.2px' }],
        'body-md': ['1rem', { lineHeight: '1.55rem', letterSpacing: '-0.15px' }],
        'body-sm': ['0.875rem', { lineHeight: '1.35rem', letterSpacing: '0' }],
        'caption': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.01em' }],
        'label-lg': ['0.9375rem', { lineHeight: '1.25rem', letterSpacing: '-0.01em' }],
        'label-md': ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0' }],
        'label-sm': ['0.8125rem', { lineHeight: '1.125rem', letterSpacing: '0' }],
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '28px',
        '2xl': '36px',
        full: '9999px',
      },
      boxShadow: {
        'halo-pink': 'var(--halo-shadow)',
        'glow-subtle': '0 0 24px 0 rgba(var(--accent-rgb), 0.14)',
        'glass-card': '0 24px 60px -15px rgba(0, 0, 0, 0.72), inset 0 1px 0 0 var(--specular-line)',
      }
    },
  },
  plugins: [],
};
