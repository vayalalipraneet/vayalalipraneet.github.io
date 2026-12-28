# Praneet Vayalali — Portfolio

Personal portfolio site, deployed at <https://vayalalipraneet.github.io>.

## Files

- `index.html` — entry point (meta/Open Graph tags, static fallback content, script loading)
- `portfolio-min.jsx` — React app source (edit this)
- `portfolio.js` — compiled, minified output of `portfolio-min.jsx` (loaded by the page; do not edit by hand)
- `styles-min.css` — design system + section styles
- `data.js` — biography, experience, publications, awards, skills (single source of truth)
- `fonts/` — self-hosted web fonts and their licences
- `images/` — photos and placeholders referenced by the page
- `images/og-card.jpg` — 1200×630 social preview image (Open Graph / Twitter card)
- `favicon.svg` — site icon
- `robots.txt`, `sitemap.xml` — crawler hints

## Build

The page loads the precompiled `portfolio.js`, not the JSX. After editing `portfolio-min.jsx`, rebuild (requires Node.js):

```bash
npx esbuild portfolio-min.jsx --loader:.jsx=jsx --minify --outfile=portfolio.js
```

Commit both `portfolio-min.jsx` and `portfolio.js`.

## Local preview

The site is static — just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

then visit <http://localhost:8000>.

## Deploy

GitHub Pages serves from `main` by default. To preview a redesign on a dev branch first:

```bash
git checkout -b dev
git add -A
git commit -m "Redesign portfolio"
git push -u origin dev
```

Then in repo Settings → Pages, temporarily switch the source to `dev` to verify, then merge to `main` when ready.

## Edit content

All copy lives in `data.js`. Updating a publication, project, or skill is a one-line edit there — no need to touch the JSX.
