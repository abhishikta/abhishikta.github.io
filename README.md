# abhishikta.github.io

Personal portfolio, project showcase, experience highlights, and notes site built with static HTML, CSS, and JavaScript for GitHub Pages.

## Structure

- `index.html` — Semantic page structure (About, Featured Projects, Experience, Notes, Contact)
- `styles.css` — Warm editorial light design system, responsive layout, and print resume styles
- `script.js` — Navigation scroll-spy, project category filtering, clipboard copy, and interactive note reader drawer
- `assets/editorial-desk.jpg` — Hero illustration
- `favicon.svg` — Vector monogram icon
- `.nojekyll` — Serves static files directly without Jekyll processing

## Customizing Content

1. Update your bio, project links, experience entries, email (`hello@abhishikta.dev`), and LinkedIn URL in `index.html`.
2. Edit or add full note entries in `NOTES_DATA` inside `script.js`.
3. Preview locally with any static file server (e.g. `python3 -m http.server 8080`).

## Publishing to GitHub Pages

GitHub Pages currently serves from the `main` branch (`https://abhishikta.github.io/`).
When you are ready to publish changes from `dev`, open a pull request from `dev` to `main` or merge `dev` into `main`.