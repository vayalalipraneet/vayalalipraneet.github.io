# Praneet Vayalali: Portfolio

Personal portfolio site, live at <https://vayalalipraneet.github.io>. It is a static, single-page React site with no server and no framework.

## What to edit

| To change | Edit | Rebuild? |
|---|---|---|
| Publications, awards, research, education, skills, email and profile links | `data.js` | No |
| Hero, timeline, expertise cards, projects, section headings | `portfolio-min.jsx` | Yes |
| Page title, search description, link preview, fallback text | `index.html` | No |
| Colours, fonts, spacing, layout | `styles-min.css` | No |

Projects are in `portfolio-min.jsx`, not `data.js`.

## After an edit

1. **If you changed `portfolio-min.jsx`, rebuild** (requires Node.js):

   ```bash
   npx esbuild portfolio-min.jsx --loader:.jsx=jsx --minify --outfile=portfolio.js
   ```

   Commit both files. Never edit `portfolio.js` by hand.

2. **If you changed `data.js`, `portfolio.js` or `styles-min.css`, update the version tag.** In `index.html`, change every `?v=...` to a new value, such as today's date. Otherwise returning visitors may briefly get the old files.

3. **If you added or resized an image,** put its width and height in `IMG_DIMS` in `portfolio-min.jsx` so the page does not jump while loading, then rebuild. WebP at about 1200px wide is enough for project photos.

## Local preview

Serve the folder, then visit <http://localhost:8000>:

```bash
python -m http.server 8000
```

On macOS or Linux the command may be `python3`. Opening `index.html` directly does not work: browsers block the scripts and fonts, and only the plain fallback text appears.

## Publish

GitHub Pages serves the `main` branch, so anything pushed to `main` goes live within a minute or two. Work on `design-fixes`, check it with the local preview, then merge:

```bash
git switch design-fixes
git add -A
git commit -m "Describe the change"
git push origin design-fixes

git switch main
git pull --ff-only
git merge design-fixes
git push origin main
git switch design-fixes
```

## Files

- `index.html`: entry point, with meta and link preview tags, fallback text and script loading
- `portfolio-min.jsx`: page source
- `portfolio.js`: compiled output of `portfolio-min.jsx`, loaded by the page
- `data.js`: content lists (see the table above)
- `styles-min.css`: design tokens and all styles
- `fonts/`: self-hosted web fonts and their licences
- `images/`: photos and drawings; `og-card.jpg` is the 1200×630 link preview image
- `vendor/`: React and its licence. If you update these files, also update their `integrity` values in `index.html`, or the site will not load
- `favicon.svg`: site icon
- `robots.txt`, `sitemap.xml`: search engine hints
- `.nojekyll`: tells GitHub Pages to serve the files as they are

## Credits

- Images: Archer Aviation (Midnight), Volocopter GmbH (VoloCity, XPro), Henry Chervenka (rotor render). These belong to their owners and are not licensed for reuse from this repository.
- Fonts: Archivo, Inter Tight and IBM Plex Mono, under the SIL Open Font License.
- React, under the MIT License.
