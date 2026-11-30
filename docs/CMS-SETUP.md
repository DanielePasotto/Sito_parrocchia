# Attivare Pages CMS (per chi gestisce il sito)

Pages CMS è l'editor a moduli descritto in [GUIDA-EDITOR.md](GUIDA-EDITOR.md). Legge la configurazione da [.pages.yml](../.pages.yml) nella radice del repository e salva le modifiche come commit su GitHub: il workflow di pubblicazione poi ricostruisce il sito da solo.

## Una tantum

1. Metti il progetto su GitHub (vedi README, sezione «Pubblicazione su GitHub Pages») e verifica che il workflow funzioni.
2. Vai su https://app.pagescms.org, accedi con il tuo account GitHub e aggiungi il repository. Dai l'accesso al repository quando GitHub lo chiede.
3. Apri il progetto, scegli il ramo `main` e controlla che compaiano le voci: Avvisi, Orari delle messe, Moduli da scaricare, Parrocchie, Servizi, Attività e corsi, Dati dell'ente.
4. Fai una prova: aggiungi un avviso finto, salva, attendi la pubblicazione e controlla il sito. Poi cancellalo.

## Invitare chi scrive gli avvisi

1. Nel progetto apri **Collaborators** e scegli **Invite collaborator**.
2. Inserisci le email delle persone e invia. Ognuno riceve un'email e deve accedere con quell'indirizzo.
3. Secondo la documentazione, i collaboratori non hanno bisogno di un account GitHub e non possono cambiare la configurazione né invitare altri.
4. Manda loro [GUIDA-EDITOR.md](GUIDA-EDITOR.md).

## Come cambiare la configurazione

- **Nuova categoria di avviso**: aggiungila nell'elenco `values` del campo `categoria` degli avvisi in `.pages.yml`.
- **Nuovo campo in un JSON**: aggiungilo sia nel JSON sia nei `fields` di `.pages.yml`, e mostralo nel template. Ogni campo del JSON deve comparire in `.pages.yml`: non so se i campi non dichiarati vengono mantenuti al salvataggio, quindi per sicurezza si dichiarano tutti (anche con `hidden: true`).
- **Nuova parrocchia**: non si aggiunge dall'editor, perché servono anche la foto, la pagina e i link. Va fatto nel codice.

## Da sapere

- Ogni salvataggio fa un commit nel ramo `main` e pubblica subito, senza revisione. Con i ruoli a pagamento di Pages CMS si può limitare chi pubblica su quale ramo, ma non l'ho valutato.
- Gli errori si correggono salvando di nuovo, oppure tornando a una versione precedente dalla cronologia dei commit di GitHub.
- Se il repository è privato, non so se il piano gratuito di Pages CMS lo consenta: controllare nella documentazione prima di sceglierlo. GitHub Pages gratuito richiede un repository pubblico.
- Pages CMS è un servizio esterno: se cambia le condizioni o si interrompe, i JSON in `src/data` restano modificabili a mano come descritto in [CONTENUTI.md](CONTENUTI.md).
