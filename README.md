# Joseph Johnston: Final Web Project

| Page | Path | What it is |
|---|---|---|
| Professional home | `index.html` | Bootstrap 5 portfolio |
| Résumé (HTML) | `resume.html` | Bootstrap résumé, printable |
| From-scratch page | `cosmos/index.html` + `cosmos/cosmos.css` | Hand-written HTML/CSS, no Bootstrap |
| AI-built web app | `app/slingshot.html` | Single-file orbital gravity puzzle game |

## Requirement checklist (from-scratch page)
- Unordered list inside an ordered list: "The eight planets" (`ol.planet-list` > `ul`)
- Images not from Bootstrap: `cosmos/img/*.svg` (hand-made illustrations)
- Embedded YouTube video: NASA "Introduction to Webb" (`#webb`)
- On-page anchors: table of contents, hero buttons, back-to-top
- Custom background: `#070b1e` plus a CSS starfield
- Linked stylesheet `cosmos.css`: many style rules, font colors, font families, plus divs `.site-header`, `.hero`, `.wrapper`, `.toc`, `.card`, `.split`, `.facts`, `.site-footer`
- Live, interactive Tableau viz: "Exoplanet #VOTD" by Han (`#exoplanets`)
- Links back to the professional pages (header nav and "About me" card) and to the web app

## Slingshot (web app)
10 levels plus a sandbox. Real inverse-square gravity, moving moons and targets, black holes, repulsors, asteroid belts, star ratings saved in localStorage, synthesized sound effects. Every level was checked as beatable with a brute-force solver (`window.__solve(levelIndex)` in the console).

## Before you submit
1. Replace the LinkedIn/GitHub URLs in `index.html` (search for `TODO`).
2. Publish on GitHub Pages:
   - Create a public repo (e.g. `your-username.github.io` or any name).
   - Upload the **contents** of this folder (so `index.html` is at the repo root).
   - Settings → Pages → Source: "Deploy from a branch" → `main` / `(root)` → Save.
   - URLs: `https://<user>.github.io/<repo>/`, `.../cosmos/` (scratch page), `.../app/slingshot.html` (app).
3. The YouTube video only plays once the site is hosted (as the assignment notes).
