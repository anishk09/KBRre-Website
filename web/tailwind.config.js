/** @type {import('tailwindcss').Config} */
module.exports = {
  // Touch browsers fake a sticky :hover on tap; only emit hover styles for real pointers.
  future: { hoverOnlyWhenSupported: true },
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // "blue" kept as the token name (role-preserving). This token is consumed both as
          // full-opacity readable text (nav links, labels, button text) AND as low-opacity
          // hairline borders (e.g. border-brand-blue/10) — it needs to stay dark/legible for
          // the former; the latter looks fine at any base hue once opacity-reduced.
          blue: {
            DEFAULT: '#3A3835',
            light: '#53504B',
            dark: '#0A0A0C',
          },
          gold: {
            DEFAULT: '#C5A880',
            light: '#D9C4A4',
            dark: '#A98A5E',
            // Gold for text on light surfaces: #C5A880 is only 2.1:1 on alabaster;
            // this deeper bronze is 5.2:1 (WCAG AA).
            ink: '#7E6239',
          },
          dark: {
            DEFAULT: '#0A0A0C',
            light: '#1C1C1E',
            muted: '#6B6963',
          },
          alabaster: {
            DEFAULT: '#F6F5F2',
            dim: '#EDEBE5',
          },
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        premium: '0 1px 0 rgba(10, 10, 12, 0.04)',
        'premium-lg': '0 1px 0 rgba(10, 10, 12, 0.06)',
      },
      transitionTimingFunction: {
        'out-strong': 'cubic-bezier(0.23, 1, 0.32, 1)',
        drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
      letterSpacing: {
        luxury: '0.08em',
      },
    },
  },
  plugins: [],
};
