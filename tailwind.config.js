/** @type {import('tailwindcss').Config} */

// Los colores salen de variables CSS (src/index.css) para que el tema claro y el
// oscuro (prefers-color-scheme) compartan las mismas clases.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: v('paper'),
        panel: v('panel'),
        ink: v('ink'),
        muted: v('muted'),
        faint: v('faint'),
        rule: v('rule'),
        accent: v('accent'),
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}
