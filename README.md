# Hassan Ahmed — Personal Academic Website

A world-class academic portfolio built with **Next.js 15 + TypeScript + Tailwind CSS + Framer Motion**.

## Features
- Dark / Light mode with system preference detection
- Canvas-based animated molecular particle background
- Scroll progress indicator
- Animated achievement counters
- Framer Motion scroll-triggered animations
- Fully responsive (mobile/tablet/desktop)
- GitHub Pages static export configured
- SEO optimized (OG, Twitter Card, metadata)
- Glassmorphism card UI

## Quick Start
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Updating Content
All content is in **one file**: `app/data/site.ts`
Edit it to update bio, research, publications, skills, etc.

## Deploy to GitHub Pages
1. Push to GitHub
2. Settings → Pages → Source: GitHub Actions
3. The included workflow auto-deploys on push to main

## Build
```bash
npm run build   # Outputs to ./out for static hosting
```
