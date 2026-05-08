# Bay Area Tennis Wall Map

A personal, editorial guide to the best tennis walls in the South Bay Area — styled like a vintage Japanese tourism pamphlet crossed with an indie zine.

Not a tech product. Not a directory. Just a friend who hits a lot of walls made you a guide.

---

## Make Your Own

This project is forkable. Want to map the best tennis walls in your city? Public courts in Brooklyn? Pickleball spots in Austin? Fork the repo, swap in your own data, deploy. **No accounts, no databases, no API keys.**

### Quick Start

```bash
# 1. Clone (or fork on GitHub first, then clone your fork)
git clone https://github.com/YOUR-USERNAME/tennis-wall-map.git
cd tennis-wall-map

# 2. Install
npm install

# 3. Run locally — admin mode auto-enables in dev
npm run dev
```

Open `http://localhost:5173/?admin=true` to edit. Edits write to `src/data/stores.json` and `public/photos/` — commit those files to publish.

### Deploy

Push to GitHub and import the repo in [Vercel](https://vercel.com/new). It's a static Vite build — no environment variables, no configuration. Done.

---

## How It Works

```
You (locally, admin mode)            Public visitors (deployed site)
─────────────────────────            ──────────────────────────────
npm run dev                          Read-only static site
?admin=true                          No admin code in bundle
Edit cards / upload photos           No backend, no database
↓                                    ↓
src/data/stores.json                 What you committed = what they see
public/walls/*.png
↓
git commit && git push
↓
Vercel auto-deploys
```

### Admin Mode is Dev-Only — On Purpose

`?admin=true` only works when you run `npm run dev` locally. The production build literally does not contain admin code (tree-shaken via `import.meta.env.DEV`). This means:

- No password to leak, no auth provider to configure
- The deployed site has zero attack surface for editing
- Forkers get the same workflow with zero setup

The trade-off: you can't edit from a phone browser. You edit on your computer, commit, push.

---

## Project Structure

```
src/
├── components/
│   ├── Book/            # Magazine page-flip container (desktop)
│   ├── CoverPage/       # Title spread
│   ├── CardVariants/    # Wall card layouts (A/B/C/D — A is in use)
│   ├── AdminPanel/      # Edit modal (dev-only)
│   └── Demo/            # ?demo=true preview mode
├── data/
│   ├── stores.json      # ← Your wall data lives here
│   ├── stores.ts        # Loads from stores.json
│   ├── storage.ts       # localStorage + dev-server sync
│   ├── config.ts        # Google Maps link + map bounding box
│   └── types.ts         # Store interface
└── styles/
    └── globals.css

public/
├── tennis_cover_temp.png       # Cover image
├── south_bay_map_stylized.png  # The illustrated map
└── walls/                      # Wall photos referenced by stores.json
```

## Customizing

| Want to change…       | Edit                                  |
|-----------------------|---------------------------------------|
| Browser tab title     | `index.html`                          |
| Google Maps link      | `src/data/config.ts`                  |
| Map bounding box      | `src/data/config.ts` (`MAP_BOUNDS`)   |
| Color palette         | `tailwind.config.ts`                  |
| Fonts                 | `index.html` + `tailwind.config.ts`   |
| Wall data             | `src/data/stores.json`                |
| Card layout           | `src/components/CardVariants/CardA.tsx` |
| Cover image           | `public/tennis_cover_temp.png` + `src/components/CoverPage/CoverPage.tsx` |
| Map image             | `public/south_bay_map_stylized.png` + `src/App.tsx` |

The design system is documented in [`CLAUDE.md`](./CLAUDE.md).

---

## URL Modes

| URL                       | What it does                                  |
|---------------------------|-----------------------------------------------|
| `/`                       | Public read-only view                         |
| `/?demo=true`             | Layout/style preview gallery                  |
| `/?backdrop=cream`        | Switch backdrop (`dark` \| `desk` \| `cream`) |
| `/?admin=true` *(dev only)* | Edit mode — only works under `npm run dev` |

---

## Tech

Vite · React · TypeScript · Tailwind · Vercel

## License

MIT — see [LICENSE](./LICENSE). Fork it, remix it, make it yours.

## Credits

Forked from [Mushroom's Cold Brew Field Guide](https://github.com/mengxuebi) by [@MengxueBi](https://github.com/mengxuebi). Tennis wall edition by [@ChrisHuang](https://x.com/ChrisHuang).
