# Jonas & Ellie — Wedding Website

Vue 3 + Vite version of the wedding site for Château de Veullerot, 21–25 June 2027.

## Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production site is written directly to `docs/` and can be hosted anywhere
(Netlify, Vercel, GitHub Pages, any static file host). For GitHub Pages, commit
and push the updated `docs/` folder to publish it.

`docs/` is generated — don't edit it by hand. There is no separate `dist/` build.

## Project structure

```
index.html               Vite entry point
src/
  main.js                App bootstrap
  App.vue                Page shell + navigation state
  style.css              Base styles and shared UI primitives
  composables/
    useI18n.js           EN/DE language state (persisted in localStorage)
    useNavigation.js     Current page + navigation
  data/
    translations.js      All EN/DE strings
    schedule.js          Itinerary rows per language
    rooms.js             Room assignments (imports photos)
    floorplans.js        Floor plan images
    site.js              Addresses, maps links and gallery images
  assets/
    rooms/               Room photos (extracted from the original HTML)
    floorplans/          Floor plans (extracted from the original HTML)
  components/            Header, room card, floor plan viewer
  pages/                 Welcome, Info, Château & Rooms, Itinerary, Area Guide
```

## Styles

- `src/style.css` holds the design tokens, reset, layout helpers and shared
  primitives (`.section`, `.card`, `.button`, `.grid-2`, `.rule-title`, etc.).
- Page- and component-specific styles live in each `.vue` file's `<style scoped>`
  block, together with their own responsive rules.

The original `wedding_website_updated (14).html` is left in place as a reference.
