# Template capitolo — generatore

Questo script genera `template-capitolo-riferimento.docx`, l'esempio visivo dello stile editoriale del libro (vedi `../stile-editoriale-definitivo.md` per la scheda tecnica completa).

## Perché uno script e non un file Word fatto a mano

Ogni regola di stile (font, margini, testatina, posizione del numero di pagina, dimensione del simbolo...) è un parametro nel codice, non una formattazione manuale. Qualsiasi modifica futura allo stile si applica **rigenerando il file con un comando**, con risultato identico e prevedibile ogni volta — invece di dover risistemare a mano ogni capitolo in Word.

Il testo vero dei capitoli resta sempre nei file markdown di `01-manoscritto/`: quella è la fonte di verità del contenuto. Questo script serve solo a verificare/mostrare la formattazione.

## Come rigenerarlo

```bash
cd 00-progetto-editoriale/template
npm install        # solo la prima volta
npm run genera
```

Il file `template-capitolo-riferimento.docx` viene sovrascritto nella stessa cartella.

## Per un nuovo libro

1. Modificare i parametri in cima a `genera-template-capitolo.js` (sezione `PARAMETRI DI STILE`): font, testi di esempio, percorso del simbolo se previsto.
2. Aggiornare `../stile-editoriale-definitivo.md` con gli stessi valori (fonte di verità testuale).
3. Rigenerare con `npm run genera` e verificare il risultato prima di bloccarlo come definitivo.
