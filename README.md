# ARIAL AI Website

A multi-page, responsive Next.js website for ARIAL AI. The UI uses a premium obsidian/graphite palette, restrained metallic highlights, animated holographic core, responsive navigation, capability pages, showcase, downloads, about, and community sections.

## Requirements
- Node.js 20.9+ (Node 22 recommended)
- npm

## Windows installer asset

The Download page's **Download installer** button points directly to the official GitHub release asset at `https://github.com/alfaazkhanofficial/Arial/releases/download/v3.1.25/ARIAL.Setup.1.0.0.exe` (release tag `v3.1.25`).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Routes
- `/` — Home / cinematic hero
- `/features` — Feature overview and capability details
- `/showcase` — Reference image and visual direction
- `/download` — Official release entry point and installation guide
- `/about` — Project principles
- `/community` — GitHub, releases, and issues

## Download navigation
All download calls-to-action outside the Download page (header, homepage, and footer) navigate to the internal `/download` page. Only the Download page’s **Download installer** button points directly to the GitHub release installer `ARIAL.Setup.1.0.0.exe` (`v3.1.25`).

## Notes
- The hero core is rendered using Canvas 2D and CSS, not a heavyweight 3D engine.
- Motion respects `prefers-reduced-motion`.
- The supplied image is retained as the showcase visual reference at `public/media/stonic-reference.png`.
- Replace generic mock interface visuals with genuine current-product screenshots before production launch.
