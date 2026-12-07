# CLAUDE.md

## Progetto: Da zero a cento in 38 anni

- Titolo di lavoro: **Da zero a cento in 38 anni** — età confermata da Gabriele (04/11/2026); resta comunque da riconfermare titolo/sottotitolo definitivi con l'autore
- Lingua del manoscritto: **inglese** — confermato da Gabriele (03/12/2026). I resoconti di lavoro tra Gabriele e Claude restano in italiano; le trascrizioni delle interviste restano nella lingua originale in cui Brice risponde (di norma inglese), senza tradurle
- Stile di scrittura: **mai trattini lunghi (em dash) nella prosa**, né nel manoscritto né nei messaggi diretti a Brice, da sostituire con virgole o periodi brevi (richiesto da Gabriele, 07/12/2026), vedi `00-progetto-editoriale/brief-e-posizionamento.md`, sez. 6
- Sottotitolo: **Il percorso di un imprenditore**
- Strapline/bandella: *"Dalle radici africane alla realizzazione dei propri sogni e di quelli degli altri."*
- Protagonista/autore: **Brice Tambe**, imprenditore, origini africane, residente/attivo a Doha (Qatar)
- Social dell'autore: TikTok [@bt_consultancy_n_servces](https://www.tiktok.com/@bt_consultancy_n_servces) — riferimento per tono/immagine pubblica, utile in fase di posizionamento e per i contatti in chiusura libro
- Genere: **biografia/memoir a cura di un professionista (ghostwriter), basata su interviste** — non autobiografia scritta in autonomia dal protagonista
- Stato: progetto **probabile, non ancora confermato** (04/11/2026) — repository preparato in anticipo da Gabriele, manoscritto non ancora iniziato
- Fonte di partenza: traccia PDF "Da zero a cento in (età) anni — Progetto editoriale" fornita dall'autore, salvata in `00-progetto-editoriale/documento-originale/`. **Non è ancora testo del libro**: è un documento guida per impostare le interviste biografiche da cui ricavare il materiale reale (vedi sezioni 16-18 del PDF) — l'indice definitivo del libro si potrà costruire solo dopo le interviste.
- Brief, tono, lettore ideale, filo conduttore: in gran parte **già ricavabili dalla traccia PDF** — vedi `00-progetto-editoriale/brief-e-posizionamento.md` (compilato) e `00-progetto-editoriale/briefing-domande-per-autore.md` (le domande rimaste davvero aperte)

---

Guida di metodo per chi (umano o Claude) lavora su un progetto editoriale avviato da questo template. Non è un progetto di codice: è il manoscritto e i materiali di lavoro per un libro.

> Questo file contiene solo la parte **generica/di metodo**, valida per qualsiasi libro. La sezione sopra contiene il contesto specifico di questo progetto.

## Il brief: leggilo prima di scrivere qualunque testo

`00-progetto-editoriale/brief-e-posizionamento.md` contiene le decisioni editoriali prese per questo libro: lettrice/lettore ideale, tono di voce, cosa evitare, promessa del libro. Va letto **prima** di impostare qualunque intervista o scrivere qualunque capitolo — orienta ogni pagina. Per questo progetto è già in gran parte compilato dalla traccia PDF dell'autore; le domande ancora aperte sono in `briefing-domande-per-autore.md`.

Titolo e sottotitolo restano **di lavoro**, timeline editoriale **da definire**, finché non arrivano indicazioni esplicite dall'autore — non vanno mai inventati. L'età nel titolo (38 anni) è confermata; resta da confermare se "Da zero a cento in 38 anni" è il titolo definitivo o solo quello di lavoro.

## Struttura del repository

```
00-progetto-editoriale/     Fonte di verità: indice, brief, stato avanzamento
    indice-editoriale-di-riferimento.md   struttura del libro (capitoli, apparati) — qui: i 18 temi della traccia PDF, provvisori fino alle interviste
    brief-e-posizionamento.md              tono, lettrice/lettore ideale, promessa — compilato dalla traccia PDF
    briefing-domande-per-autore.md         le domande rimaste aperte dopo la lettura della traccia PDF
    stile-editoriale-definitivo.md         scheda tecnica di formattazione (formato, font, colori, eventuale simbolo) — tutta da definire
    template/                              script che genera il .docx di riferimento dello stile (vedi template/README.md)
    stato-avanzamento.md                   tabella di stato per sezione, va aggiornata a ogni sessione
    documento-originale/                   la traccia PDF dell'autore, come riferimento storico — non modificarla

01-manoscritto/              Il testo del libro, in ordine di lettura (ancora vuoto: si scrive dopo le interviste)
    00-apertura/               prefazione, nota dell'autore, introduzione
    01-capitoli/                i capitoli veri e propri
    02-chiusura/                conclusione + apparati finali (ringraziamenti, bio, contatti...)

02-materiali/                 Materia prima grezza, MAI testo definitivo
    testimonianze-e-frasi-vere/  frasi/episodi veri raccolti, se pertinenti al libro
    interviste-e-trascrizioni/    trascrizioni delle interviste biografiche con Brice Tambe — qui va il materiale grezzo da cui nascerà il manoscritto
    ricerche-e-riferimenti/       citazioni, dati, fonti esterne (nomi di società, date, titoli/qualifiche: da verificare prima di riportarli, come richiesto dalla traccia PDF)
    immagini-e-media/             foto dei capitoli, copertina, eventuale simbolo/logo
        simboli/                    eventuale simbolo grafico ufficiale del libro (specifico per questo progetto)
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

1. I materiali grezzi (interviste trascritte, ricerche, documenti) vanno raccolti in `02-materiali/`, mai lasciati a metà dentro un capitolo.
2. **Anonimizzare sempre le persone citate** in `testimonianze-e-frasi-vere/` (clienti, collaboratori, persone aiutate dal protagonista), salvo consenso esplicito a essere citate con nome — esplicitamente richiesto dalla traccia PDF (sezione 12).
3. **Verificare prima di riportare**: nomi di società, date, titoli e qualifiche vanno controllati prima di entrare nel testo, distinguendo i ricordi personali dagli elementi documentabili (richiesto dalla traccia PDF, sezioni 6 e 16).
4. Le revisioni/feedback vanno in `03-revisioni/` come file separati per round, non sovrascrivendo il manoscritto — mantengono la cronologia delle decisioni editoriali.
5. Dopo che hai fatto una modifica a un qualsiasi tipo di file, fai commit e push in automatico.

## Perché lo stile è uno script, non un file Word formattato a mano

Il file `.docx` di riferimento in `00-progetto-editoriale/template/` è **generato da codice** (`genera-template-capitolo.js`), non formattato a mano. Ogni regola di stile (font, margini, testatina, numero di pagina, simbolo) è un parametro nello script. Questo significa che qualunque modifica strutturale, anche a libro a metà, si applica rigenerando il file — con precisione identica su tutto il libro — invece di dover risistemare a mano capitolo per capitolo in Word.

Il testo vero dei capitoli resta sempre nei file markdown di `01-manoscritto/`: quella è la fonte di verità del contenuto. Il `.docx` è solo un export per verificare/mostrare la formattazione.

## Workflow dei branch git

- Progetto a uso singolo (nessun collaboratore esterno che necessiti un `main` sempre pulito): si lavora **direttamente su `main`**.
- Ogni modifica va committata e pushata su `main` subito dopo averla fatta (vedi Workflow consigliato).

## Regole di impaginazione

Prima di toccare l'impaginazione (o lo script che genera il `.docx`) leggere `00-progetto-editoriale/stile-editoriale-definitivo.md`: la sezione **"Regole di impaginazione universali"** vale per ogni libro ed è vincolante. Ogni correzione si fa nello script, mai a mano nel `.docx`, e la nuova regola si aggiunge alla scheda nello stesso commit.

## Cosa non fare

- Non inventare titolo, sottotitolo o scadenze non ancora decise: lasciarli come "da definire" (l'età nel titolo, 38 anni, è l'unico elemento già confermato).
- Non attribuire al protagonista una partenza "dal nulla", pregiudizi/ostacoli specifici, o qualifiche/titoli non verificati — la traccia PDF lo richiede esplicitamente: tutto va verificato con lui, mai presunto.
- Non presentare la sua storia come "formula universale" per l'integrazione o il successo imprenditoriale.
- Non mescolare materiale grezzo (trascrizioni interviste) e testo definitivo nello stesso file.
- Non versionare build in `04-export/` (già escluse da `.gitignore`).
- Non riusare simboli/loghi/indici di un altro libro: ogni progetto ha i suoi, specifici. Non copiare scelte di stile (font, formato, capolettera) da "Vita, Morte e Miracoli" o "Il cielo comincia da un ramo": autore diverso, progetto a sé.
