# Portfolio

My personal website: who I am, what I'm building, and what each project taught me.
I'm an economics student learning to work with data, and this site is where that work lives.

**Live site:** https://hannahvxu.github.io/portfolio/

## Built with

- **React + Vite**: the site is a set of small React components (`src/components`)
- **Plain CSS** with custom properties for theming, light/dark mode and scroll animations
- **GitHub Actions**: every push to `main` builds the site and deploys it to GitHub Pages

All of the text on the site comes from one file, [`src/data/content.js`](src/data/content.js),
so updating a project or a job never means touching layout code.

## Run it locally

```bash
npm install     # once, downloads the dependencies
npm run dev     # starts a local server at http://localhost:5173 that reloads as you edit
npm run build   # makes the production version in dist/
```

## Structure

```
src/
  data/content.js     ← all my info (edit this)
  components/         ← one file per section: Hero, About, Projects, ...
  hooks/useReveal.js  ← custom hook for the fade-in-on-scroll effect
  index.css           ← all styles; colours and fonts are variables at the top
.github/workflows/    ← the automatic deploy
```
