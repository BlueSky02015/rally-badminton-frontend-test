# Rally — Badminton Community Frontend

Production-ready React frontend for the Rally badminton community platform, built with Vite.
Implements the "Rally" design system: court-blue / smash-coral palette, Bebas Neue + Inter + JetBrains Mono type scale.

## Stack
- **React 18** + **React Router 6**
- **Vite** — build tooling
- Plain CSS with design tokens (`src/styles/tokens.css`) — no framework lock-in, easy to hand to any designer/dev

## Getting started
```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build to /dist
npm run preview   # preview the production build
```

## Folder structure
```
src/
  components/
    ui/            Reusable primitives: Button, Card, Tag, Input, Select,
                    Checkbox, Radio, Field (label+hint+error wrapper)
    icons/          Custom line-icon set (SVG, matches design system)
    layout/         Navbar (with accessible mobile menu), Footer
    EventCard.jsx   Domain component: one event/session
    PlayerCard.jsx  Domain component: one player looking for a game
  pages/            One file per route: Home, Events, FindPlayers, Members, Membership
  data/
    mockData.js     Placeholder data — shaped like a future API/Supabase response,
                     swap for real fetches without touching component code
  styles/
    tokens.css      Design tokens (color, type, spacing) as CSS custom properties
    global.css      Reset, base styles, focus states, skip link
```

## Accessibility notes
- Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`, one `<h1>` per page
- Skip-to-content link for keyboard users
- Visible focus rings on all interactive elements (`:focus-visible`)
- Mobile nav toggle uses `aria-expanded` / `aria-controls`; closes on `Escape`
- Form fields pair `<label for>` with input `id`; errors use `role="alert"` and `aria-describedby`
- Card lists use `role="list"` / `role="listitem"` for consistent screen-reader announcement
- Respects `prefers-reduced-motion`

## Next steps to make this production-live
1. Replace `src/data/mockData.js` with real API calls (e.g. Supabase client) — component props are already shaped to match.
2. Wire the "Join our WhatsApp group" button to your actual group invite link.
3. Add authentication (member login/signup) before gating the Membership payment flow.
4. Connect the membership form to a real payment provider (e.g. Stripe Checkout) instead of the current client-side-only validation demo.
