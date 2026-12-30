import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://aashifbuilds.me',
  redirects: { '/book': '/#book' },
  vite: { plugins: [tailwindcss()] },
});
