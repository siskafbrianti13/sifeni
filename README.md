# Siska Febrianti — Personal Portfolio

A high-end personal portfolio website for Siska Febrianti, Strategy & Operations professional based in Jakarta, Indonesia. Built with TanStack Start and deployed on Netlify.

## About

This portfolio is designed with a warm charcoal monochromatic aesthetic — intentionally premium, strategic, and data-driven. The visual language draws from consultant and operator contexts rather than designer-heavy aesthetics.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (SSR React) |
| Router | TanStack Router v1 (file-based) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS |
| Fonts | Cormorant Garant · DM Sans · IBM Plex Mono |
| Deployment | Netlify |

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`. If using the Netlify CLI (recommended for full feature emulation):

```bash
netlify dev
```

This runs at `http://localhost:8888`.

## Building

```bash
npm run build
```

Output goes to `dist/client` (configured in `netlify.toml`).

## Structure

```
src/routes/index.tsx    # Main portfolio (single-page, all sections)
src/routes/__root.tsx   # HTML shell + Google Fonts + meta
src/styles.css          # Global styles + full portfolio CSS system
```

## Customization

- **Contact links**: Update the `mailto:`, WhatsApp, Instagram, and LinkedIn URLs in `src/routes/index.tsx` (CTA section)
- **CV download**: Replace `/siska-febrianti-cv.pdf` in `public/` and update the href in the Journey section
- **Content**: All portfolio text is inline in `src/routes/index.tsx` — search for the relevant section comments
