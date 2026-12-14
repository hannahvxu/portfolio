# Learning roadmap

Work through these in order. Each step ends with a commit, so your GitHub history
shows steady progress (recruiters do look at that green contribution graph).

## Phase 1: Get the site live (week 1)

1. **Install the tools.** [Git](https://git-scm.com/downloads), [Node.js LTS](https://nodejs.org),
   and [VS Code](https://code.visualstudio.com). Check with `git --version` and `node --version`.
2. **Run it locally.** In this folder: `npm install`, then `npm run dev`, then open the link.
3. **Make it yours.** Edit `src/data/content.js`. Save, and watch the page update instantly.
   Put a `resume.pdf` in `public/`.
4. **First commit.** `git add .` → `git commit -m "add my info"` → `git push`.
5. **Turn on Pages.** Repo → Settings → Pages → Source: *GitHub Actions*. Watch the Actions tab
   build and deploy. Your site is live.

You now know: Git basics, the terminal, npm, and what a CI/CD pipeline is.

## Phase 2: Understand the code (weeks 2 to 3)

Read each file with its comments, then change something on purpose:

- `index.css`: change `--accent` to a new colour. Learn CSS variables, flexbox, grid.
- `components/Projects.jsx`: see how `.map()` turns the projects array into cards. Add a field
  (e.g. `image`) to `content.js` and show it on the card. This is React **props**.
- `hooks/useReveal.js`: the fade-in effect. Learn `useState`, `useEffect`, `useRef`.
- Stretch: add a new section (e.g. "Coursework") as its own component.

Free resources: [react.dev/learn](https://react.dev/learn), [MDN CSS basics](https://developer.mozilla.org/en-US/docs/Learn/CSS).

## Phase 3: First econ data project (weeks 3 to 6), the one that matters most

A separate repo, e.g. `inflation-close-to-home`:

1. Get a free [FRED API key](https://fred.stlouisfed.org/docs/api/api_key.html).
2. In a Jupyter notebook: pull CPI series with Python (`fredapi` or `requests`),
   clean them with **pandas**, chart them with **matplotlib** or **plotly**.
3. Write up the question, method and finding in the README, with the charts.
4. Add it to `content.js` with `status: 'done'` and a link.
5. Stretch: export a chart as JSON and draw it live on the website.

## Phase 4: Level up (ongoing)

- **SQL**: load a dataset into SQLite or DuckDB and answer questions with queries.
- **Regression**: `statsmodels` OLS on real data (e.g. minimum wage vs. employment by state).
- **Automation**: a GitHub Action that re-pulls the FRED data every month.
- **Your own domain** (~$12/yr) pointed at GitHub Pages.

## Résumé lines you can honestly claim as you go

After Phase 1–2:
> Designed and built a personal portfolio website with React, Vite and CSS; set up automated
> deployment with GitHub Actions (CI/CD) to GitHub Pages.

After Phase 3:
> Analyzed regional inflation using Python (pandas, matplotlib) and the FRED API, comparing CPI
> components across [N] years; published code and findings on GitHub.

Skills section: Python (pandas, matplotlib), Git/GitHub, React, HTML/CSS, Excel, [SQL, Stata, R as learned].
