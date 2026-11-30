// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Su GitHub Pages il workflow imposta SITE_URL e BASE_PATH (vedi .github/workflows/deploy.yml).
// In locale non servono: il sito parte dalla radice.
export default defineConfig({
  site: process.env.SITE_URL,
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});
