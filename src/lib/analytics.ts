// ID di misurazione di Google Analytics 4 (es. G-ABC123XYZ), da impostare con la variabile PUBLIC_GA_ID.
// Se manca o non ha il formato giusto, Analytics e il banner dei cookie restano spenti.
const id = import.meta.env.PUBLIC_GA_ID as string | undefined;

export const GA_ID = id && /^G-[A-Z0-9]+$/.test(id) ? id : '';
export const analyticsAttivo = GA_ID !== '';
