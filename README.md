# Ajaia — Portfolio Showcase

Two design tracks, built in a single working day with Claude as the design partner.

**Live site:** https://kaungmyathein.github.io/ajaia-showcase/

## What's inside

| Track | Description | Path |
|---|---|---|
| **Marketing landing page** | 10 distinct design directions explored, then converged into one hybrid (Brutalist hero + Apple body + PlayStation CTA) — built on real Ajaia brand assets | [`website/design-10-hybrid.html`](./website/design-10-hybrid.html) |
| **AI Translator mobile UI** | Dual-device clinical translation prototype (clinician iPhone + patient iPad) with iOS Human Interface Guidelines primitives | [`app-design/mobile/`](./app-design/mobile/) (deployed) · [`app-design/workstation/`](./app-design/workstation/) (source) |

## Browse

- [`index.html`](./index.html) — top-level showcase with both projects
- [`website/designs.html`](./website/designs.html) — gallery of all 10 marketing variants (Editorial Swiss, Brutalist, Magazine, Terminal, Spotify, Apple, PlayStation, Linear, Hybrid)
- [`workflow/WORKFLOW.md`](./workflow/WORKFLOW.md) — full retrospective, both tracks
- [`workflow/UI_FLOW.md`](./workflow/UI_FLOW.md) — mobile UX flow spec
- [`workflow/RESEARCH.md`](./workflow/RESEARCH.md) — competitive landscape analysis

## Run locally

### Marketing variants
Just open any of the `design-*.html` files in a browser — they're standalone HTML/CSS, no build step.

### Mobile UI (Next.js source)
```bash
cd app-design/workstation
pnpm install
pnpm dev          # localhost:3000
# or
pnpm build        # generates static export to app-design/workstation/out/
```

To match the GitHub Pages deployment locally:
```bash
cd app-design/workstation
NEXT_BASE_PATH="/ajaia-showcase/app-design/mobile" pnpm build
```

## Stack

- **Marketing**: Plain HTML + CSS + ~100 LOC inline JS (parallax, scroll-reveal, magnetic buttons). No framework, no build step.
- **Mobile UI**: Next.js 16 (App Router, Turbopack) + React 19 + Mantine v9 + iOS HIG primitives.
- **Brand assets**: Real Ajaia logo + favicons + pillar illustrations from Framer CDN (`framerusercontent.com`).
- **Brand logos**: Iconify `logos:` collection (multi-color official marks) + `simple-icons:` for niche brands.
- **Icons**: Phosphor (`ph:*`) via Iconify.
- **Typography**: Montserrat 600 / Poppins / JetBrains Mono.

## Brand DNA

Locked palette:
- Navy `#001d6b` — primary canvas
- Sky-blue `#97c2f8` — single dominant accent
- Pale-blue `#e1eeff` — secondary surfaces
- 13–24px radius, 20px base spacing

## Notes

Built 2026-05-15 as a portfolio demonstration of multi-track design execution. Content is taken verbatim from the public Ajaia website (https://ajaia.ai/) — this repo is a recreation/exploration, not the official site.

—

*Built with Claude Code (Opus 4.7, 1M context).*
