# Stile editoriale definitivo — Da zero a cento in (età) anni

> Scheda tecnica: una volta bloccata, usare esattamente questi valori per ogni capitolo. I valori qui sotto sono quelli collaudati sul primo libro (Agnes Schiboni) — un buon punto di partenza, da personalizzare per il nuovo progetto (font diversi, colore diverso, simbolo diverso).

## Formato pagina

- Formato: **16 × 23 cm** *(formato editoriale standard per narrativa/memoir — verificare se adatto al nuovo progetto)*
- In twips (unità Word/OOXML): larghezza 9071, altezza 13039
- Margini: superiore 2,2 cm · inferiore 2,4 cm · interno (rilegatura) 2,2 cm + 0,4 cm di margine aggiuntivo per il gutter · esterno 2 cm

## Font

| Elemento | Font | Corpo | Stile |
|---|---|---|---|
| Titolo capitolo | *(da scegliere)* | 14pt | grassetto, maiuscolo, centrato |
| Sottotitolo capitolo | *(da scegliere)* | 10pt | corsivo, centrato |
| Testo corrente | *(da scegliere)* | 11,5pt | giustificato, interlinea ~1,375 |
| Citazioni | *(da scegliere)* | 11,5pt | corsivo, centrato |
| Didascalie immagini | *(da scegliere)* | 9pt | corsivo, grigio scuro |
| Numero di pagina | *(da scegliere)* | 9pt | centrato, grigio scuro |
| Testatina | *(da scegliere)* | 8pt | maiuscolo, grigio scuro |

## Regole di impaginazione universali (valgono per ogni libro)

> Nate dagli errori corretti sul progetto "Autostima nelle date di nascita" (2026-09-28). Non sono valori da scegliere: sono regole fisse. Le regole specifiche del singolo libro (es. "ogni mese in 2 pagine") si aggiungono sotto, nel repository del libro.

**Allineamento**
- Prosa (paragrafi senza a-capo manuali) → giustificata.
- Testi a versi (righe spezzate a mano: poesie, elenchi di frasi, istruzioni) → **a sinistra**. Mai giustificare righe spezzate a mano: Word allarga gli spazi.

**Salti pagina**
1. Ogni capitolo inizia su pagina nuova.
2. Nessuna riga vuota in cima alla pagina: il salto pagina va sul primo paragrafo vero, e un titolo in cima a pagina ha spazio prima = 0.
3. Un titolo non resta mai da solo in fondo alla pagina (resta attaccato al testo che segue).
4. Una domanda non si separa mai dalle sue righe per scrivere; un gruppo di righe non si spezza tra due pagine.
5. Una firma non resta mai da sola su una pagina: la accompagna il paragrafo che la precede.
6. Un elenco numerato non lascia mai una voce sola su una pagina (elenchi brevi tutti insieme; elenchi lunghi: prima voce con la seconda, penultima con l'ultima).
7. Un blocco "titolo + sottotitolo + immagine/cerchio" resta attaccato al testo che introduce.
8. Un paragrafo che finisce con i due punti resta sulla stessa pagina di quello che introduce (citazione, elenco).

**Righe per scrivere e campi da compilare** (libri-quaderno)
- Righe = tabulazioni con riempimento a trattino basso fino al margine, grigio chiaro.
- Mai trattini `____` digitati a mano (Word li segnala e non si allineano), mai bordi inferiori di paragrafo (Word fonde i bordi uguali e ne mostra uno solo).

**Indice e riferimenti**
- In Word, prima di controllare o esportare: "Aggiorna intero sommario" → OK (aggiorna indice e numeri di pagina).

**Dettagli tipografici**
- Mai doppi spazi.
- **Apostrofi e virgolette sempre tipografici** (’ “ ”), convertiti in automatico dallo script: quelli dritti in corsivo sembrano accenti ("L´").
- Mesi e giorni della settimana in minuscolo dentro la frase.
- Le sottolineature del correttore di Word su parole corrette non si stampano: non sono errori.

**QR code nel libro**
- Ogni libro ha un QR code (colophon e retro della copertina) che punta a una **pagina fissa del libro sul sito dell'autore/autrice** (es. `sito.com/titolo-breve`), mai a un video, a un file o a un modulo diretto.
- Motivo: il QR stampato non si può più cambiare, la pagina sì. Contenuti (video di benvenuto, bottoni WhatsApp, percorsi) si aggiornano sul sito anche dopo la stampa.
- Verificare il QR col telefono prima di mandare in stampa.

**Metodo**
- Un errore di impaginazione si corregge **nello script**, mai a mano nel `.docx`, e diventa una **nuova regola** in questa scheda, nello stesso commit.
- Stampa: da Word, Salva con nome → PDF con opzione **PDF/A** (font incorporati).

## Regole di paragrafo

- Valutare se usare una firma tipografica in apertura capitolo (es. maiuscoletto sulla prima parola) — dettaglio distintivo, non obbligatorio
- Primo paragrafo dopo titolo/sottotitolo: senza rientro
- Paragrafi successivi: rientro prima riga di 0,5 cm
- Nessuno spazio tra paragrafi (lo spazio lo fa il rientro, non il salto riga)

## Colore

Definire se il libro sarà stampato in bianco e nero o a colori — questo determina se si possono usare accenti cromatici o solo nero/grigio (più sicuro, resta identico in ogni stampa).

## Simbolo (opzionale)

Se il libro prevede un simbolo grafico ricorrente:
- **Sempre come immagine incorporata (PNG), mai come carattere/font** — così non si deforma in nessuna conversione
- Uso moderato: una sola volta per capitolo, mai come decorazione diffusa
- Va progettato da zero per il nuovo libro/autore — non riusare quello di un altro progetto

## Numero di pagina e testatina

- Decidere se il numero di pagina compare anche sulla prima pagina di ogni capitolo o solo dalla seconda in poi
- Decidere se serve una testatina (intestazione ripetuta in alto), cosa deve contenere, e se va nascosta sulla prima pagina di ogni capitolo

## Immagini di contenuto (foto, non simbolo)

**Standard di scatto consigliato:**

- Orientamento: orizzontale (paesaggio)
- Proporzioni: 3:2
- Risoluzione minima: 1800×1200 px
- Formato file: JPEG qualità alta
- Invio: mai come foto compressa da chat/WhatsApp — inviare come file/documento

**Impaginazione nel documento:**

- Centrate, ridimensionate a partire dall'originale ad alta risoluzione (mai upscalare)
- Didascalia sempre presente sotto, corsivo, centrata

## File di riferimento

Il file generato da `template/genera-template-capitolo.js` è la prova visiva di questa scheda — va rigenerato ogni volta che uno di questi valori cambia.
