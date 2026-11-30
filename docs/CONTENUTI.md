# Come aggiornare i contenuti

Chi non è pratico di computer può usare l'editor a moduli (Pages CMS): vedi [GUIDA-EDITOR.md](GUIDA-EDITOR.md) per chi scrive e [CMS-SETUP.md](CMS-SETUP.md) per attivarlo. Questa pagina spiega come modificare direttamente i file.

Tutti i testi del sito stanno in `src/data/*.json`. Si modificano con un editor di testo, senza toccare il codice. Dopo ogni modifica:

1. `npm run dev` per vedere il risultato in locale (http://localhost:4321).
2. `npm run check` per controllare di non aver rotto la sintassi JSON.

Regole del formato JSON: i testi vanno tra virgolette doppie, gli elementi di un elenco sono separati da virgola, **l'ultimo elemento non ha la virgola finale**.

I nomi delle parrocchie da usare nei file (campo `slug`) sono: `zevio`, `perzacco`, `volon`, `santa-maria-di-zevio`, `bosco`, `palu`.

## Orari delle messe: `src/data/messe.json`

Una voce per ogni celebrazione:

```json
{
  "parrocchia": "zevio",
  "tipo": "Festivo",
  "giorno": "Domenica",
  "ora": "19:00",
  "luogo": "Chiesa Arcipretale",
  "note": "Messa vespertina"
}
```

- `tipo` può essere solo `Feriale`, `Prefestivo` o `Festivo`: decide in quale colonna compare.
- `ora` è nel formato `HH:MM` e le messe si ordinano da sole.
- `note` può essere vuoto (`""`).

## Avvisi e foglietto settimanale: `src/data/avvisi.json`

1. Copia il PDF in `public/documents/` con un nome pulito (es. `Avvisi-24-Maggio.pdf`).
2. Aggiungi la voce in cima all'elenco:

```json
{
  "titolo": "Foglietto degli Avvisi - Domenica 24 Maggio 2026",
  "data": "2026-05-24",
  "autore": "Don Luca Mainente",
  "categoria": "Avvisi Settimanali",
  "parrocchie": ["zevio", "perzacco", "volon"],
  "riassunto": "Frase breve mostrata nelle card della home.",
  "contenuto": "Testo completo mostrato nella pagina Avvisi.",
  "pdfUrl": "/documents/Avvisi-24-Maggio.pdf",
  "evidenza": true
}
```

- `evidenza: true` fa comparire l'avviso nel riquadro «In Evidenza» della home (se ce ne sono più di tre, le prime tre).
- `parrocchie` stabilisce in quali pagine di parrocchia compare l'avviso.
- Senza allegato metti `"pdfUrl": ""`.
- Non serve un `id` e non serve rispettare un ordine: il sito crea l'indirizzo di ogni avviso da data e titolo e li mostra dal più recente.

## Moduli scaricabili: `src/data/moduli.json`

Copia il PDF in `public/documents/` e aggiungi una voce con `id`, `titolo`, `categoria`, `formato`, `descrizione` e `url` (per esempio `/documents/Nome-File.pdf`).

## Parrocchie: `src/data/parrocchie.json`

Per ogni parrocchia: nome, storia, sacerdoti, indirizzo, telefono, email, orari di segreteria e gruppi/attività. Telefoni, email e sacerdoti sono sempre elenchi, anche con una sola voce: `"telefono": ["+39 045 785 0061"]`. Le modifiche compaiono sia nella pagina elenco sia nella pagina della singola parrocchia.

Per cambiare la foto, metti il file in `src/assets/images/` e scrivi solo il nome del file nel campo `immagine` (per esempio `"chiesa_zevio.jpg"`).

## Servizi: `src/data/servizi.json`

Caritas, biblioteca, consiglio pastorale. Stessa logica delle parrocchie: `orari` è un elenco di coppie `titolo` / `valore`, `telefono` e `sostegno` sono facoltativi.

## Attività: `src/data/attivita.json`

Le quattro sezioni della pagina Attività (catechismo, giovani, corsi, GREST). `icona` può essere `BookOpen`, `Users`, `Heart` o `FaceSlightlySmiling`; `colore` può essere `blu`, `rosso` o `verde`.

## Cose che non stanno nei JSON

- **Dati dell'ente** (nome, indirizzo, parroco, email): `src/data/ente.json`. Compaiono nel footer, in Contatti, nell'informativa privacy e nella cookie policy.
- **Testi di privacy, cookie e accessibilità**: `src/pages/privacy.astro`, `src/pages/cookie.astro`, `src/pages/accessibilita.astro`. Quando li cambi aggiorna anche la data `AGGIORNAMENTO` in cima al file. Se cambia il parroco, basta modificare `ente.json`.
- **Contatti della segreteria e orari nel footer**: scritti direttamente in `src/components/Footer.astro` e `src/pages/contatti.astro`.
- **Colori e font**: `src/styles/global.css`. I colori di accento seguono il tempo liturgico (vedi README).
