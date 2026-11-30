# abhishikta.github.io

Executive & academic profile showcasing bio, career growth trajectory, external publications/papers, and invited talks.

## Editing Your Bio, Career, Papers & Talks

All content lives in a single structured file: **[`profile-data.js`](./profile-data.js)** — no HTML or CSS edits needed.

- **`bios`**: Edit `full`, `short`, and `speaker` (3rd-person conference bio) paragraphs.
- **`externalProfiles`**: Add links to Google Scholar, ORCID, LinkedIn, GitHub, Semantic Scholar, Substack, etc. Source domains are extracted and badged automatically.
- **`career`**: Group roles by organization to highlight promotions, scope expansions, and measurable impacts along a connected progression rail.
- **`publications`**: Add papers, preprints, and external essays with `primaryUrl`, `links` (e.g. IEEE, ACM, arXiv, GitHub), `summary` (expandable abstract), and optional `bibtex`.
- **`talks`**: Add keynotes, conference talks, and panels with external links to video recordings, slide decks, and event pages.

## Local Preview

```bash
python3 -m http.server 8080
```