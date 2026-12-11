# Mohamed Mostafa — software developer portfolio

**Live:** https://mohamedmostafa-22.github.io/portfolio-software/

Static one-page site. No build step: plain HTML, CSS and a small JS file.

## Files
- `index.html` — the page (hero, education, skills, certifications, projects, contact)
- `styles.css` — all styling
- `main.js` — mobile menu, scroll reveal, nav highlighting
- `assets/portrait.jpg` — the hero portrait
- `assets/Mohamed-Mostafa-CV-Software.pdf` — the CV the Download Resume button serves

## Publish on GitHub Pages
1. Create a public repo named `portfolio-software` under MohamedMostafa-22.
2. Push these files to the root of `main` (index.html must sit at the top level, not in a subfolder).
3. Repo Settings → Pages → Source: Deploy from a branch, Branch: `main`, folder: `/ (root)`. Save.
4. The site appears at https://mohamedmostafa-22.github.io/portfolio-software/ after a minute or two.

## Vercel (alternative)
Drag the folder onto vercel.com/new. Framework preset "Other", no build command, output directory root.

## Changing the CV
Replace `assets/Mohamed-Mostafa-CV-Software.pdf` with a newer file of the same name; the button needs no edit.
