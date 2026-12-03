# radcontext.github.io

Project homepage for **RadContext**, served at https://radcontext.ai: clinical context-grounded radiology AI (Sohn Lab, UCSF Radiology & Biomedical Imaging).

Static site, no build step. GitHub Pages serves `index.html` from the repo root (`.nojekyll` disables Jekyll).

```
index.html                 single-page site
assets/css/style.css       styles (light + dark themes)
assets/js/main.js          theme toggle, chart reveal, BibTeX copy
assets/img/                logo.svg (header, footer, favicon), feedback-interface screenshot,
                           poster thumbnail, og-image.png for link previews
                           (the hero logo and both diagrams are inline SVG in index.html)
assets/fonts/              Plus Jakarta Sans (self-hosted, upright variable font)
assets/pdf/                NeurIPS 2026 GenAI4Health poster
```

Preview locally: `python3 -m http.server` and open http://localhost:8000.

Content sources: the Radiology multireader study (doi:10.1148/radiol.253238) and the
GenAI4Health @ NeurIPS 2026 workshop paper/poster (openreview.net/forum?id=a9FqM2hQRz).
