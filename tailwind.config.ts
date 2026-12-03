import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'rgb(var(--color-bg-rgb) / <alpha-value>)',
        card: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
        raised: 'rgb(var(--color-raised-rgb) / <alpha-value>)',
        line: 'rgb(var(--color-line-rgb) / <alpha-value>)',
        primary: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
        secondary: 'rgb(var(--color-accent-2-rgb) / <alpha-value>)',
        text: 'rgb(var(--color-text-rgb) / <alpha-value>)',
        muted: 'rgb(var(--color-muted-rgb) / <alpha-value>)',
        success: 'rgb(var(--color-success-rgb) / <alpha-value>)',
        danger: 'rgb(var(--color-danger-rgb) / <alpha-value>)',
        warning: 'rgb(var(--color-warning-rgb) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'Inter', 'system-ui', 'sans-serif'],
        grotesk: ['var(--font-display)', 'Space Grotesk', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        window: '0 30px 80px rgba(0, 0, 0, 0.45), 0 4px 18px rgba(0, 0, 0, 0.35)',
        glow: '0 0 0 1px rgb(var(--color-accent-rgb) / 0.22), 0 20px 60px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
};

export default config;
