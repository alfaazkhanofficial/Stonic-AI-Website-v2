# STONIC AI Website

A multi-page, responsive Next.js website concept based on the supplied STONIC AI visual reference. The UI uses a premium obsidian/graphite palette, restrained metallic highlights, animated holographic core, responsive navigation, capability pages, showcase, downloads, about, and community sections.

## Requirements
- Node.js 20.9+ (Node 22 recommended)
- npm

## Windows installer asset

The Download page serves the installer from the website origin at `/Stonic%20AI%20Setup%201.0.0.exe` (the file path is `public/Stonic AI Setup 1.0.0.exe`). Ensure the actual, verified installer file is present at that path before deploying; otherwise the download link will return 404. The Download page does not redirect visitors to GitHub.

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
All download calls-to-action outside the Download page (header, homepage, and footer) navigate to the internal `/download` page. Only the Download page’s **Download installer** button points directly to the same-origin installer file at `/Stonic%20AI%20Setup%201.0.0.exe`. The actual installer must be placed in `public/Stonic AI Setup 1.0.0.exe` before deployment.

## Notes
- The hero core is rendered using Canvas 2D and CSS, not a heavyweight 3D engine.
- Motion respects `prefers-reduced-motion`.
- The supplied image is retained as the showcase visual reference at `public/media/stonic-reference.png`.
- Replace generic mock interface visuals with genuine current-product screenshots before production launch.
