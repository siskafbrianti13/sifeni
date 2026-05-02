# AGENTS.md

Project overview and architecture guide for AI agents working on this codebase.

## Project

Personal portfolio website for Siska Febrianti — Strategy & Operations professional. Single-page design with a warm charcoal monochromatic aesthetic. Built on TanStack Start, deployed to Netlify.

## Architecture

```
src/
  routes/
    __root.tsx          # HTML shell: Google Fonts link tags, page title, meta
    index.tsx           # Entire portfolio (all 8 sections as one component file)
    blog/$slug.tsx      # Blog post detail (not featured in main nav)
    contact.tsx         # Separate contact page (not used in main design)
    resume.tsx          # Resume page with AI assistant (not used in main design)
    projects.tsx        # Projects page (not used in main design)
    api.resume-chat.ts  # AI chat API endpoint
  components/
    ui/                 # Radix UI primitives (badge, card, etc.) — unused in main portfolio
    Header.tsx          # Original template header — not rendered in portfolio
    ResumeAssistant.tsx # AI chat component — not rendered in portfolio
  lib/
    resume-ai-hook.ts
    resume-tools.ts
    utils.ts            # cn() helper
  styles.css            # Tailwind 4 base + full portfolio CSS system
```

## Design System

All portfolio styles live in `src/styles.css` under the `.portfolio` root class. CSS custom properties are scoped to that class to avoid conflicts with Tailwind tokens.

### Color Palette (warm charcoal)

```
--c-bg        #111009   Deepest background
--c-s1        #19160f   Section alternates (slightly lighter)
--c-s2        #221e15   Card surfaces
--c-s3        #2c271c   Elevated cards
--c-border    #38321f   Borders and dividers
--c-muted     #5a5038   Muted text, icons
--c-subtle    #8a7a60   Secondary body text
--c-secondary #b5a48a   Secondary headings, links
--c-primary   #ede4d2   Primary text
--c-accent    #cfc0a4   Accent text
```

All tones derive from a single warm hue (~50-60 degree in oklch space). No contrasting colors used.

### Typography

| Usage | Font |
|-------|------|
| Display / headings | Cormorant Garant (serif, 300/600/700, italic for emphasis) |
| Body text | DM Sans (300/400/500) |
| Mono / labels / data | IBM Plex Mono (300/400/500) |

Fonts loaded via Google Fonts link tags in src/routes/__root.tsx head().

### Sections (in order)

1. Hero — Full viewport, split grid, animated growth chart SVG, fade-up stagger
2. Featured Work — Intro text + metrics counters (count-up on scroll) + secondary chart
3. Journey — Vertical timeline with animated progress line (CSS height transition)
4. Expertise — 3-column card grid with hover glow (5 cards)
5. Experience + Tools — Split: job list left, animated progress bars right (IntersectionObserver)
6. Certifications — Clean bordered list
7. FAQ — Accordion with max-height CSS transition
8. Contact CTA — Centered, social links (Instagram, WhatsApp, LinkedIn)

## Key Patterns

### Scroll-triggered animations
useInView() hook wraps IntersectionObserver. Returns { ref, inView }. When inView becomes true, CSS class animate-in is applied or JS animation starts. Observer disconnects after first trigger.

### Animated SVG chart
GrowthChart component draws a stroke-dasharray line. When animate prop is true, CSS animation draw-chart runs reducing stroke-dashoffset from 800 to 0 over 2.2s.

### Grain texture
Fixed GrainOverlay component uses inline SVG feTurbulence filter with mix-blend-mode: overlay. No external assets needed.

### Progress bars
Width starts at 0%, transitions to actual value when parent section enters view. Transition is 1.4s cubic-bezier.

### Counter animation
MetricCounter uses requestAnimationFrame with ease-out cubic function, triggered by metricsInView boolean.

## Conventions

- All portfolio content is inline in src/routes/index.tsx — no content collections used for main portfolio
- src/routes/__root.tsx handles Google Fonts and page-level meta
- Mobile breakpoints at 900px (two-column to single) and 600px (typography adjustments)
- TypeScript strict mode; all refs typed as useRef<HTMLDivElement>
- No external animation library — all motion is CSS keyframes or RAF

## Environment Variables

For AI features (ResumeAssistant, not used in main portfolio):
- ANTHROPIC_API_KEY
- OPENAI_API_KEY
- GEMINI_API_KEY
- OLLAMA_BASE_URL

## Development

```bash
npm run dev       # Vite dev server at :3000
netlify dev       # Full Netlify emulation at :8888
npm run build     # Production build to dist/client
```
