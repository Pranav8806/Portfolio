# Pranav Sharma — Portfolio

A dark, futuristic developer portfolio built with React + Vite, featuring a
canvas-based animated neural-mesh background, glassmorphism UI, and
scroll-triggered motion via Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/       # One component per section, plus AnimatedBackground, Navbar, Footer, BackToTop
  data/              # projects.js, skills.js — edit these to update content
  assets/            # profile.jpg (your portrait)
  App.jsx
  main.jsx
  index.css          # design tokens + global styles
```

## Editing content

- **Projects:** edit `src/data/projects.js`. Leave `github: null` for any
  project without a public repo — the card will show a disabled "Code
  Private" state instead of a broken link.
- **Skills:** edit `src/data/skills.js`.
- **Profile photo:** replace `src/assets/profile.jpg`.
- **Colors / fonts:** edit the CSS custom properties at the top of
  `src/index.css`.
