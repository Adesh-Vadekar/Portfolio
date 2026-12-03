# Adesh Vadekar — Portfolio

A personal portfolio for Adesh Vadekar: software engineer, creative developer, web developer, Python developer and digital marketer. It uses a dark, monochrome glass look with an optional light theme.

![Design reference](assets/design-reference.png)

## Features

- **Hero with a flipping notebook.** The spiral-bound card flips on its own every few seconds through *Creative Developer → Web Developer → Python Developer → Digital Marketer*. Hovering pauses it. Visitors can also click the card, swipe it on mobile, tap the progress dots, or use the role tabs below it.
- **Responsive role tabs.** They sit in a single row on desktop, switch to a 2×2 grid on phones, and stack in one column on very small screens.
- **Sections:** Projects (filterable, with tilt cards), Skills (animated progress bars and a tool marquee), Certificates, About (animated counters) and Contact.
- **Dark and light theme toggle.** The choice is saved in `localStorage`.
- **Contact form.** On Netlify it uses Netlify Forms (with a honeypot spam filter). On hosts with no form handling, such as GitHub Pages, it falls back to opening the visitor's email app.
- **Accessibility and polish:** keyboard support (arrow keys on the role tabs), reduced-motion support, reveal-on-scroll animations, a mobile menu and active-section highlighting.

## Tech

Plain HTML, CSS and vanilla JavaScript. There are no dependencies and no build step.
Fonts: **Sora** for headings, **Manrope** for body text and **JetBrains Mono** for small labels, all from Google Fonts.

```
index.html      page markup and content
styles.css      theme, layout, animations, responsive rules
script.js       flip notebook, theme, menu, filters, form, effects
assets/         favicon and design reference
portfolio.zip   packaged ZIP archive of the complete website
netlify.toml    Netlify config (publish root, headers)
.github/workflows/deploy-pages.yml   GitHub Pages deployment
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or: python3 -m http.server 8080
```

## Deploy

**Netlify:** connect the repo. No build command is needed and the publish directory is `.`. Netlify Forms picks up the contact form automatically.

**GitHub Pages:** push to `main`, then open **Settings → Pages → Source** and choose **GitHub Actions**. The workflow in `.github/workflows/deploy-pages.yml` publishes the site.

## Customise

- **Roles on the notebook:** edit the `roles` array in `script.js`, and the matching `.role-tab` buttons in `index.html`.
- **Social links, email, projects and certificates:** edit `index.html`. They are placeholder URLs for now.
- **Colours:** change the CSS variables at the top of `styles.css` (`:root` for dark, `[data-theme="light"]` for light).
