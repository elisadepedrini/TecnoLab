# TecnoLab - Sito Vetrina (azienda fittizia)

Link Live Demo: [Vercel]

Anteprima visiva: [screenshot]

## Tecnologie utilizzate

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_React-F56565?style=for-the-badge&logo=lucide&logoColor=white)


## Cos'è

TecnoLab è un progetto personale di portfolio che simula il sito vetrina di un'azienda elettrica fittizia.
L'obiettivo è sperimentare e migliorare le mie competenze in React e JS e l'aiuto dell'IA.

Lo stile è "Cyber-Industrial": sfondi quasi neri, accenti elettrici giallo, arancio e pesca, bagliori (glow) al posto delle ombre classiche.

## Stack Tecnologico
 - **React 19** per l'interfaccia a componenti
 - **Vite** per lo sviluppo e la build
 - **Bootstrap 5** per griglia e utility di layout, affiancato da CSS personalizzato con un design system a variabili
 - **Lucide React** per le icone
 - **Oxlint** per il controllo del codice
 - Font **Syne** (titoli) e **Space Grotesk** (testi) da Google Fonts

## Sezioni della pagina

Il sito è una one-page: i link della navbar e del footer portano alle sezioni con uno scorrimento morbido.

| Sezione | Contenuto |
|---|---|
| **Navbar** | Marchio, link alle sezioni, badge "Pronto intervento" con LED pulsante, menu hamburger su mobile |
| **Hero** | Titolo con parola a gradiente, statistiche e card con pannello "glass" e barra di carica dello storage |
| **MetricsStrip** | Quattro numeri chiave che salgono da 0 quando entrano nello schermo |
| **Solutions** | Griglia a blocchi con tre servizi e una card per le emergenze con chiamata diretta e "copia numero" |
| **Simulator** | Preventivo interattivo: tipologia, metratura con slider e dotazioni, con stima ricalcolata in tempo reale |
| **Pillars** | I tre punti di forza dell'azienda |
| **Trust** | Partner certificati e recensioni dei clienti |
| **ContactCta** | Modulo di richiesta sopralluogo con validazione dei campi |
| **Footer** | Navigazione, numero di emergenza, iscrizione al bollettino tecnico e barra legale |

## Interazioni e dettagli

- **Contatori animati**: i numeri della MetricsStrip partono da 0 quando la sezione diventa visibile (`IntersectionObserver` + `requestAnimationFrame`).
- **Simulatore**: la stima (importo, potenza, risparmio annuo e anni di ammortamento) si aggiorna a ogni scelta. Lo slider della metratura è a due tratti, così il valore di riferimento di 500 m² sta sempre al centro.
- **Moduli**: il modulo contatti e l'iscrizione al bollettino controllano i campi e aprono il programma di posta con la richiesta già compilata (il sito non ha un backend).
- **Numeri sempre dentro le card**: le cifre grandi usano le container query (`cqi`), così si adattano alla larghezza della card senza mai uscirne.
- **Hover elettrici**: i bottoni si illuminano con un glow giallo, rosa o con un bordo volt, secondo la variante.

## Versione mobile

Il sito è pensato anche per la visita da smartphone, con alcune interazioni dedicate:

- **Navbar sempre a portata di pollice**: sotto i 1200px resta fissa in alto con il menu hamburger. Al tocco su un link il menu si richiude e la pagina scorre alla sezione, senza che il titolo finisca sotto la barra.
- **Prezzo sempre visibile nel simulatore**: mentre si scelgono tipologia, metratura e dotazioni, una barra fissa in fondo allo schermo mostra la stima aggiornata in tempo reale, con il bottone "Vedi stima". Sparisce quando il riquadro della stima è sullo schermo o si esce dal simulatore.
- **Card da scorrere col dito**: metriche, pilastri e recensioni diventano una fila orizzontale con aggancio (scroll snap); la card successiva si intravede a destra. Così la pagina resta più corta e i contatori partono quando si scorre la loro card.
- **Chiamata diretta**: il numero di emergenza nella card dedicata e nel footer si chiama con un tocco; "Copia numero" lo copia negli appunti.
- **Layout ripensato per lo schermo stretto**: bottoni a tutta larghezza uno sotto l'altro, etichette dello slider abbreviate, voci della stima con l'etichetta sopra il valore.
- **Barra del browser scura**: il `theme-color` colora l'interfaccia del browser con il colore di sfondo del sito.

## Accessibilità e responsive

- Tutte le animazioni rispettano `prefers-reduced-motion`: con il movimento ridotto i contatori mostrano subito il valore finale e il LED resta fermo.
- I controlli del simulatore sono veri radio button, checkbox e slider, utilizzabili anche da tastiera, con un contorno volt visibile al focus.
- I campi dei moduli hanno etichette collegate e messaggi di errore letti dai lettori di schermo.
- Il layout si adatta da 320px a 1920px senza scorrimento orizzontale; i titoli grandi hanno una dimensione fluida.
- Le file di card scorrevoli si possono usare anche da tastiera, e la barra del prezzo, quando è nascosta, viene ignorata da tastiera e lettori di schermo.

## Struttura del progetto

```
src/
├── components/
│   ├── layout/    Navbar, Footer
│   ├── section/   una sezione della pagina per file (Hero, Solutions, Simulator, ...)
│   └── ui/        componenti riutilizzabili (Button, Badge, MetricCounter, RangeSlider, ...)
├── data/          testi, liste e contatti separati dai componenti
├── assets/        immagini
└── index.css      design system: variabili colore, tipografia, classi utility
design/            riferimenti visivi, un'immagine per sezione
DESIGN.md          documentazione del design system e dei componenti
```

## Come avviarlo in locale

Serve Node.js.

```bash
npm install      # installa le dipendenze
npm run dev      # avvia il server di sviluppo
npm run build    # crea la versione di produzione in dist/
npm run lint     # controlla il codice
```

## Nota sui contenuti

Azienda, recensioni, partner, numeri di telefono e indirizzi email sono inventati. Gli indirizzi usano il dominio riservato `.example`, quindi nessun messaggio arriva a destinatari reali. I prezzi del simulatore sono indicativi e servono solo a dimostrare il calcolo.

## Contatti

Elisa De Pedrini
Linkedin: www.linkedin.com/in/elisa-de-pedrini-3116402a0
Email: elisa.depedrini@gmail.com
