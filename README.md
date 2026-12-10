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

The static site is written to `dist/` and can be hosted anywhere (Netlify, Vercel,
GitHub Pages, any static file host).

## Project structure

```
index.html               Vite entry point
src/
  main.js                App bootstrap
  App.vue                Page shell + navigation state
  style.css              Global styles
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

The original `wedding_website_updated (14).html` is left in place as a reference.
