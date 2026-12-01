# CLAUDE.md — TecnoLab

Progetto portfolio personale: sito vetrina di un'azienda elettrica fittizia.
Obiettivo: praticare React e JavaScript, con cura per animazioni e micro-interazioni.
Lavoro in modo guidato: io decido la sezione, tu la implementi.

## Riferimenti
- Design system: `DESIGN.md` (colori, font, componenti). Se c'è conflitto, vale `src/index.css`.
- Riferimenti visivi: cartella `design/` (un'immagine per sezione). Leggi l'immagine
  della sezione prima di scrivere il codice.

## Stack
React + Vite, JavaScript (no TypeScript), Bootstrap 5, `lucide-react` per le icone.
Font: Syne e Space Grotesk (già importati in `index.html`).

## Struttura
- `src/components/ui/` — componenti riutilizzabili (Button, Badge, Tag, ...)
- `src/components/layout/` — Navbar, Footer
- `src/components/sections/` — una cartella o file per sezione della pagina
- `src/data/` — testi e liste separati dai componenti
- `src/index.css` — variabili, classi utility, tipografia

## Regole di stile
- Bootstrap solo per layout e utility (`container`, `row`, `col`, `d-flex`, `gap-*`, ...).
  Il design si fa con il CSS del progetto.
- Usa le variabili di `:root` e le classi esistenti (`bg-carbon1`, `c-volt`, `label-md`, ...).
  Non inventare nuovi colori.
- Riusa i componenti esistenti prima di crearne di nuovi. Nuovi componenti solo quando serve.
- Testi del sito in italiano. Nomi di file, componenti e variabili in inglese.
- Rispetta `prefers-reduced-motion` per tutte le animazioni.

## Errori da evitare (già incontrati)
- Mai selettori `*` per colori o font: usa `body`.
- Bootstrap ha classi con `!important` (`bg-light`, `bg-secondary`, `bg-gradient`, `bg-dark`):
  non usarle, non si possono sovrascrivere.
- Un gradiente va in `background` / `background-image`, mai in `color` o `background-color`.
- Testi a gradiente dentro un contenitore flex: serve `width: fit-content`.
- Le utility flex di Bootstrap hanno prefisso `flex-` (`flex-grow-1`), non sono quelle di Tailwind.
- Dentro `<ul>` solo `<li>`. Non mettere pulsanti o `div` direttamente nella lista.
- Link di navigazione = `<a href="#id">`, non `Link` di React Router (sito one-page).

## Come lavorare
- Una sezione per volta. Prima proponi la struttura dei componenti, poi implementi.
- Alla fine verifica con `npm run build` e `npm run lint`.
- Non fare commit o push senza che io lo chieda. Messaggi di commit in italiano,
  stile `feat:`, `fix:`, `style:`, `refactor:`.
- Se un dettaglio del design non è chiaro dall'immagine, chiedimelo invece di inventarlo.