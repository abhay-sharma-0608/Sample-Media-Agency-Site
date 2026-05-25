# Ape Media — Demo Website

## Setup

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/
    Cursor.jsx     — Custom cursor
    Footer.jsx     — Footer
    Navbar.jsx     — Navigation bar
    Reveal.jsx     — Scroll-reveal animation wrapper
  hooks/
    useInView.js   — Intersection Observer hook
  pages/
    Home.jsx       — Home page
    Services.jsx   — Services page
  App.jsx          — Router & layout
  main.jsx         — Entry point
  index.css        — Global styles & CSS variables
index.html
vite.config.js
package.json
```
