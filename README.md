# vasiliu.ch

Personal website of Alexandru Vasiliu, Domain Architect PLM & CAD. Served by GitHub Pages from the `main` branch at https://vasiliu.ch.

## Design principles

- **Plain HTML and CSS, no build step, no JavaScript.** What is in the repository is exactly what is served. Nothing to install, nothing to keep patched.
- **No third-party requests.** Fonts and images are hosted with the site. No cookies, no analytics, no tracking.
- **Accessible by default.** Semantic landmarks (`header`, `nav`, `main`, labelled `section`s, `footer`), skip link, visible keyboard focus, reduced-motion support, WCAG AA contrast. Checked with axe-core.
- **One source of truth for the brand.** Colours, fonts and radii are CSS custom properties at the top of `assets/styles.css`.

## Structure

| Path | Purpose |
|---|---|
| `index.html` | The page: hero, about, what I do, expertise, contact |
| `404.html` | Page shown by GitHub Pages for any unknown URL |
| `assets/styles.css` | All styling; brand tokens in `:root` |
| `assets/fonts/` | Jost (headings) and Inter (body), variable WOFF2, SIL Open Font License (`OFL-*.txt`) |
| `assets/img/av-mark.svg` | AV ridge logo (stroke 5) |
| `assets/img/og-image.png` | Preview image when the link is shared (LinkedIn, Teams) |
| `favicon.svg`, `favicon-16.png`, `favicon-32.png`, `apple-touch-icon.png` | Browser and phone icons (stroke 10) |
| `CNAME` | Custom domain for GitHub Pages |
| `.nojekyll` | Tells GitHub Pages to serve files as they are |

Paths in `index.html` are relative so the page also works in a local preview; `404.html` uses absolute paths because it is served at any depth.

## Editing

1. Edit `index.html` (on GitHub: open the file, click the pencil icon).
2. Commit to a branch and open a pull request, or commit directly to `main` for small text changes.
3. GitHub Pages publishes `main` within a minute or two.

### Adding the LinkedIn link later

Add the button next to "Get in touch" in the hero and the link next to the email in Contact:

```html
<a class="btn btn-ghost" href="https://www.linkedin.com/in/YOUR-ID/" rel="me">LinkedIn</a>   <!-- hero -->
<a href="https://www.linkedin.com/in/YOUR-ID/" rel="me">LinkedIn</a>                          <!-- contact -->
```

Brand changes (colours, spacing, fonts) go in the `:root` block of `assets/styles.css`, not in individual rules.

## Checks before merging

```sh
npx html-validate index.html 404.html   # HTML validity
python3 -m http.server 8000             # local preview at http://localhost:8000
```

## Hosting

- GitHub Pages: Settings → Pages → Deploy from branch `main`, folder `/ (root)`; custom domain `vasiliu.ch`; Enforce HTTPS.
- DNS at Infomaniak: apex `A`/`AAAA` records to GitHub Pages, `www` `CNAME` to `alexvny.github.io`. Mail records (MX, SPF, DKIM, DMARC) are separate and must stay unchanged.
