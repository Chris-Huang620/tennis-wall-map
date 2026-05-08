# Bay Area Tennis Wall Map

Chris's Bay Area Tennis Wall Map — a personal, editorial guide to the best tennis walls in the South Bay Area.
Styled like a vintage Japanese tourism pamphlet crossed with an indie zine.
This is NOT a tech product. It's a friend who takes wall practice seriously made you a guide.

Forked from Mushroom's Cold Brew Field Guide — same structure, different obsession.

## Tech Stack

- **Vite + React + TypeScript** — SPA, no routing library needed
- **Tailwind CSS** — utility-first styling; custom design tokens via `tailwind.config.ts`
- **Radix UI primitives** — used only for admin mode UI (Dialog, Slider, Label)
- **Deploy**: Vercel

## Project Structure

```
src/
  components/
    Book/               # Magazine page-flip container (desktop layout)
    CoverPage/          # Magazine-style title spread
    CardVariants/       # Wall card layouts (A is the one in use)
    AdminPanel/         # Edit modal + data management (dev-only)
    Demo/               # ?demo=true layout preview gallery
  data/
    stores.json         # The data — list of walls
    stores.ts           # Loads stores.json into typed array
    storage.ts          # localStorage + dev-server JSON sync
    config.ts           # Google Maps link + map bounding box
    types.ts            # Store interface
  styles/
    globals.css         # Tailwind base + texture utility
  App.tsx
  main.tsx

public/
  tennis_cover_temp.png       # Cover image
  south_bay_map_stylized.png  # Hand-styled regional map
  walls/                      # Photos for each wall (referenced by stores.json)
```

## Design System

### Color Tokens (defined in `tailwind.config.ts` + `globals.css`)

Tennis-court / parchment palette — dark teal ink on warm cream paper, with green accents.

| Token        | Value   | Use                              |
|--------------|---------|----------------------------------|
| `paper`      | #EFE0BD | Page background (parchment cream)|
| `ink`        | #0D2828 | Headings, body text              |
| `banner`     | #0E3E4A | Banner background (dark teal)    |
| `terracotta` | #2E8060 | Accent (ratings, pins, badges)   |
| `sepia`      | #608A7A | Secondary text, dividers         |
| `moss`       | #386A48 | Forest green                     |
| `mustard`    | #78C055 | Bright lime highlight            |

### Typography

| Role           | Font                  | Tailwind class   |
|----------------|-----------------------|------------------|
| Display/Hero   | Amatic SC             | `font-display`   |
| Body/Editorial | Nunito                | `font-serif`     |
| Data labels    | Courier Prime (mono)  | `font-mono`      |
| UI/System      | Inter (fallback)      | `font-sans`      |

Loaded via Google Fonts in `index.html`.

### Visual Language

- Warm parchment base with subtle paper texture overlay (`bg-texture` utility)
- Cards live inside a dashed grid — like field-notebook pages
- Rating bars use monospace labels: SURFACE, FACILITIES, VIBE
- Map numbers displayed as stamped circular badges (terracotta on dark ink)
- Desktop: book / magazine layout with page-flip transitions
- Mobile: vertical scroll, magazine-section feel

## Data Model

```typescript
interface Store {
  id: string
  name: string
  address: string
  neighborhood: string
  shortReview: string         // 2-3 sentences, personal voice
  ratings: {
    surface: number           // 1–5: wall surface quality & bounce consistency
    facilities: number        // 1–5: parking, lighting, amenities
    vibe: number              // 1–5: overall environment & atmosphere
  }
  hasLights: boolean
  parking: 'free' | 'paid' | 'street' | 'none'
  wallCount: number
  isFree: boolean
  photo: string               // path under /public, e.g. /walls/foo.png
  mapNumber: number
  lat?: number
  lng?: number
  mapCoords?: { x: number; y: number }   // manual override for pin placement
  isChain?: boolean
  region?: string
}
```

## State & Persistence

- All wall data lives in `localStorage` key: `"tenniswallmap_walls"`
- On first load, seed from `src/data/stores.json` if localStorage is empty
- In dev, admin edits also write back to `src/data/stores.json` via Vite middleware (see `vite.config.ts`)
- Photo uploads in dev write to `public/photos/<id>.jpg`
- No backend, no auth — this is a personal tool

## Admin Mode (`?admin=true`, dev-only)

- Click any card → opens Radix Dialog with edit form
- Drag & drop image upload → saved to `public/photos/`
- Rating sliders (Radix Slider, 1–5)
- Place / move / clear pins on the illustrated map
- Export all data as JSON or CSV; import from JSON
- Production builds tree-shake admin code via `import.meta.env.DEV`

## Map Strategy

- The illustrated map (`public/south_bay_map_stylized.png`) is overlaid with numbered pins
- Pin position comes from `mapCoords` (manual `{x, y}` 0–1 fractions) when set, else derived from `lat`/`lng` via `MAP_BOUNDS` in `src/data/config.ts`
- Update `MAP_BOUNDS` if you swap the map image for one with different geographic coverage

## Layout Philosophy

Single SPA. Same structure on desktop and mobile, different presentation:

1. **Cover** — full-viewport title spread
2. **Field Notes** — paginated card grid of walls
3. **The Map** — illustrated map with numbered pins + legend
4. **Colophon** — closing page with credits

Desktop = book with page-flip. Mobile = vertical scroll.

## Key Rules

- **Tone first**: every copy choice should feel warm, personal, and opinionated — not neutral
- Reuse Tailwind tokens (`paper`, `ink`, `terracotta`, etc.) — never hardcode hex values in JSX
- Radix UI primitives are for admin scaffolding only — don't let them bleed into the public-facing design
- Card components must work with placeholder AND real image URLs
- Keep data realistic (real Bay Area neighborhoods, accurate addresses)
- CSS-only transitions where possible; no animation libraries
