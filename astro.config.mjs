// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Su GitHub Pages il workflow imposta SITE_URL e BASE_PATH (vedi .github/workflows/deploy.yml).
// In locale non servono: il sito parte dalla radice e la mappa del sito non viene generata.
export default defineConfig({
  // Minuscolo: l'indirizzo scritto nella mappa deve essere quello canonico.
  site: process.env.SITE_URL?.toLowerCase(),
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
