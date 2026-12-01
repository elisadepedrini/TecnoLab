# DESIGN.md — TecnoLab

Sito vetrina di un'azienda elettrica fittizia. Stile "Cyber-Industrial":
sfondi quasi neri, accenti elettrici giallo/arancio/rosso, glow al posto delle ombre.
**Fonte di verità per colori, font e classi: `src/index.css`.** Non inventare nuovi
colori: usa le variabili e le classi esistenti.

## Colori (variabili in :root)
- Sfondi: `--bg` #0A0D14 (pagina), `--carbon-1` #121620 (navbar/pannelli),
  `--carbon-2` #191B23 (card), `--bg-badge-2` #272A32 (tag)
- Accenti: `--volt` #FFE600 (CTA, evidenze), `--plasma` #FF6B00, `--crimson` #FF1E44 (allarmi)
- Emergenza: `--violet` #370D12 (sfondo), `--rose` #FFB0A9 (testo)
- Testo: `--text` (titoli), `--text-p` (paragrafi), `--text-muted` (metadati)
- Gradiente: `--circuit-gradient` (giallo → arancio → rosso). Solo su CTA principale,
  parola in evidenza nei titoli, barre di progresso.

## Tipografia
- Titoli: Syne. Testo: Space Grotesk.
- Classi: `headline-display/lg/md/sm/xs`, `body-lg/md/sm/xs`, `label` + `label-lg/md/sm`
  (le label sono sempre MAIUSCOLE).
- Testo a gradiente: `.title-circuit` (con `width: fit-content` dentro i flex).

## Forme e spaziature
- Raggio bottoni/input: `--radius` (4px). Card: `--radius-card` (8px).
  Pillole e LED: completamente rotondi.
- Layout: griglia Bootstrap 5 (12 colonne). Bootstrap solo per layout e utility,
  il design è in `index.css`.

## Effetti
- Niente box-shadow classiche: glow giallo/arancio sugli hover
  (`0 0 24px rgba(255,230,0,0.4)`), bordi sottili `rgba(255,230,0,0.08)`.
- Card "glass": sfondo `rgba(18,22,32,0.65)` + `backdrop-filter: blur(16px)`.
- Animazioni: pallino pulsante, contatori che salgono, linee "circuito" con dash animati.
  Rispetta sempre `prefers-reduced-motion`.

## Componenti (src/components/ui)
- `Button`: variant `primary` (gradiente) e `ghost`.
- `Badge`: prop `bg`, `color`, `dot`.
- `Tag`: etichetta tecnica, prop `color`.
- Da fare quando servono: `CheckOption`, `InfoTile`, `MetricCounter`.

## Sezioni della pagina
Navbar, Hero (`#home`), MetricsStrip, Solutions (`#servizi`), Simulator (`#simulatore`),
Pillars (`#chi-siamo`), Trust, ContactCta (`#contatti`), Footer.
Riferimenti visivi in `design/` (un'immagine per sezione).