# aashifbuilds.me

Personal site for fitness coaches. Astro, Tailwind CSS, GSAP (loaded only when the page scrolls near it).

- `npm install`, then `npm run dev`. `npm run build` writes `dist/`.
- `src/data/site.ts`: links, and `BOOKING_URL`. Leave it empty and visitors pick a time and send it as a message. Paste a Google appointment page address and the calendar shows instead.
- `src/data/work.ts`: the eight projects. Only confirmed facts go in here.
- `src/pages/index.astro`: page order and the About photo.
- The site has `noindex` until the domain is connected (`src/layouts/Base.astro`).
