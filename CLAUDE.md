# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a static single-page Chinese showcase website for a university summer social practice project. There is no build system, package manager, framework, or test runner configured; the site runs directly in the browser from the repository root.

## Common Commands

```bash
# Preview with a local static server
python -m http.server 8000
# Then open http://localhost:8000

# Quick syntax check for JavaScript if Node.js is available
node --check script.js

# Check repository state
git status --short
```

There are currently no configured commands for build, lint, or tests, and no single-test command exists. For changes, validate by serving the static site and checking the affected page interactions in a browser.

## Architecture

- `index.html` contains all page structure and content for the single-page site. Sections are linked by fragment IDs used by the navigation: `#overview`, `#activities`, `#timeline`, `#gallery`, `#outcomes`, `#team`, and `#reflection`.
- `styles.css` defines the full visual system: CSS variables for colors, surface styles, responsive grid layouts, sticky header, mobile menu states, scroll reveal transitions, reduced-motion behavior, and mobile breakpoints.
- `script.js` is plain browser JavaScript. It handles mobile navigation open/close state, Escape/outside-click menu dismissal, closing the menu after nav clicks, back-to-top behavior, scroll reveal animations, and active navigation highlighting via `IntersectionObserver`.
- `README.md` documents the intended content replacement workflow, preview options, image replacement path convention (`assets/images/`), current placeholder-image usage, and deployment suggestions.

## Content and Asset Notes

- Current text, statistics, organization names, contact email, and practice details are placeholders intended to be replaced in `index.html`.
- Current images are remote Unsplash placeholders. For real deployment, add local images under `assets/images/` and update `img src` values in `index.html`; keep meaningful `alt` text.
- The design language uses green, deep blue, and amber accents. Update CSS custom properties in `:root` if changing the color system.

## Implementation Notes

- Keep the site dependency-free unless explicitly asked to add tooling.
- When adding a new section, update all three coordinated areas: navigation links in `index.html`, the section markup with a matching `id`, and any related styles in `styles.css`. `script.js` automatically observes `main section[id]` for active nav highlighting.
- Interactive behavior relies on existing class names such as `.menu-toggle`, `.nav-menu`, `.back-to-top`, and `.section-reveal`; rename them only if updating the matching CSS and JavaScript together.
- Preserve accessibility patterns already present: skip link, semantic sections/headings, ARIA labels on navigation and controls, `aria-expanded` for the menu button, descriptive image `alt` text, and the `prefers-reduced-motion` CSS fallback.
