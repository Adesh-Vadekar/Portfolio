# AGENTS.md

## Architecture
A static single-page portfolio with no framework, no bundler and no package.json. It must keep working when opened straight from disk and on GitHub Pages, so don't add a build step unless the owner asks for one.

- `index.html`: all content and sections (`#home`, `#projects`, `#skills`, `#certificates`, `#about`, `#contact`). Icons are inline SVG.
- `styles.css`: design tokens are CSS variables in `:root` (dark, the default) and `[data-theme="light"]`. Class names follow BEM-ish naming (`block__elem`, `is-*` for state). Responsive breakpoints are 1180, 960, 760, 480 and 360px, and they live at the bottom of the file.
- `script.js`: one IIFE in vanilla ES5-style JS. The key part is the flip notebook. The `roles` array drives the text, and `render()` copies the old text onto `.flipbook__flap`, which plays the `flipUp` keyframe while the page underneath already shows the new role. Tabs (`.role-tab`, in the same order as `roles`) and the generated dots stay in sync through `render()`.
- `netlify.toml`: publishes the repo root. `.github/workflows/deploy-pages.yml` copies the site files into `_site` for GitHub Pages. If you add a new top-level asset, add it to that copy step too.

## Conventions and decisions
- The contact form is a static Netlify Form (`name="contact"`, honeypot `bot-field`) submitted over AJAX to `/`. If that request fails (for example on GitHub Pages), it falls back to `mailto:` using the address in `#contactEmail`.
- Theme is stored in `localStorage` under `av-theme`. An inline script in `<head>` applies it before first paint.
- Hover-only behaviour (pausing the flip, tilt and the cursor glow) is gated behind `(hover: hover)` so touch devices don't get stuck in a paused state.
- Respect `prefers-reduced-motion`. The global rule in `styles.css` neutralises animations.
- Fonts: Sora for display, Manrope for body, JetBrains Mono for labels and kickers.
