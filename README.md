# Nikhil Madaan — Personal Website

Source for [madaan-nikhil.github.io](https://madaan-nikhil.github.io/), a lightweight static personal & research website built with semantic HTML, modern CSS, and vanilla JavaScript.

## Structure

- `index.html` — Page content and structured metadata (About, News, Experience, Publications, Selected Projects, Education & Honors)
- `assets/css/styles.css` — Minimal editorial light/dark design system
- `assets/js/main.js` — Theme toggle, section scroll-spy, filters, expandable abstracts/BibTeX copy, and figure lightbox
- `assets/img/` — Portrait avatar, SVG monogram favicon, and publication figures
- `uploads/` — Downloadable CV PDF
- `.github/workflows/publish.yaml` — Automated GitHub Pages deployment on push to `main`

## Local Preview

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).
