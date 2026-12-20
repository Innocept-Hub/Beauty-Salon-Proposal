import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-body)'],
        heading: ['var(--font-heading)'],
        num: ['var(--font-num)'],
        arabic: ['var(--font-arabic)'],
      },
      colors: {
        page: 'var(--color-page-bg)',
        sand: 'var(--color-app-bg)',
        linen: 'var(--color-surface-light)',
        pitch: 'var(--color-ink)',
        whatsapp: 'var(--color-whatsapp)',
        'whatsapp-hover': 'var(--color-whatsapp-hover)',
        'whatsapp-fg': 'var(--color-whatsapp-fg)',
      },
      borderRadius: {
        btn: 'var(--radius-btn)',
        tile: 'var(--radius-tile)',
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        lifted: 'var(--shadow-lifted)',
        mockup: 'var(--shadow-mockup)',
        nav: 'var(--shadow-nav)',
      },
      maxWidth: {
        app: 'var(--app-max-width)',
      },
    },
  },
  plugins: [],
};

export default config;
