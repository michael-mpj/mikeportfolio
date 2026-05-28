# MikeMPJ Vite + React Router Migration Shell

This folder contains an industry-grade React app structure for migrating your static templates in `/html` into React routes.

## What is mapped

- **Home** templates (`home-*.html`)
- **Pages** templates (`page-*.html`) + legacy `about.html` and `contact.html`
- **Portfolio** templates (`portfolio-*.html`, `project-details.html`)
- **Blog** templates (`blog.html`, `blog-details.html`)

## Why this setup

- Vite for fast local iteration and production builds.
- React Router for scalable route-driven architecture.
- No bulky asset copy step, keeping builds light and stable.
- Route map dashboard helps migrate template-by-template.

## Structure

- `src/app` → application shell, router, route config.
- `src/pages/templates` → migration page module (route map + viewer).
- `src/shared` → reusable UI components.
- `src/styles` → global styling.

## Next migration step (recommended)

1. ✅ All mapped routes are now migrated to native React pages.
2. Continue by refining UX parity (animations, media assets, micro-interactions).
3. Use existing feature modules as reference patterns for future page additions.

## Legacy reference workflow

- Use `/html/*.html` files as the source reference while building React equivalents.
- The app intentionally does **not** bundle legacy template assets to avoid oversized build output.
