# Andy Hoang Hieu — Portfolio

Interactive portfolio web application built with **Vite + React + TypeScript + Tailwind CSS v4**, featuring a custom Three.js Orthographic WebGL card showcase, GSAP smooth-scroll & curtain transitions, Rive interactive avatar & loop animations, Lottie intro preloader, and 100% self-hosted fonts, audio, vectors, and media assets.

## Routes
- `/` — 3D WebGL Magazine showcase (`20` projects, wheel/trackpad/drag physics, GPU color-ID picking, active color swatches)
- `/about` — Editorial poster with interactive Rive avatar (`9` clickable hotspot cards), `Process & Approach` drawer, awards, capabilities, and publications
- `/playground` — 4-column masonry gallery (`83` items) with hover zoom and keyboard/swipe fullscreen lightbox
- `/project/:slug` — All `20` project case study pages with sticky metadata, center showcase stack, thumbnail minimap scroller, and `Next project` transition

## Development
```bash
npm install
npm run dev
```

## Production Build & Preview
```bash
npm run typecheck
npm run build
npm run preview
```
