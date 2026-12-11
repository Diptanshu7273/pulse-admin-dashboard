# Pulse: Responsive Admin Dashboard

**[Live demo →](https://diptanshu7273.github.io/pulse-admin-dashboard/)**

An admin dashboard built with **React only**. It uses no UI kit, chart library, router or icon pack. Everything (SVG charts, hash routing, icons, dark mode) is written from scratch with React hooks and plain CSS.

## Features

- **Visuals:** animated aurora background, glass cards with a gradient border that follows the cursor, glowing gradient buttons with a shine on hover, staggered entrance animations
- **Motion:** KPI numbers count up, line charts draw themselves in, bars grow, the donut spins in, and a progress ring fills toward the Q4 goal

- **Overview:** KPI cards with sparklines, an interactive line chart (revenue vs expenses), a bar chart and a donut chart, recent orders and an activity feed
- **Orders:** data table with search, status filters, column sorting, pagination and CSV export
- **Customers:** responsive card grid with search and an "active only" toggle
- **Settings:** profile form, light/dark theme switch, notification toggles
- **Responsive:** works from 320px phones up to wide desktops, with a slide-in sidebar on mobile
- **Dark and light themes:** dark by default, and your choice is remembered in `localStorage`
- **Accessible:** keyboard focus rings, ARIA labels, Escape closes the menu, respects reduced motion

## Tech

| What | How |
| --- | --- |
| UI | React 19 (hooks only) |
| Styling | Plain CSS: custom properties, glassmorphism, CSS-only animations |
| Charts | Hand-written SVG components (`src/components/Charts.jsx`) |
| Routing | ~10-line hash router (`useHashRoute` in `src/App.jsx`) |
| Build | Vite |

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build     # outputs to dist/
npm run preview
```

The build uses relative paths, so `dist/` can be deployed as-is to GitHub Pages, Netlify or Vercel.

## Deploy to GitHub Pages

```bash
npm run deploy    # builds and pushes dist/ to the gh-pages branch
```

## Structure

```
src/
  App.jsx              layout, sidebar, topbar, router, theme, cursor spotlight
  hooks.js             useCountUp (animated numbers), greeting
  data.js              mock data (seeded, deterministic)
  components/
    Charts.jsx         LineChart, BarChart, DonutChart, Sparkline
    Icon.jsx           inline SVG icon set
    StatusBadge.jsx
  pages/
    Overview.jsx  Orders.jsx  Customers.jsx  Settings.jsx
  index.css            theme tokens, components, breakpoints
```
