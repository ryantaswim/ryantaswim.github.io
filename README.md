# Ryan Taswim — portfolio

Plain HTML and CSS. No build step, no dependencies. Open `index.html` to preview it locally.

## Publish on GitHub Pages

1. Create a public repository on GitHub.
2. Upload the **contents** of this folder to the `main` branch. `index.html` must sit at the top level of the repository, not inside a subfolder.
3. In the repository, go to Settings → Pages. Under Build and deployment, set Source to **Deploy from a branch**, pick `main` and `/ (root)`, then Save.
4. After a minute or two the site is live at `https://<username>.github.io/<repository>/`. Name the repository `<username>.github.io` to get `https://<username>.github.io/` instead.

Every link is relative, so the site works at either address and when opened straight from disk.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Past works (home) |
| `about.html`, `employment.html`, `contact.html` | Main pages |
| `works/` | One page per project (13) |
| `images/works/` | Project images, 1400 × 788 JPG |
| `assets/style.css` | All styling (compiled Tailwind CSS) |
| `assets/contact.js` | Contact form: opens the visitor's email app with the message filled in |
| `assets/favicon.svg`, `assets/icon-180.png` | Browser tab icon and phone home-screen icon |
| `assets/og.jpg` | 1200 × 630 share image (see below) |

Fonts (Newsreader, Outfit) load from Google Fonts and fall back to the system serif and sans-serif if offline.

## Editing

- **Text:** edit the `.html` files directly.
- **Images:** replace the file in `images/works/` with one of the same name. Keep 1400 × 788 to preserve the layout.
- **New project:** copy a file in `works/`, change its text and image paths, add a card to `index.html`, and update the Previous / Next links on the neighbouring project pages.
- **Styling:** `style.css` only contains the Tailwind classes the site already uses. A class that is not already in it will have no effect.

## Link previews

Social sites need an absolute URL for the share image. Once the site is live, add this line inside `<head>` on each page, with your real address:

```html
<meta property="og:image" content="https://<username>.github.io/<repository>/assets/og.jpg">
```
