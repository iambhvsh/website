<div align="center">
  <a href="https://iambhvsh.in">
    <img
      src="https://images.weserv.nl/?url=github.com/iambhvsh.png&w=320&h=320&fit=cover&mask=circle&maxage=1d"
      width="104"
      alt="Bhavesh Patil"
    />
  </a>
  <h1>iambhvsh.in</h1>
  <p>
    Source code for <a href="https://iambhvsh.in">iambhvsh.in</a>, the personal website of Bhavesh Patil. Built from scratch on top of Material Design 3 Expressive guidelines without a third-party UI library.
  </p>
  <p>
    <a href="https://iambhvsh.in"><img src="https://img.shields.io/badge/site-iambhvsh.in-E8DEF8?style=flat&labelColor=6750A4&logo=googlechrome&logoColor=white" alt="Site: iambhvsh.in" /></a>
    <img src="https://img.shields.io/badge/design-M3%20Expressive-E8DEF8?style=flat&labelColor=6750A4&logo=materialdesign&logoColor=white" alt="Material Design 3 Expressive" />
    <img src="https://img.shields.io/badge/svelte-5-E8DEF8?style=flat&labelColor=6750A4&logo=svelte&logoColor=white" alt="Svelte 5" />
    <img src="https://img.shields.io/badge/typescript-6-E8DEF8?style=flat&labelColor=6750A4&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/vite-8-E8DEF8?style=flat&labelColor=6750A4&logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/deploy-vercel-E8DEF8?style=flat&labelColor=6750A4&logo=vercel&logoColor=white" alt="Vercel" />
  </p>
  <p>
    <a href="https://iambhvsh.in">Website</a>
    &nbsp;&nbsp;
    <a href="https://writing.iambhvsh.in">Writing</a>
    &nbsp;&nbsp;
    <a href="https://github.com/iambhvsh">GitHub</a>
    &nbsp;&nbsp;
    <a href="https://www.last.fm/user/iambhvsh">Last.fm</a>
  </p>
</div>

## Stack

- **UI**: SvelteKit 3, Svelte 5, TypeScript 6, and Vite 8
- **Design**: Material Design 3 Expressive tokens, `material-shapes-ts`, `@fontsource-variable/google-sans-flex`, Material Symbols (`unplugin-icons`)
- **API**: SvelteKit server endpoint at `/api/music`, deployed through the Vercel adapter
- **Tooling**: `svelte-check`, Prettier (`prettier-plugin-svelte`), `pnpm`

## Design System

Very few web portfolios implement Material Design 3 Expressive directly in CSS and SVG without relying on a prebuilt component kit. Everything here is written from scratch around the M3 Expressive spec:

- **Tonal Color System**: Light and dark surface hierarchy (`--sf-lowest` through `--sf4`) with primary, secondary, and tertiary container roles in `src/styles/tokens.css`
- **Morphing Shapes**: Interactive Material shape masks and SVG path morphing via `material-shapes-ts` (`src/lib/ui/Shape.svelte`, `src/lib/utils/morpher.ts`), paired with expressive hover/press corner radius transitions on cards and pills
- **Typography & Icons**: Variable `Google Sans Flex` (`@fontsource-variable/google-sans-flex`) with Material Symbols (`@iconify-json/material-symbols`)
- **Expressive Motion**: Emphasized easing and spring-like curves (`src/styles/transitions.css`) with full `prefers-reduced-motion` support

## Routes

- `/`: Home, hero portrait, and navigation
- `/about`: Background, tech stack, devices, and interests
- `/work`: Web, Android, and CLI projects
- `/writing`: Prerendered RSS post listings with a checked-in fallback for offline builds
- `/music`: Last.fm recent/now-playing status (`/api/music`), synced lyrics, iTunes 30s previews, and playlists
- `/mac`: MacBook Air setup and macOS apps
- `/phone`: Android phone setup and mobile apps
- `/resume`: Rewrites to `/resume.pdf`

## Layout

```text
static/
  .well-known/
    ai-catalog.json     # ARD v1.0 catalog manifest
  media/                # WebP device images and app thumbnails
  llms.txt              # Plain-text site index
  resume.pdf
  robots.txt
src/
  routes/               # Pages, sitemap, and the Last.fm endpoint
  lib/
    api/                # Last.fm, iTunes, lyrics, and RSS fetchers
    config/             # Site constants, route metadata, navigation
    data/               # Static lists (projects, devices, stack, interests, playlist)
    features/           # Route views and page components
    stores/             # Rune-based state (theme and listening)
    types/              # Shared TypeScript types
    ui/                 # Base primitives (Shape, Card, Button, Subhero, Split, Wave)
    utils/              # DOM, SEO, media, morpher, RSS parser, URL helpers
  styles/               # Tokens, typography, layout, transitions
```

## Local Development

Requires Node.js 24 and `pnpm`.

```bash
pnpm install
```

Add a `.env` file in the root (see `.env.example`) for `/api/music`:

```env
LASTFM_API_KEY=your_lastfm_api_key
```

Start the dev server:

```bash
pnpm dev
```

## Scripts

- `pnpm dev`: Start SvelteKit in development mode
- `pnpm build`: Prerender public pages and generate the Vercel Build Output in `.vercel/output/`
- `pnpm preview`: Preview the production build locally
- `pnpm test`: Check the production output after `pnpm build`
- `pnpm check`: Run `svelte-check` against `tsconfig.json`
- `pnpm exec knip`: Check for unused files, exports, and dependencies
- `pnpm format`: Format files with Prettier
- `pnpm format:check`: Verify formatting

## Deployment

Deployed on Vercel via `vercel.json`:

- Build command: `pnpm build`
- SvelteKit prerenders the public pages and the Vercel adapter deploys the live music endpoint
- Vercel project settings supply `LASTFM_API_KEY` and enable Web Analytics
- Security headers and immutable caching for `/media/*`

## Support & Contact

- Email: `iambhvsh@proton.me`
- GitHub: [@iambhvsh](https://github.com/iambhvsh)
- Sponsors: [GitHub Sponsors](https://github.com/sponsors/iambhvsh), [Buy Me a Coffee](https://www.buymeacoffee.com/iambhvsh)
