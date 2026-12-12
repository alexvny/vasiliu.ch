# vasiliu.ch

Personal website of Alexandru Vasiliu, Domain Architect PLM & CAD. Served by GitHub Pages from the `main` branch at https://vasiliu.ch.

One page under a night sky: name and role, three constellations as shortcuts (Journey, Today, Contact), then the sections themselves. Everything is readable by scrolling; clicks only add detail.

## Design principles

- **No build step, no framework, no dependencies.** HTML, CSS and small vanilla ES modules. What is in the repository is exactly what is served; nothing to install or keep patched.
- **Progressive enhancement.** The page is complete without JavaScript: journey stages open with native `<details>`. JavaScript only adds the theme switch, the starfields and the line between the journey stars.
- **Accessible.** Semantic landmarks, skip link, visible keyboard focus, WCAG AA contrast in both themes, all motion off under "reduce motion". Checked with html-validate and axe-core.
- **Private.** Fonts and images are self-hosted. No cookies, no analytics. The only stored value is the theme choice (`localStorage` key `theme`).
- **One source of truth for the brand.** All colours live in `assets/css/tokens.css`.

## Structure

| Path | Purpose |
|---|---|
| `index.html` | All content: hero, Journey, What I do today, Contact |
| `404.html` | Page shown by GitHub Pages for unknown URLs |
| `assets/css/tokens.css` | Fonts, colours for both themes (`light-dark()`), section colours |
| `assets/css/base.css` | Reset, typography, header, footer, shared section layout |
| `assets/css/hero.css` | Sky, name, constellations, ridge horizon |
| `assets/css/sections.css` | Journey constellation, Today blocks, Contact links |
| `assets/js/boot.js` | Runs in `<head>`: applies the saved theme before first paint |
| `assets/js/main.js` | Starts each feature independently (a failure in one does not stop the others) |
| `assets/js/theme.js` | Light/dark switch, remembered per visitor |
| `assets/js/sky.js` | Starfield canvases (`data-sky`, optional `data-sky-density` / `data-sky-height`) |
| `assets/js/journey.js` | Draws the dashed line through the journey stars |
| `assets/js/motion.js` | Shared "reduce motion" check |
| `assets/fonts/` | Jost (headings) and Inter (body), SIL Open Font License |
| `assets/img/` | AV logo mark (stroke 5) and social preview image |
| `favicon*`, `apple-touch-icon.png` | Browser and phone icons (stroke 10) |
| `CNAME`, `.nojekyll` | GitHub Pages: custom domain, serve files as they are |

## Conventions

- `data-area="journey|today|contact"` gives a section and its children their colour as `--area` (text) and `--area-glow` (on the sky).
- Constellation emblems are `<symbol>`s at the top of `<body>`, reused with `<use>`.
- A journey stage is an `<li class="stage">`: a `<details>` whose `<summary class="stage-card">` holds place, title and first sentence, with the rest as a `<p>` after it; a stage with nothing more uses `<div class="stage-card">`. Add `is-now` to the current stage. The rising layout supports four stages; for more, add a `margin-top` step in `sections.css`.
- A future Writing or Interests section goes between Today and Contact, with its own `data-area` colour and a constellation in the hero.

## Editing text

Edit `index.html` (on GitHub: open the file and click the pencil icon), commit on a branch and open a pull request, or commit directly to `main` for small changes. GitHub Pages publishes `main` within a minute or two.

## Checks before merging

```sh
npx html-validate index.html 404.html   # HTML validity
python3 -m http.server 8000             # local preview at http://localhost:8000
```

Check both themes, a phone width, and the page with JavaScript turned off.

## Hosting

- GitHub Pages: Settings → Pages → Deploy from branch `main`, folder `/ (root)`; custom domain `vasiliu.ch`; Enforce HTTPS.
- DNS at Infomaniak: apex `A`/`AAAA` records to GitHub Pages, `www` `CNAME` to `alexvny.github.io`. Mail records (MX, SPF, DKIM, DMARC) are separate and must stay unchanged.
