// Autocontenuta di proposito: BaseLayout.astro ne incorpora il testo (toString) per impostare il colore prima del primo paint.
// Niente import e niente variabili esterne.
// shortcut: Triduo, Gaudete/Laetare (rosa) e feste di martiri non gestiti, aggiungere se servono.
export function tempoLiturgico(oggi: Date): string {
  const y = oggi.getFullYear();
  const t = new Date(y, oggi.getMonth(), oggi.getDate()).getTime();
  const DAY = 86400000;
  function g(yy: number, m: number, d: number) {
    return new Date(yy, m, d).getTime();
  }
  // Pasqua (algoritmo di Meeus/Jones/Butcher)
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const gg = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - gg + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mese = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  const giorno = ((h + l - 7 * m + 114) % 31) + 1;
  const pasqua = g(y, mese, giorno);
  const natale = g(y, 11, 25);
  const domNatale = new Date(natale).getDay();
  const avvento = natale - (domNatale === 0 ? 7 : domNatale) * DAY - 21 * DAY;
  // Battesimo del Signore: prima domenica dopo il 6 gennaio
  const epi = new Date(y, 0, 6).getDay();
  const battesimo = g(y, 0, 6) + (epi === 0 ? 7 : 7 - epi) * DAY;
  if (t <= battesimo) return "natale";
  if (t >= natale) return "natale";
  if (t >= avvento) return "avvento";
  if (t >= pasqua + 49 * DAY) return t === pasqua + 49 * DAY ? "pentecoste" : "ordinario";
  if (t >= pasqua) return "pasqua";
  if (t >= pasqua - 46 * DAY) return "quaresima";
  return "ordinario";
}
