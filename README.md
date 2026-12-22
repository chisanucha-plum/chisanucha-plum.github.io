# Chisanucha Plumejai — Portfolio & Technical Writing

Static, zero-build, bilingual (`EN` / `TH`) portfolio and technical blog hosted on GitHub Pages: `https://chisanucha-plum.github.io/`.

## Preview Locally

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/`.

## Folder Structure

```text
index.html              Main CV page
writing.html            Blog index
post.html               Markdown + KaTeX reader (uses marked + KaTeX CDN)
404.html                Root-relative not-found page
robots.txt, .nojekyll   GitHub Pages config (serves raw posts/*.md)
css/
  styles.css            Single stylesheet (design tokens + responsive layout)
js/
  app.js                Renders main CV sections, carousels, and modal
  writing.js            Renders post list on writing.html
  post.js               Loads and renders posts/*.md on post.html
data/
  content.js            Single source of truth for EN/TH copy, links, and media
posts/
  *.md                  Technical articles
assets/
  favicon.svg
  profile.jpg           Hero portrait and og:image
  logos/                Organization, university, and certification marks
  media/
    publication/        ICARCV 2026 photos, paper figures, benchmark tables
    pluop/              POS PoC video/flow, Callsiam diagram, SeoPlu UI/PDF
    officemate/         NeXCRM and NeXCHAT architecture diagrams
    rvconnex/           UAV, SMT/AOI, and OCR web app images
  posts/                Local images used by posts/*.md
```

## Deploy

Push to `main` on `chisanucha-plum/chisanucha-plum.github.io`. No build step is required.
