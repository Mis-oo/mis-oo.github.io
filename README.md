# Mison Gautam — Engineering Portfolio

A single-page engineering portfolio rebuilt from Mison Gautam’s CV (last updated December 6, 2026). Built with **React 19, TypeScript, and Vite 8**. All project and experience content comes from the CV. The project galleries use figures extracted from the project reports, in report order. The hand-drawn schematic illustrations of the methods are kept as a fallback when a project has no report figures.

## What is included

- An “instrument panel” design: mist paper, deep petrol ink, teal signal, amber event, IBM Plex Sans, Newsreader, and IBM Plex Mono.
- A signal-path hero built from the wildfire detection project.
- Filterable project index: 3 developed projects and 6 research topics.
- A project page for every project (`#project-<slug>`) with contributions, results, focus areas, and **slots for a GitHub repository and project files**.
- Education, coursework, academic achievements, technical toolkit, languages, and interests.
- Experience and service with ICT Foundation Nepal and DoEEE, Kathmandu University.
- Contact details, light and dark themes, responsive layouts, keyboard focus, reduced motion, and print-free project dialogs.
- SEO metadata, JSON-LD, sitemap, robots.txt, web manifest, custom 404 page, and a generated social image.

## Add GitHub links and files

All content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts). The CV has no GitHub profile URL, so the GitHub slots are empty by default and show a **“To add”** label.

1. **GitHub profile:** set `githubUrl` in `profile`.
2. **Project repository:** set `repoUrl` in each project object.
3. **Project files:** set `filesUrl` in each project object.

```ts
// Example
repoUrl: 'https://github.com/your-username/your-repo',
filesUrl: 'https://github.com/your-username/your-repo/tree/main/files',
```

When a URL is present, the project page shows an external link. When it is empty, the page shows a dashed placeholder with “Repository link to be added” or “Files link to be added”.

## Project reports

Each project has one PDF report at `public/reports/<slug>/report.pdf`. The `reportUrl` and `reportLabel` fields in `src/data/portfolio.ts` point to it. Each project also has 2–5 figures extracted from its report at `public/projects/<slug>/`, listed in the `images` field of each project. The project cards show the schematic sketch. The dialog shows the same sketch first, and a manual carousel of the report figures further down the page: drag or swipe, use the dots, the arrows, or the arrow keys. The **Open report** button in a project dialog opens a full-screen viewer. On small touch screens the PDF opens directly, because mobile browsers do not show PDFs inside an iframe well.

## Run locally

Requires Node 20.19+ or 22.12+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, then build dist/
npm run preview    # http://localhost:4173
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server on `0.0.0.0` |
| `npm run build` | Run TypeScript and build `dist/` |
| `npm run preview` | Serve the production build |
| `npm run make:icons` | Rebuild app icons from `public/favicon.svg` |
| `npm run make:og` | Rebuild `public/og-image.jpg` |

## Project structure

```text
.
├── assets-src/fonts/         local TTFs used to generate the social image
├── public/                   static files copied into dist
├── scripts/                  social image + icon generators
├── src/
│   ├── components/           Header, Hero, Work, ProjectDialog, About, Experience, Contact, Footer
│   ├── data/portfolio.ts     all CV content, project data, and link slots
│   ├── hooks/usePortfolio.ts theme, reveal, active section, scroll lock, local time
│   ├── styles/               tokens, layout, sections, dialog
│   ├── App.tsx
│   └── main.tsx
├── index.html
└── package.json
```

## Deploy to GitHub Pages

The site is set up for the `Mis-oo/mis-oo.github.io` repository at `https://mis-oo.github.io/`.

- Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
- The workflow runs `npm ci`, runs `npm run build`, and publishes `dist/` to the `gh-pages` branch.
- `clean: true` removes all old files from `gh-pages` before the new site is published.
- In GitHub, open **Settings → Pages** and keep **Source** set to **Deploy from a branch**, branch **`gh-pages`**, folder **`/ (root)`**.
- To deploy again without a new commit, open **Actions → Deploy to GitHub Pages → Run workflow** on `main`.

You can also run `npm run build` locally; it creates the same deployable `dist/` folder. `netlify.toml` and `vercel.json` are included for other hosts. Canonical, Open Graph, sitemap, and robots URLs use `https://mis-oo.github.io/`. Update those URLs and the `404.html` home link if the site moves to a different domain or sub-path.

## Checks

Run `npm run build` after edits. The build covers TypeScript and the Vite production bundle. No automated tests are included.
