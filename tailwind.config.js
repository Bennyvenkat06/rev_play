/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'rgb(var(--color-background) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        line: 'rgb(var(--color-line) / <alpha-value>)',
        text: 'rgb(var(--color-text) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        brand: 'rgb(var(--color-brand) / <alpha-value>)',
        progress: 'rgb(var(--color-progress) / <alpha-value>)',
        correct: 'rgb(var(--color-correct) / <alpha-value>)',
        wrong: 'rgb(var(--color-wrong) / <alpha-value>)',
        reward: 'rgb(var(--color-reward) / <alpha-value>)',

        // Token aliases for backward-compatibility with subcomponents
        cyber: {
          dark: 'rgb(var(--color-background) / <alpha-value>)',
          card: 'rgb(var(--color-surface) / <alpha-value>)',
          border: 'rgb(var(--color-line) / <alpha-value>)',
          accent: 'rgb(var(--color-primary) / <alpha-value>)',
          neon: 'rgb(var(--color-correct) / <alpha-value>)',
          danger: 'rgb(var(--color-wrong) / <alpha-value>)',
          warning: 'rgb(var(--color-reward) / <alpha-value>)',
          purple: 'rgb(var(--color-brand) / <alpha-value>)'
        }
      },
      borderRadius: {
        'sm': '8px',
        'md': '14px',
        'lg': '22px',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
