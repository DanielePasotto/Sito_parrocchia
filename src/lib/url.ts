// Prefissa i link interni con il base path (serve su GitHub Pages in una sottocartella)
// e aggiunge la barra finale alle pagine, come richiesto da trailingSlash: 'always'.
export function href(percorso: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(percorso)) return percorso;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const [path, hash] = percorso.split('#');
  const conBarra = path.includes('.') || path.endsWith('/') ? path : `${path}/`;
  return `${base}${conBarra}${hash ? `#${hash}` : ''}`;
}
