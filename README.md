# vasiliu.ch

Personal website of Alexandru Vasiliu, Domain Architect PLM & CAD. Served by GitHub Pages from the `main` branch at https://vasiliu.ch.

The site tells one story, **Run · Grow · Transform**: a night-sky overview with three clickable constellations, each opening its own view.

## Design principles

- **No build step, no framework, no dependencies.** HTML, CSS and small vanilla ES modules. What is in the repository is exactly what is served; nothing to install or keep patched.
- **Progressive enhancement.** Without JavaScript (or if a script fails) every section is readable as one long page. JavaScript only adds the views, the map selection, the before/after switch, the theme switch and the starfield.
- **Accessible.** Semantic landmarks, skip link, visible keyboard focus, focus moved to the new view's heading, WCAG AA contrast in both themes, all motion off under "reduce motion". Checked with html-validate and axe-core.
- **Private.** Fonts and images are self-hosted. No cookies, no analytics. The only stored value is the theme choice (`localStorage` key `theme`).
- **One source of truth for the brand.** All colours live in `assets/css/tokens.css`.

## Structure

| Path | Purpose |
|---|---|
| `index.html` | All content: overview (hero, About me, Contact) and the Run, Grow, Transform views |
| `404.html` | Page shown by GitHub Pages for unknown URLs |
| `assets/css/tokens.css` | Fonts, colours for both themes (`light-dark()`), area colours |
| `assets/css/base.css` | Reset, typography, header, footer, page modes |
| `assets/css/hero.css` | Sky, name, artefacts, ridge horizon, view transitions |
| `assets/css/views.css` | Domain map, before/after, portfolio lanes, phases, project cards |
| `assets/js/boot.js` | Runs in `<head>`: applies the saved theme before first paint |
| `assets/js/main.js` | Starts each feature independently (a failure in one does not stop the others) |
| `assets/js/router.js` | Shows the overview or one view, based on the URL hash |
| `assets/js/theme.js` | Light/dark switch, remembered per visitor |
| `assets/js/sky.js` | Starfield canvas (twinkles only when motion is allowed and the hero is visible) |
| `assets/js/domain-map.js` | Explorable map in the Run view |
| `assets/js/compare.js` | Before/after switch in the Grow view |
| `assets/js/hash.js`, `motion.js` | Small shared helpers |
| `assets/fonts/` | Jost (headings) and Inter (body), SIL Open Font License |
| `assets/img/` | AV logo mark (stroke 5) and social preview image |
| `favicon*`, `apple-touch-icon.png` | Browser and phone icons (stroke 10) |
| `CNAME`, `.nojekyll` | GitHub Pages: custom domain, serve files as they are |

## Conventions

- `data-home` marks overview sections; `data-view` marks a view. The router shows one or the other.
- A hash that names a view, or any element inside it (`#run`, `#run-erp`), opens that view. Every other hash shows the overview. Ids inside a view start with the view's id.
- `data-area="run|grow|transform"` gives an element and its children the area colour as `--area` (text) and `--area-glow` (on the sky).
- Constellation emblems are `<symbol>`s at the top of `<body>`, reused with `<use>`.
- Comments starting with `EDIT:` in `index.html` mark placeholder text to replace.

### Adding a view

1. Add a `<section class="view" id="…" data-view data-area="…">` with a heading marked `data-view-heading tabindex="-1"`.
2. Link to it from the header nav and, if wanted, add an artefact in the hero.
3. For a new area colour, add `--…-ink` / `--…-glow` tokens and a `[data-area="…"]` rule in `tokens.css`.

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
