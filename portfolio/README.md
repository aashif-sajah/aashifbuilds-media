# aashifbuilds.me

Personal site for fitness coaches. Astro, Tailwind CSS, GSAP (loaded only when the page scrolls near it).

- `npm install`, then `npm run dev`. `npm run build` writes `dist/`.
- `src/data/site.ts`: links, and `BOOKING_URL`. Leave it empty and visitors pick a time and send it as a message. Paste a Google appointment page address and the calendar shows instead.
- `src/data/work.ts`: the eight projects. Only confirmed facts go in here.
- `src/pages/index.astro`: page order and the About photo.
- `src/data/schema.ts`: what search engines read about Aashif and the offer. Keep it the same as the visible page.
- `src/pages/questions.astro`: questions coaches ask, in plain text for people and AI search.
- `public/share.jpg`: the picture people see when the link is shared.

## Going live on aashifbuilds.me
1. Point the domain at the host. Leave the `dashboard` record alone.
2. Set `LIVE = true` in `src/data/site.ts`. Until then every page says `noindex`.
3. Set `BOOKING_URL` when the coach booking page is ready. `/book` goes to the booking section.
4. Submit `https://aashifbuilds.me/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
