import type { APIRoute } from 'astro';

// Indica ai motori di ricerca dove trovare la mappa del sito. Senza SITE_URL (build locale) non c'è.
export const GET: APIRoute = ({ site }) => {
  const righe = ['User-agent: *', 'Allow: /'];
  if (site) righe.push('', `Sitemap: ${new URL(`${import.meta.env.BASE_URL}sitemap-index.xml`.replace(/\/{2,}/g, '/'), site).href}`);
  return new Response(righe.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
