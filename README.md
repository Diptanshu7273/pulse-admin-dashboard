## Hire me

I’m available for React landing pages, dashboards, and responsive frontend development.

[Fiverr React Gig](https://www.fiverr.com/s/WeozA4E)

# Pulse: Responsive Admin Dashboard

**[Live demo](https://pulse-admin-dashboard-nine.vercel.app)** · **[Source code](https://github.com/Diptanshu7273/pulse-admin-dashboard)** · [Mirror on GitHub Pages](https://diptanshu7273.github.io/pulse-admin-dashboard/)

![Pulse dashboard overview](docs/screenshots/overview.jpg)

## What it does

Pulse is the front end of an admin dashboard for a small online business. It shows sales figures, charts, a list of orders and a list of customers, and has a settings page. It is a portfolio project: all the numbers, orders and customers are sample data generated in the browser (`src/data.js`). It has no backend, login or database.

It is built with **React only**. It uses no UI kit, chart library, router or icon package. The charts, page routing and icons are written from scratch.

## Technologies used

| Area | What's used |
| --- | --- |
| UI | React 19 (function components and hooks) |
| Language | JavaScript (JSX) |
| Styling | Plain CSS with custom properties for theming, CSS Grid and Flexbox, media queries |
| Charts | Hand-written SVG components (`src/components/Charts.jsx`) |
| Routing | A small hash-based router (`useHashRoute` in `src/App.jsx`) |
| Icons | Inline SVG (`src/components/Icon.jsx`) |
| Font | Plus Jakarta Sans from Google Fonts |
| Build tool | Vite |
| Hosting | Vercel (main), GitHub Pages (mirror) |

## Main features

**Overview page**
- Welcome banner with a progress ring that fills to the Q4 goal
- Four KPI cards (revenue, orders, new customers, conversion) whose numbers count up on load, each with a small trend line
- Revenue vs expenses line chart with a hover tooltip and a draw-in animation
- Sales-by-channel donut chart that highlights a segment on hover
- Weekly visitors bar chart that highlights the busiest day
- Table of the five most recent orders and an activity timeline

**Orders page**
- Search by order number, customer or product
- Filter by status (Paid, Pending, Refunded, Failed)
- Sort by any column, ascending or descending
- Pagination, 10 rows per page
- Export the current filtered and sorted list to a CSV file

**Customers page**
- Card grid of customers with order count, total spent and city
- Search by name or city, and an "Active only" toggle

**Settings page**
- Profile form with validation of required fields and email format
- Light/dark theme switch
- Notification toggles

**Across the app**
- **Responsive layout.** On screens narrower than 960px the sidebar becomes a slide-in menu. Below 640px the layout stacks into one column and less important table columns are hidden.
- **Dark and light themes.** Dark is the default. The choice is saved in `localStorage`.
- **Visual effects.** Animated background, frosted-glass cards with a border glow that follows the cursor, gradient buttons.
- **Accessibility.** Keyboard focus outlines, ARIA labels on icon buttons, Escape closes the mobile menu. All animations are turned off when the system "reduce motion" setting is on.

**What is visual only:** the top search bar, notification bell, "Export report" and "Upgrade now" buttons have no action behind them. The Settings form shows a "Saved" message but does not store anything.

## Screenshots

| Orders | Customers |
| --- | --- |
| ![Orders page with search, filters and sortable table](docs/screenshots/orders.jpg) | ![Customers page with card grid](docs/screenshots/customers.jpg) |

| Settings | Phone layout (500px wide) |
| --- | --- |
| ![Settings page with profile form and theme switch](docs/screenshots/settings.jpg) | ![Overview page in the single-column phone layout](docs/screenshots/mobile.jpg) |

## Run it locally

You need Node.js 20 or newer.

```bash
git clone https://github.com/Diptanshu7273/pulse-admin-dashboard.git
cd pulse-admin-dashboard
npm install
npm run dev
```

Then open http://localhost:5173.

## Build and deploy

```bash
npm run build     # production build in dist/
npm run preview   # serve the build locally
npm run deploy    # build and publish dist/ to the gh-pages branch (GitHub Pages)
npx vercel --prod # deploy to Vercel (needs `npx vercel login` once)
```

Vercel detects Vite automatically: build command `npm run build`, output folder `dist`.

## Project structure

```
src/
  App.jsx              layout, sidebar, top bar, router, theme, cursor glow
  hooks.js             useCountUp (animated numbers), greeting
  data.js              sample data (seeded, so it is the same on every load)
  components/
    Charts.jsx         LineChart, BarChart, DonutChart, Sparkline, ProgressRing
    Icon.jsx           inline SVG icon set
    StatusBadge.jsx
  pages/
    Overview.jsx  Orders.jsx  Customers.jsx  Settings.jsx
  index.css            theme tokens, components, animations, breakpoints
docs/screenshots/      images used in this README
```
