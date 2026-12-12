# Ryan Taswim Putra — Art & Design Portfolio 2026

Static HTML/CSS/JS version of the portfolio PDF. No build step, no dependencies (only the Montserrat web font from Google Fonts).

## Structure

```
index.html        single-page site
css/style.css     styles
js/main.js        active-section nav + image lightbox
images/           every picture from the PDF, as PNG (one folder)
favicon.svg
.nojekyll         tells GitHub Pages to serve files as-is
```

## Images

`images/` holds all pictures extracted from the PDF:

- **Descriptive names** (e.g. `brochure-mbbs.png`, `book-adikuasa-approved.png`): original embedded images, used on the site.
- **`render-*.png`**: pages made of composited or vector artwork with no single embedded picture (website mockup, website pages overview, Figma prototype, A.I.D.A. infographic, MYSA logo concept), rendered from the PDF at 1.5x.
- **`fragment-pXX-NNN.png`**: leftover slices and small pieces embedded in those composited pages (avatars, text strips, website slices). Not used on the site; safe to delete.

## Publish on GitHub Pages

1. Create a repository and upload the contents of this folder (so `index.html` is at the repo root).
2. Repository **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`.
3. The site goes live at `https://<username>.github.io/<repository>/`.

Uploading ~70 MB through the web UI may time out; use `git` or GitHub Desktop instead:

```
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

## Editing

- Text lives in `index.html`. Each image is a `<figure>` with an `alt` description and an optional caption.
- Colours and spacing are CSS variables at the top of `css/style.css`.
- Click any image on the page to open the lightbox (arrow keys to browse, Esc to close).
