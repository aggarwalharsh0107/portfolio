# Personal Portfolio Website — Harsh Aggarwal

A modern, responsive, modular personal portfolio built with vanilla **HTML5**, **CSS3**, and **ES Modules**—zero build step or npm dependencies required.

## Features

- **Dark / Light Theme Toggle** — Persisted in `localStorage` with crisp palettes for both modes.
- **Command Palette (`Ctrl+K` / `Cmd+K`)** — Quick-jump to any section, open project case studies, toggle theme, preview CV, copy phone, or open external links.
- **Live GitHub Repositories Feed** — Dynamically fetches public repos from `api.github.com/users/aggarwalharsh0107/repos` with language filter pills and graceful offline fallback.
- **Project Search & Category Filters** — Instant search across titles, summaries, and tech tags with live match counter.
- **Featured Case Studies** — LexivaRank, INTERVEXA, ResQGrid, SANKET, and **DSA Visualizer**.
- **Journey & Milestones Timeline** — Highlights academic progress, hackathons, and major engineering builds.
- **Interactive Resume / CV Preview Modal** — Print-ready layout (`@media print`) to save directly as PDF.
- **Scroll Progress Ring, Particle Canvas & 3D Tilt** — Respects `prefers-reduced-motion`.
- **SEO & Accessibility** — Open Graph / Twitter metadata, JSON-LD `Person` schema, `manifest.webmanifest`, `robots.txt`, and `sitemap.xml`.
- **CI & GitHub Pages Workflows** — Automated JS syntax check (`.github/workflows/ci.yml`) and Pages deployment (`.github/workflows/pages.yml`).

## Run Locally

Because the site uses ES Modules, serve it with a local HTTP server:

```bash
# Using Python
python -m http.server 8000

# OR using Node.js
npx serve .
```

Then visit `http://localhost:8000`.
