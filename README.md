# A Little Something for Abegail

> *"Some encounters are ordinary, but the feelings they leave behind aren't."*

A personalized, mobile-first digital scrapbook and interactive confession website created by **Rytzz** for **Abegail**.

## Running Locally

You can serve the project using any static HTTP server. For example, with Python:

```bash
cd abegail
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Replacing Event Photographs

Place your actual photographs from the **Sorsoganon Youth Summit** in `assets/images/event/`:

- `assets/images/event/summit-1.jpg`
- `assets/images/event/summit-2.jpg`

Until these files are added, the Polaroid frames will display clean placeholders.

## Configuring the Soundtrack

The persistent music player is configured for **"Na Para Bang" — Mariah Deborah**:

1. Place your authorized audio file at `assets/audio/na-para-bang.mp3` (or update the `<source>` path in `index.html`).
2. Playback is strictly user-controlled (no autoplay) and gracefully handles missing audio files.

## Static Hosting

Because this project uses only HTML5, CSS3, Vanilla JavaScript, and inline SVG, it can be deployed directly to any static host (GitHub Pages, Netlify, Vercel, or Cloudflare Pages) without a build step.
