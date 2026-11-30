import dati from '../data/avvisi.json';
import { slug } from './testi';

// Gli avvisi si scrivono senza id: lo creiamo qui da data e titolo (serve per i link diretti, es. /avvisi/#2026-05-15-titolo).
// Sono già ordinati dal più recente, quindi chi li inserisce non deve preoccuparsi dell'ordine.
const usati = new Set<string>();

export const avvisi = [...dati]
  .sort((a, b) => b.data.localeCompare(a.data))
  .map((a) => {
    const base = slug(`${a.data} ${a.titolo}`);
    let id = base;
    for (let n = 2; usati.has(id); n++) id = `${base}-${n}`;
    usati.add(id);
    return { ...a, id };
  });
