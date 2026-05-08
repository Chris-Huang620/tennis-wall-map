import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper:      '#EFE0BD',  // parchment cream
        ink:        '#0D2828',  // very dark teal (replaces dark brown)
        coffee:     '#0E3E4A',  // dark teal-blue for banners (replaces medium brown)
        terracotta: '#2E8060',  // medium green accent (replaces orange-red)
        sepia:      '#608A7A',  // muted teal-green (replaces warm tan)
        moss:       '#386A48',  // forest green
        mustard:    '#78C055',  // bright lime-green highlight (replaces yellow)
      },
      fontFamily: {
        display: ['"Amatic SC"', 'cursive'],
        serif:   ['Nunito', 'system-ui', 'sans-serif'],
        mono:    ['"Courier Prime"', 'Courier New', 'monospace'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '4px 6px 20px rgba(13, 40, 40, 0.18)',
        'card-lg': '8px 12px 32px rgba(13, 40, 40, 0.22)',
      },
      backgroundImage: {
        texture: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}

export default config
