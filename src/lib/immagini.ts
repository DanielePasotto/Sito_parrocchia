import type { ImageMetadata } from 'astro';

const immagini = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/*', { eager: true });

// Risolve il nome file scritto nei JSON (es. "chiesa_zevio.jpg") nell'immagine ottimizzata da Astro.
export function immagine(nomeFile: string): ImageMetadata {
  const trovata = immagini[`/src/assets/images/${nomeFile}`];
  if (!trovata) throw new Error(`Immagine non trovata in src/assets/images: ${nomeFile}`);
  return trovata.default;
}
