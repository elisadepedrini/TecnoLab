# DESIGN.md — TecnoLab

Sito vetrina di un'azienda elettrica fittizia. Stile "Cyber-Industrial":
sfondi quasi neri, accenti elettrici giallo/arancio/pesca, glow al posto delle ombre.
**Fonte di verità per colori, font e classi: `src/index.css`.** Non inventare nuovi
colori: usa le variabili e le classi esistenti.

## Colori (variabili in :root)
- Sfondi: `--bg` #10131A (pagina), `--bg-deep` #0B0E15 (sezioni più scure),
  `--carbon-1` #191B23 (navbar/pannelli), `--carbon-2` #1D1F27 (card),
  `--bg-badge-2` #272A32 (tag e pillole)
- Accenti: `--volt` #FFE500 (CTA, evidenze), `--plasma` #FE6B00,
  `--peach` #FFB693 (sopratitoli e label calde)
- Emergenza: `--violet` #271917 (sfondo), `--rose` #FFB4AB (testo)
- Testo: `--text` #FFFFFF (titoli), `--text-p` #CDC7AA (paragrafi), `--text-muted` #94A3B8 (metadati)
- Gradiente: `--circuit-gradient` (giallo → arancio → pesca). Solo su CTA principale,
  parola in evidenza nei titoli, barre di progresso.

## Classi colore
- Sfondi: `bg-base`, `bg-carbon1`, `bg-carbon2`, `bg-badge2`, `bg-circuit`, `bg-rose`
- Testo: `c-text`, `c-text-p`, `c-muted`, `c-volt`, `c-plasma`, `c-peach`
- Bordi: `bd-volt`, `bd-plasma`

## Tipografia
- Titoli: Syne. Testo: Space Grotesk.
- Classi: `headline-display/lg/md/sm/xs`, `body-lg/md/sm/xs`, `label` + `label-lg/md/sm`
  (le label sono sempre MAIUSCOLE).
- Testo a gradiente: `.text-circuit` (gradiente completo) e `.title-circuit`
  (volt → plasma, con `width: fit-content` per la parola in evidenza nei titoli).

## Forme e spaziature
- Raggio bottoni/input: `--radius` (4px). Card: `--radius-card` (8px).
  Pillole e LED: completamente rotondi.
- Layout: griglia Bootstrap 5 (12 colonne). Bootstrap solo per layout e utility,
  il design è in `index.css`.
- Margini laterali delle sezioni: `px-3 px-lg-5` (16px su mobile, 48px da 992px). Le griglie con
  gutter grandi (`g-5`) vanno ridotte su mobile (`g-4 g-lg-5`), altrimenti sforano.
- Titoli grandi fluidi: `headline-display` `clamp(2.5rem, 8vw, 4.5rem)`, `headline-lg`
  `clamp(1.75rem, 7vw, 3rem)`. Sul desktop restano alla dimensione piena.
- La pagina non deve mai scorrere in orizzontale, da 360px a 1920px.
- Mobile (sotto 768px): le file di card si scorrono col dito con `.mobile-scroller` sulla `row`
  (card all' 84%, la successiva si intravede). La fila ha `position: relative`: gli elementi
  `visually-hidden` delle card sono `absolute` e senza di essa allargano la pagina.
- Sotto 1200px la navbar è fissa in alto (`html { scroll-padding-top }` evita che copra i titoli)
  e il menu si richiude al tocco su un link, scorrendo alla sezione solo a menu chiuso.
- Coppie etichetta/valore lunghe: `.estimate-row` (impilate su telefono, affiancate da 576px).

## Effetti
- Niente box-shadow classiche: glow giallo/arancio sugli hover
  (`0 0 24px rgba(255,229,0,0.4)`), bordi sottili `rgba(255,229,0,0.08)`.
- Hover dei bottoni (classi `.cta-*` in `index.css`): `circuit` glow giallo, `rose` glow rosa,
  `dark` bordo interno volt e testo volt. I colori dei bottoni si passano a Bootstrap con le
  variabili `--bs-btn-*`, non con le classi `bg-*` (Bootstrap le sovrascrive in hover).
- Card "glass": classe `.glass` (sfondo `rgba(25,27,35,0.65)` + `backdrop-filter: blur(16px)`,
  bordo sottile volt, raggio `--radius-card`).
- Animazioni: pallino pulsante, contatori che salgono, linee "circuito" con dash animati.
  Rispetta sempre `prefers-reduced-motion`.

## Componenti (src/components/ui)
- `Button`: varianti `circuit` (gradiente, CTA principale), `dark` (sfondo carbon, azione secondaria), `rose` (sfondo rosa, emergenza).
  Prop `size` (`md` di default, `sm` per azioni secondarie compatte), `href` (diventa un link `<a>`),
  `className`; le altre prop (`onClick`, `aria-label`…) passano all'elemento.
- `Badge`: prop `bg`, `color`, `dot`, `pulse` (pallino pulsante `.led-pulse`, fermo con `prefers-reduced-motion`).
- `Tag`: etichetta tecnica, prop `color`.
- `Stat`: valore + etichetta statici, prop `value`, `label`, `color` (default `var(--text)`).
- `InfoTile`: pannello `.glass` con icona, prop `icon`, `label`, `value`, `aside` (slot a destra, es. un `Badge`).
- `ProgressBar`: barra con riempimento `bg-circuit`, prop `value` (0–100) e `label` (accessibilità).
- `MetricCounter`: card con etichetta, numero che sale da 0 quando entra nello schermo
  (subito fisso con `prefers-reduced-motion`) e descrizione. Prop `value`, `decimals`,
  `suffix`, `label`, `description`, `labelColor`, `suffixColor`. Numeri in formato italiano
  (3.450, 99,8). Il numero (`.metric-value`) scala con la larghezza della card
  (`min(5rem, 20cqi)`) e non esce mai dalla card.
- `SolutionCard`: card `bg-carbon2` con foto in alto sfumata verso `--carbon-2`, `Badge` sopra la foto,
  titolo, descrizione e uno slot `children` per il contenuto in fondo. Prop `id` (ancora), `image`, `imageAlt`,
  `badge`, `title`, `titleSize` (`md`/`sm`), `description`.
- `ChoiceTile`: riquadro selezionabile (radio nascosto), uno attivo per gruppo. Prop `name`,
  `value`, `icon`, `iconColor`, `title`, `subtitle`, `selected`, `onSelect`.
- `CheckOption`: checkbox con quadratino volt. Prop `label`, `checked`, `onChange(checked)`.
- `RangeSlider`: slider a due tratti (min → mid nella prima metà, mid → max nella seconda),
  parte percorsa a gradiente. Prop `id`, `value`, `onChange`, `min`, `mid`, `max`, `step`,
  `marks` (stringhe o `{ label, detail }`: il dettaglio si vede solo da 768px), `valueText`.
- `FeatureCard`: card `bg-carbon2` con icona in un quadratino `bg-badge2`, titolo e descrizione.
  Prop `icon`, `iconColor`, `title`, `description`.
- `TestimonialCard`: recensione con stelle volt, citazione e firma (iniziale in un quadratino
  `bg-badge2`, nome e ruolo). Prop `quote`, `name`, `role`, `initialColor`, `rating`.
- `IconBox`: quadratino `bg-badge2` con icona (o iniziale) colorata. Prop `color`, `size`
  (40 di default), `className`. Usato da `FeatureCard`, `TestimonialCard`, `InfoTile`, `ContactCta`.
- `FormField`: etichetta + campo (`as` `input`/`textarea`) + messaggio di errore collegato con
  `aria-describedby`. Prop `id`, `label`, `type`, `required`, `error`, `className`; le altre
  passano al campo. Stile in `.form-field` (fondo `--carbon-1`, bordo volt al focus, rose in errore).
- `StickyBar`: barra fissa in fondo allo schermo solo sotto 992px, prop `visible`, `label`;
  quando è nascosta è `inert`. Usata dal Simulator per tenere il prezzo visibile su telefono.
- Importi grandi: `.metric-value` + `.price-value` (`min(5rem, 14cqi)`, dentro un `.metric-card`).

## Sezioni della pagina
Navbar, Hero (`#home`), MetricsStrip, Solutions (`#servizi`), Simulator (`#simulatore`),
Pillars (`#chi-siamo`), Trust, ContactCta (`#contatti`), Footer.
Dentro Solutions le card hanno ancore proprie: `#smart`, `#fotovoltaico`, `#industriale`, `#emergenze`.
Lo scorrimento verso le ancore è morbido (disattivato con `prefers-reduced-motion`).
Riferimenti visivi in `design/` (un'immagine per sezione).