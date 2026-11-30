// "Zevio - San Pietro Apostolo" -> "Zevio"
export const nomeBreve = (nome: string) => nome.split(' - ')[0];

// 'Centro Caritas Unitario "Don Francesco Perez"' -> 'Centro Caritas Unitario'
export const titoloBreve = (nome: string) => nome.split(' "')[0].split(' (')[0];

export const dataEstesa = (iso: string, mese: 'long' | 'short' = 'long') =>
  new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: mese, year: 'numeric' });

// "Zevio - San Pietro Apostolo" -> "San Pietro Apostolo"
export const patrono = (nome: string) => nome.split(' - ')[1] ?? '';

// "Adorazione nelle Case - Giugno 2026" -> "adorazione-nelle-case-giugno-2026" (senza accenti, adatto a link e ancore)
export const slug = (testo: string) =>
  testo
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
