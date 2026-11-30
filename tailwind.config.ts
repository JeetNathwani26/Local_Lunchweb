import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-cyan':    '#00D2FF',
        'brand-blue':    '#009CFF',
        'status-live':   '#00FFA3',
        'whatsapp':      '#25D366',
        'dark-bg':       '#000000',
        'dark-navy':     '#0A0F1C',
        'dark-surface':  '#182034',
        'dark-border':   '#243040',
        'dark-muted':    '#7088A6',
        'light-bg':      '#FFFFFF',
        'light-surface': '#E8EEF6',
        'light-border':  '#D3DCE8',
        'light-text':    '#161B29',
        'light-muted':   '#4A5B78',
      },
      borderRadius: {
        hero:    '32px',
        card:    '24px',
        panel:   '16px',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #00D2FF 0%, #009CFF 100%)',
      },
      fontFamily: {
        sans:  ['Satoshi', 'Hanken Grotesk', 'Segoe UI', 'sans-serif'],
        mono:  ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'display':    ['64px', { lineHeight: '1.1', letterSpacing: '-0.04em', fontWeight: '300' }],
        'display-sm': ['38px', { lineHeight: '1.1', letterSpacing: '-0.04em', fontWeight: '300' }],
        'h2':         ['48px', { letterSpacing: '-0.035em', fontWeight: '300' }],
        'h2-sm':      ['32px', { letterSpacing: '-0.035em', fontWeight: '300' }],
        'h3':         ['22px', { letterSpacing: '-0.015em', fontWeight: '700' }],
        'body-lg':    ['18px', { lineHeight: '1.6' }],
        'body':       ['15px', { lineHeight: '1.6' }],
        'micro':      ['11px', { letterSpacing: '0.06em', fontWeight: '600' }],
      },
      maxWidth: { container: '1280px' },
    },
  },
  plugins: [],
};

export default config;
