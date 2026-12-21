# Claude Code Instructions

## Project Overview
R Flow Productions: marketing website for a video production company. It sells brand message films, social campaigns and ads to founders of established businesses. The site shows the offer without prices. Pages: Home, Work, What We Do (`/services`), About, Privacy, Terms.

## Tech Stack
- Vite 5 + React 18 + TypeScript
- Tailwind CSS 3
- Framer Motion and react-intersection-observer (motion)
- Lucide React (icons)
- Vitest + Testing Library, Playwright (uses installed Chrome)

## Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Dev server (Vite) |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run preview` | Preview production build |
| `npm run typecheck` | Type check |
| `npm test` | Unit tests |
| `npm run test:e2e` | Browser tests (run `npm run build` first) |

## Pre-Commit Checklist

**Before ANY git commit, run these checks:**

```bash
npm run typecheck    # 1. TypeScript type checking
npm run lint          # 2. ESLint
npm test              # 3. Unit tests
npm run build         # 4. Build verification
```

All four must pass before committing.

## Project Structure

- `src/data/`: all copy that repeats or lists (films, offer, FAQs, contact and booking links). Edit content here first.
- `src/pages/`: one file per route
- `src/components/`: page sections; `ui/` holds the shared pieces (`Rise`, `BookLink`, `FilmPlayer`)
- `src/lib/`: page titles, scroll handling and Meta Pixel page views
- `public/media/`: hero loops, stills and portraits

## Theme
- Cinematic dark: `night` (#0E0808), maroon (`brand-maroon`), warm cream (`surface-warm`), red (`brand-signal`) for buttons only
- Font: Archivo, expanded for headlines (`font-display`)
- Motion: Rise, Open, Shift, Step, Press. Everything respects reduced motion.

## Do not remove
- The SMS consent text in the footer (needed for carrier approval)
- The Meta Pixel and the chat widget in `index.html`

## Deployment
- Hosted on Netlify (auto-deploys from GitHub `main` branch)
- Build: `npm run build` → `dist/`
- SPA redirect configured in `netlify.toml`
