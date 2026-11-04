# CLAUDE.md

Guida di metodo per chi (umano o Claude) lavora su un progetto editoriale avviato da questo template. Non è un progetto di codice: è il manoscritto e i materiali di lavoro per un libro.

> Questo file contiene solo la parte **generica/di metodo**, valida per qualsiasi libro. Alla prima personalizzazione, aggiungere qui sopra (o in una sezione dedicata) il contesto specifico del progetto: titolo di lavoro, autrice/autore, tema del libro, filo conduttore — sul modello di come è stato fatto per il progetto Agnes Schiboni.

## Il brief: leggilo prima di scrivere qualunque testo

`00-progetto-editoriale/brief-e-posizionamento.md` contiene (una volta compilato) le decisioni editoriali prese per questo libro: lettrice/lettore ideale, tono di voce, cosa evitare, promessa del libro. Va compilato **prima** di iniziare a scrivere qualunque capitolo — orienta ogni pagina.

Titolo, sottotitolo e timeline editoriale restano **da definire** finché non arrivano indicazioni esplicite dall'autore/autrice — non vanno mai inventati.

## Struttura del repository

```
00-progetto-editoriale/     Fonte di verità: indice, brief, stato avanzamento
    indice-editoriale-di-riferimento.md   struttura del libro (capitoli, apparati) — da compilare per il nuovo progetto
    brief-e-posizionamento.md              tono, lettrice/lettore ideale, promessa — da compilare prima di scrivere
    stile-editoriale-definitivo.md         scheda tecnica di formattazione (formato, font, colori, eventuale simbolo)
    template/                              script che genera il .docx di riferimento dello stile (vedi template/README.md)
    stato-avanzamento.md                   tabella di stato per sezione, va aggiornata a ogni sessione
    documento-originale/                   eventuale documento originale caricato dall'autore/autrice, come riferimento storico

01-manoscritto/              Il testo del libro, in ordine di lettura
    00-apertura/               prefazione, nota dell'autore/autrice, introduzione
    01-capitoli/                i capitoli veri e propri
    02-chiusura/                conclusione + apparati finali (ringraziamenti, bio, contatti...)

02-materiali/                 Materia prima grezza, MAI testo definitivo
    testimonianze-e-frasi-vere/  frasi/episodi veri raccolti, se pertinenti al libro
    interviste-e-trascrizioni/    trascrizioni di interviste o note vocali
    ricerche-e-riferimenti/       citazioni, dati, fonti esterne
    immagini-e-media/             foto dei capitoli, copertina, eventuale simbolo/logo
        simboli/                    eventuale simbolo grafico ufficiale del libro (specifico per ogni progetto)
        bozze-stile/                immagini segnaposto usate solo nei mockup di stile

03-revisioni/                 Round di editing/feedback, separati dal manoscritto
04-export/                    Build compilate (PDF/DOCX) — non versionate, vedi .gitignore
```

## Convenzioni dei file capitolo

Ogni file in `01-manoscritto/` segue lo stesso schema:

```
# Titolo

**Sezione:** ...
**Stato:** ⚪ da scrivere / 🟡 bozza / 🟠 in revisione / 🟢 definitivo
**Parole target:** ...
**Ultima modifica:** ...

## Sinossi editoriale (dall'indice di riferimento)
> ...

## Appunti e spunti
## Materiali collegati
## Bozza
```

Quando si scrive un capitolo:
1. Aggiornare **Stato** e **Ultima modifica** nell'intestazione.
2. Non cancellare la sinossi editoriale: è il riferimento a cui il testo deve restare fedele.
3. Scrivere il testo vero e proprio sotto `## Bozza`.
4. Riportare lo stesso stato in `00-progetto-editoriale/stato-avanzamento.md`.

## Workflow consigliato

1. I materiali grezzi (frasi, interviste, ricerche) vanno raccolti in `02-materiali/`, mai lasciati a metà dentro un capitolo.
2. Anonimizzare sempre le persone citate in `testimonianze-e-frasi-vere/`, salvo consenso esplicito a essere citate con nome.
3. Le revisioni/feedback vanno in `03-revisioni/` come file separati per round, non sovrascrivendo il manoscritto — mantengono la cronologia delle decisioni editoriali.
4. Dopo che hai fatto una modifica a un qualsiasi tipo di file, fai commit e push in automatico.

## Perché lo stile è uno script, non un file Word formattato a mano

Il file `.docx` di riferimento in `00-progetto-editoriale/template/` è **generato da codice** (`genera-template-capitolo.js`), non formattato a mano. Ogni regola di stile (font, margini, testatina, numero di pagina, simbolo) è un parametro nello script. Questo significa che qualunque modifica strutturale, anche a libro a metà, si applica rigenerando il file — con precisione identica su tutto il libro — invece di dover risistemare a mano capitolo per capitolo in Word.

Il testo vero dei capitoli resta sempre nei file markdown di `01-manoscritto/`: quella è la fonte di verità del contenuto. Il `.docx` è solo un export per verificare/mostrare la formattazione.

## Workflow dei branch git

- Progetto a uso singolo (nessun collaboratore esterno che necessiti un `main` sempre pulito): si lavora **direttamente su `main`**.
- Ogni modifica va committata e pushata su `main` subito dopo averla fatta (vedi Workflow consigliato).

## Regole di impaginazione

Prima di toccare l'impaginazione (o lo script che genera il `.docx`) leggere `00-progetto-editoriale/stile-editoriale-definitivo.md`: la sezione **"Regole di impaginazione universali"** vale per ogni libro ed è vincolante. Ogni correzione si fa nello script, mai a mano nel `.docx`, e la nuova regola si aggiunge alla scheda nello stesso commit.

## Cosa non fare

- Non inventare titolo, sottotitolo o scadenze non ancora decise: lasciarli come "da definire".
- Non mescolare materiale grezzo e testo definitivo nello stesso file.
- Non versionare build in `04-export/` (già escluse da `.gitignore`).
- Non riusare simboli/loghi/indici di un altro libro: ogni progetto ha i suoi, specifici.
