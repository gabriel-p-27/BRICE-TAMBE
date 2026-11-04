// Genera il file .docx di riferimento per lo stile editoriale del libro.
// Fonte di verità per la formattazione: 00-progetto-editoriale/stile-editoriale-definitivo.md
//
// Uso: node genera-template-capitolo.js
// Richiede il pacchetto npm "docx" (npm install, se non già presente).
// Il file generato NON sostituisce i capitoli in 01-manoscritto/ (quelli restano
// in markdown, fonte di verità del testo) — questo è solo l'export di riferimento
// per verificare visivamente lo stile.
//
// PERSONALIZZAZIONE PER UN NUOVO LIBRO:
// modificare i valori nella sezione "PARAMETRI DI STILE" qui sotto, poi rigenerare.
// Se il libro ha un simbolo grafico proprio, salvarlo in
// 02-materiali/immagini-e-media/simboli/ e aggiornare SIMBOLO_PATH.

const path = require("path");
const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, ImageRun,
  AlignmentType, Header, Footer, PageNumber,
} = require("docx");

// ====================== PARAMETRI DI STILE ======================

const FONT_TITOLI = "Book Antiqua";   // titoli, sottotitoli, citazioni, testatina, numero pagina
const FONT_TESTO = "Georgia";          // corpo del testo

const NERO = "000000";
const GRIGIO = "555555";

const TITOLO_PLACEHOLDER = "[ TITOLO DEL LIBRO — DA DEFINIRE ]"; // testatina
const TITOLO_CAPITOLO_ESEMPIO = "CAPITOLO 1";
const SOTTOTITOLO_CAPITOLO_ESEMPIO = "Sottotitolo del capitolo di esempio";
const CITAZIONE_ESEMPIO = "Una citazione o frase chiave di esempio, presa dal capitolo.";

// Percorso del simbolo grafico del libro — lasciare vuoto ("") se il libro non
// ne prevede uno: lo script lo salta senza errori.
const SIMBOLO_RELATIVO = "02-materiali/immagini-e-media/simboli/simbolo.png";
const SIMBOLO_LARGHEZZA_PX = 38;

const PLACEHOLDER_IMG_RELATIVO = "02-materiali/immagini-e-media/bozze-stile/placeholder-generico.jpg";

// ====================== FINE PARAMETRI ======================

const REPO_ROOT = path.resolve(__dirname, "..", "..");
const SIMBOLO_PATH = SIMBOLO_RELATIVO ? path.join(REPO_ROOT, SIMBOLO_RELATIVO) : null;
const PLACEHOLDER_IMG_PATH = path.join(REPO_ROOT, PLACEHOLDER_IMG_RELATIVO);
const OUTPUT_PATH = path.join(__dirname, "template-capitolo-riferimento.docx");

const CM = 566.9291338583;
const PAGE_WIDTH = Math.round(16 * CM);
const PAGE_HEIGHT = Math.round(23 * CM);
const MARGIN_TOP = Math.round(2.2 * CM);
const MARGIN_BOTTOM = Math.round(2.4 * CM);
const MARGIN_LEFT = Math.round(2.2 * CM);
const MARGIN_RIGHT = Math.round(2 * CM);
const GUTTER = Math.round(0.4 * CM);

const testoEsempio1 = "Questo è un paragrafo di esempio per mostrare come apparirà il testo del capitolo: giustificato, con rientro di prima riga, dimensione e interlinea pensate per una lettura comoda anche in stampa. Il contenuto qui è puramente dimostrativo, non fa parte del manoscritto reale.";
const testoEsempio2 = "Un secondo paragrafo di prova, per vedere come si comporta lo stile quando il testo continua per più righe e più capoversi, mantenendo coerenza visiva su tutta la pagina. Aggiungo ancora qualche riga per essere sicuro che il testo occupi più di una pagina, così vediamo comparire la testatina dalla seconda pagina in poi.";
const testoEsempio3 = "Terzo paragrafo, solo per allungare il testo di prova quel tanto che basta a generare almeno due pagine piene, in modo da poter verificare sia la pagina di apertura (senza testatina) sia le pagine successive (con testatina visibile in alto).";

const footerPageNumber = new Footer({
  children: [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT_TITOLI, size: 18, color: GRIGIO })],
    }),
  ],
});

const headerTitolo = new Header({
  children: [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: TITOLO_PLACEHOLDER, font: FONT_TITOLI, size: 16, color: GRIGIO, characterSpacing: 15 })],
    }),
  ],
});

const headerVuoto = new Header({ children: [new Paragraph({ children: [] })] });

const corpoCapitolo = [
  new Paragraph({ spacing: { before: 700 }, children: [] }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 300 },
    children: [new TextRun({ text: TITOLO_CAPITOLO_ESEMPIO, font: FONT_TITOLI, size: 28, bold: true, color: NERO, characterSpacing: 30 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 800 },
    children: [new TextRun({ text: SOTTOTITOLO_CAPITOLO_ESEMPIO, font: FONT_TITOLI, size: 20, italics: true, color: GRIGIO })],
  }),
  new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { line: 330, lineRule: "auto", after: 0 },
    children: [new TextRun({ text: testoEsempio1, font: FONT_TESTO, size: 23 })],
  }),
  new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { firstLine: Math.round(0.5 * CM) },
    spacing: { line: 330, lineRule: "auto", after: 600 },
    children: [new TextRun({ text: testoEsempio2, font: FONT_TESTO, size: 23 })],
  }),
  new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { firstLine: Math.round(0.5 * CM) },
    spacing: { line: 330, lineRule: "auto", after: 600 },
    children: [new TextRun({ text: testoEsempio3, font: FONT_TESTO, size: 23 })],
  }),
];

if (SIMBOLO_PATH && fs.existsSync(SIMBOLO_PATH)) {
  corpoCapitolo.push(new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 },
    children: [new ImageRun({ data: fs.readFileSync(SIMBOLO_PATH), type: "png", transformation: { width: SIMBOLO_LARGHEZZA_PX, height: SIMBOLO_LARGHEZZA_PX } })],
  }));
} else {
  console.warn(`Nota: nessun simbolo trovato in ${SIMBOLO_RELATIVO || "(non impostato)"} — capitolo generato senza simbolo.`);
}

corpoCapitolo.push(
  new Paragraph({
    alignment: AlignmentType.CENTER,
    indent: { left: 600, right: 600 },
    spacing: { after: 600 },
    children: [new TextRun({ text: CITAZIONE_ESEMPIO, font: FONT_TITOLI, size: 23, italics: true, color: NERO })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new ImageRun({ data: fs.readFileSync(PLACEHOLDER_IMG_PATH), type: "jpg", transformation: { width: 300, height: 200 } })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 150 },
    children: [new TextRun({ text: "Didascalia dell'immagine, corsivo, centrata.", font: FONT_TITOLI, size: 18, italics: true, color: GRIGIO })],
  }),
);

const doc = new Document({
  title: "Template capitolo — stile di riferimento",
  description: "Template ufficiale del libro: generato da genera-template-capitolo.js",
  sections: [
    {
      properties: {
        page: {
          size: { width: PAGE_WIDTH, height: PAGE_HEIGHT },
          margin: { top: MARGIN_TOP, bottom: MARGIN_BOTTOM, left: MARGIN_LEFT + GUTTER, right: MARGIN_RIGHT },
        },
        titlePage: true, // header/footer distinti sulla prima pagina della sezione (apertura capitolo)
      },
      headers: {
        default: headerTitolo, // pagine 2+ del capitolo: testatina visibile
        first: headerVuoto,     // pagina di apertura capitolo: nessuna testatina
      },
      footers: {
        default: footerPageNumber, // numero pagina sempre visibile
        first: footerPageNumber,
      },
      children: corpoCapitolo,
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(OUTPUT_PATH, buffer);
  console.log("creato:", OUTPUT_PATH);
});
