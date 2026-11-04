# Master Editoriale Libri

Template di partenza per ogni nuovo progetto editoriale (libro). Contiene la struttura di cartelle, il meccanismo di lavoro e lo script che genera il file `.docx` di riferimento per lo stile — tutto testato e rodato sul primo libro (Agnes Schiboni).

## Come usarlo per un nuovo libro

1. Su GitHub: **Use this template** (se questo repository è marcato come template) oppure copia manualmente la struttura in un nuovo repository.
2. Compila da zero, per il nuovo libro:
   - `00-progetto-editoriale/indice-editoriale-di-riferimento.md` — la struttura/indice del nuovo libro
   - `00-progetto-editoriale/brief-e-posizionamento.md` — tono, lettrice/lettore ideale, promessa del libro
   - `00-progetto-editoriale/stile-editoriale-definitivo.md` — formato, font, colori (può ripartire dai valori usati per Agnes come punto di partenza, poi si personalizza)
3. Aggiorna `CLAUDE.md` con i dettagli specifici del nuovo progetto (oggi contiene solo la parte generica/di metodo).
4. Se serve un simbolo/icona per il nuovo libro, rifallo da zero in `02-materiali/immagini-e-media/simboli/` — non riusare quello di Agnes (è suo, specifico del suo libro).

## Cosa NON portare da un libro all'altro

- Indice editoriale, brief, capitoli, simboli: sono specifici di ogni libro/autore, vanno sempre ricreati
- Il file `.docx` di riferimento in `00-progetto-editoriale/template/`: va rigenerato con i valori del nuovo libro, non riusato

## Cosa invece resta identico

- La struttura di cartelle
- Il meccanismo "script genera il `.docx`, non si formatta mai a mano in Word"
- Il workflow di branch: si lavora **solo su `main`**, con commit e push dopo ogni modifica
- Le convenzioni di file dei capitoli (stato, sinossi, bozza)
