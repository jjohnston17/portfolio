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

## Live site
- Professional homepage: https://jjohnston17.github.io/portfolio/
- Résumé: https://jjohnston17.github.io/portfolio/resume.html
- From-scratch page: https://jjohnston17.github.io/portfolio/cosmos/
- Web app: https://jjohnston17.github.io/portfolio/app/slingshot.html

Hosted on GitHub Pages from the `main` branch.
