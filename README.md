# Chisanucha Plumejai — Portfolio & Technical Writing

Static, zero-build, bilingual (`EN` / `TH`) portfolio and CV with a separate blog index (`writing.html`) and Markdown/KaTeX reader (`post.html`).

## Preview Locally

```bash
python -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/`.

## Structure

- `index.html`, `styles.css`, `app.js`, `data/content.js` — Main CV page (single source of truth in `data/content.js`)
- `writing.html`, `post.html`, `posts/*.md` — Standalone blog listing and article reader (uses `marked` + `KaTeX` CDN only on `post.html`)
- `404.html`, `robots.txt`, `assets/favicon.svg` — Static hosting polish
- `assets/profile.jpg` — Hero portrait
- `assets/logos/` — Official PNG/SVG marks (`pluop.png`, `officemate.png`, `central-retail.svg`, `rvconnex.png`, `kmutt-ci.svg`, `icarcv-2026.png`, `ieee.svg`, `oracle.svg`, `hackerrank.png`)
- `assets/media/` — Conference photos, paper figures, monochrome table PNGs (`table-*.png`), OFM diagrams, RV Connex UAV/SMT/AOI/OCR images, and SeoPlu dashboard + sample PDF
- `assets/posts/` — Local images referenced from `posts/*.md`

## Deploy

Upload the root folder directly (no build command needed) to Cloudflare Pages, GitHub Pages, or Vercel.
