# Sito dell'Unità Pastorale Zeviana

Sito statico fatto con [Astro](https://astro.build) e Tailwind CSS 4. Le sei parrocchie (Zevio, Perzacco, Volon, Santa Maria, Bosco, Palù) condividono orari delle messe, avvisi, attività, servizi e modulistica.

## Collegamenti

- **Il sito**: https://danielepasotto.github.io/Sito_parrocchia/
- **Modificare i contenuti** (avvisi, messe, moduli, contatti) senza toccare il codice: [Pages CMS](https://app.pagescms.org), accedendo e scegliendo il progetto `Sito_parrocchia`. Le istruzioni per chi scrive sono in [docs/GUIDA-EDITOR.md](docs/GUIDA-EDITOR.md); per attivarlo o invitare nuove persone vedi [docs/CMS-SETUP.md](docs/CMS-SETUP.md).

## Comandi

Servono Node.js 22.23.4 o più recente e npm.

| Comando | Cosa fa |
| --- | --- |
| `npm install` | installa le dipendenze (solo la prima volta) |
| `npm run dev` | server locale su http://localhost:4321, si aggiorna mentre modifichi |
| `npm run build` | genera il sito finito nella cartella `dist/` |
| `npm run preview` | apre in locale quello che c'è in `dist/` |
| `npm run check` | controlla gli errori nel codice e nei dati |

Se `npm run dev` non parte, controlla di essere nella cartella principale del progetto (quella con `package.json`).

## Struttura

```text
Sito_parrocchia/
├── src/
│   ├── data/           contenuti modificabili: messe, avvisi, parrocchie, servizi, moduli, attività
│   ├── pages/          una pagina per file; [slug].astro genera le pagine di ogni parrocchia/servizio
│   ├── components/     Header, Footer, carosello, orari messe, widget accessibilità
│   ├── layouts/        BaseLayout.astro: struttura comune a tutte le pagine
│   ├── lib/            funzioni di supporto (link, immagini, tempo liturgico, testi)
│   ├── assets/images/  foto delle chiese e dei servizi (Astro le ridimensiona e converte)
│   └── styles/         global.css: colori, font, modalità accessibilità
├── public/
│   └── documents/      PDF scaricabili (moduli, avvisi)
├── docs/
│   ├── GUIDA-EDITOR.md guida per chi scrive gli avvisi (senza codice)
│   ├── CMS-SETUP.md    come attivare l'editor a moduli (Pages CMS)
│   ├── CONTENUTI.md    come modificare a mano i file dei contenuti
│   └── mappa-del-sito.png  schema delle pagine (anche .svg e .html)
├── .pages.yml          configurazione dell'editor a moduli (Pages CMS)
├── .github/workflows/  pubblicazione automatica su GitHub Pages
└── astro.config.mjs
```

## Cose da sapere

- **Aggiornare i contenuti** non richiede di toccare il codice. Per chi non è pratico c'è l'editor a moduli Pages CMS ([guida per gli editor](docs/GUIDA-EDITOR.md), [attivazione](docs/CMS-SETUP.md)); chi preferisce può modificare i file a mano ([docs/CONTENUTI.md](docs/CONTENUTI.md)).
- **Il colore del sito segue il tempo liturgico** (verde, viola, oro, rosso), calcolato dalla data di chi visita. Per provarlo aggiungi `?tempo=quaresima` all'indirizzo (anche `avvento`, `natale`, `pasqua`, `pentecoste`, `ordinario`). Il calcolo è in `src/lib/tempoLiturgico.ts`.
- **Il modulo contatti non invia nulla da solo**: il sito è statico, quindi prepara un'email e la apre nel programma di posta di chi scrive. Per un invio vero serve un servizio esterno (per esempio Formspree).
- **I PDF in `public/documents/` sono segnaposto** da sostituire con i moduli veri.
- **Mappa del sito**: a ogni build su GitHub vengono generati `sitemap-index.xml` e `robots.txt` (non in locale, perché serve `SITE_URL`). Per farla leggere a Google registra il sito in [Search Console](https://search.google.com/search-console) e invia l'indirizzo `.../sitemap-index.xml`. Il `robots.txt` viene letto dai motori di ricerca solo se il sito sta sulla radice di un dominio: con l'indirizzo `github.io/Sito_parrocchia/` vale solo l'invio manuale; con un dominio proprio funziona da solo (imposta `SITE_URL` e `BASE_PATH: /` nel workflow).
- **L'anno nel footer** si aggiorna a ogni build.
- **Privacy e cookie**: le pagine `/privacy/` e `/cookie/` sono una bozza da far rileggere al parroco o alla curia. I dati dell'ente (nome, indirizzo, parroco, email) stanno in `src/data/ente.json`.
- **Google Analytics** è spento finché non gli dai un ID di misurazione (formato `G-XXXXXXXXXX`): senza ID il sito non usa cookie e non mostra nessun banner. Con l'ID compare il banner di consenso e Analytics parte solo se il visitatore accetta. Per attivarlo:
  - in locale: copia `.env.example` in `.env` e scrivi l'ID dopo `PUBLIC_GA_ID=`;
  - su GitHub: *Settings → Secrets and variables → Actions → Variables*, crea la variabile `GA_ID`.

## Pubblicazione su GitHub Pages

Il workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) costruisce e pubblica il sito a ogni push sul ramo `main`.

1. Nel repository GitHub vai su *Settings → Pages* e scegli *Source: GitHub Actions*.
2. Fai push su `main`. L'indirizzo sarà `https://<utente>.github.io/<repository>/`.
3. Con un dominio personalizzato imposta la variabile `BASE_PATH` a `/` nel workflow.

Con il piano gratuito di GitHub il repository deve essere pubblico.
