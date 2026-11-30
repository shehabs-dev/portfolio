# Shehab Saber, Flutter Developer portfolio

Static site (HTML, CSS, vanilla JS). No build step, no Firebase, no backend. Deployed to GitHub Pages by `.github/workflows/static.yml`.

Live: https://shehabs-dev.github.io/portfolio/

## Where content lives
| Edit this | To change |
| --- | --- |
| `data/profile.js` | name, contact, summary, engineering approach, education |
| `data/skills.js` | skill groups |
| `data/projects.js` | projects and case studies |
| `assets/files/Shehab_Saber_CV.pdf` | the CV (source of truth for all content) |

## Add a project
1. Add an object to `data/projects.js` (set `github` / `demo` only when the URL is real).
2. Copy `projects/notes/` to `projects/<slug>/` and change `PROJECT_SLUG`, `<title>`, and description.
3. Put images in `assets/images/projects/` (use .webp, max ~1200px wide).

## Preview locally
`python3 -m http.server` then open http://localhost:8000

## Image sizes (.webp, each under about 150 KB)
| Image | Size |
| --- | --- |
| Project cover (card thumbnail + case-study header) | 1200 x 675 px (16:9) |
| Gallery screenshots | 600 x 1218 px, portrait |
| Profile photo | about 534 x 467 px |
| Social preview | 1200 x 630 px |
