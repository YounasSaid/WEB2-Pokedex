# Pokédex

A Pokédex web application built for the WEB2 course at VIA University College.

🔗 **Live demo:** https://younassaid.github.io/WEB2-Pokedex/

## Features

- Browse all Pokémon with pagination (Previous / Next, 20 per page)
- Click a Pokémon to see detailed information:
  - Types (with color-coded badges)
  - Base stats with visual bars
  - Abilities (including hidden)
  - Height and weight
  - Front/back/shiny sprites
- Multiple pages (Pokédex, Detail, About) with client-side routing
- Responsive design for mobile and desktop

## Tech Stack

- **Vite** — build tool / dev server
- **React 19** — UI
- **React Router 7** (`createHashRouter`) — client-side routing, hash-based so it works on GitHub Pages
- **PokéAPI** (`https://pokeapi.co/api/v2/`) — data source
- **gh-pages** — deployment to GitHub Pages

## Project structure

```
src/
  main.jsx              # Router setup (createHashRouter)
  index.css             # Global styles
  components/
    Layout.jsx          # Navbar + <Outlet/>
    PokemonCard.jsx     # Grid item
    Pagination.jsx      # Previous/Next controls
  pages/
    Pokedex.jsx         # List view with pagination
    PokemonDetail.jsx   # Detail view for a single Pokémon
    About.jsx           # About page
```

## Running locally

```bash
npm install
npm run dev
```

The app is served on `http://localhost:5173/WEB2-Pokedex/`.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run deploy` | Build and publish to `gh-pages` branch |
