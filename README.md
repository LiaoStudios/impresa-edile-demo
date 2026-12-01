# Impresa edile — sito demo

Demo gratuita per l'impresa edile del papà della cliente. **Tutti i dati sono segnaposto** (nome "Rinaldi Costruzioni", telefono, indirizzo, numeri, recensioni, lavori, foto): vanno sostituiti appena arrivano le informazioni vere → vedi `DA-VERIFICARE.md`.

Vite + React + TypeScript + Tailwind + Framer Motion, pagine prerenderizzate per la SEO (stesso schema dei siti precedenti).

## Avvio

```bash
npm install
npm run dev        # http://localhost:5190
npm run build      # dist/ — type-check, build, SSR, prerender, sitemap
npm run preview    # anteprima della build
```

## Pagine

| URL | Contenuto |
| --- | --- |
| `/` | Hero con doppia CTA + scelta rapida del lavoro, numeri, servizi, perché noi, metodo in 4 passi, lavori, recensioni, detrazioni, zone servite, FAQ, CTA finale |
| `/servizi` | Panoramica dei 6 servizi |
| `/servizi/<slug>` | 6 pagine servizio (parola chiave + Bologna): cosa comprende, punti di forza, metodo, FAQ, **form preventivo già compilato col servizio** |
| `/lavori` | Portfolio con filtro per categoria |
| `/chi-siamo` | Storia, numeri, valori |
| `/preventivo` | Form a 3 step + telefono/WhatsApp/email, orari (anche `/contatti`) |
| `/privacy` | Informativa provvisoria (noindex) |

## Conversione

- CTA "Preventivo gratuito" sempre visibile in navbar; su mobile barra fissa in basso **Chiama · WhatsApp · Preventivo**.
- Form a 3 step (lavoro → dettagli → contatti), 60 secondi, solo nome e telefono obbligatori. I link `/preventivo?tipo=<slug>` saltano direttamente allo step 2.
- Se l'invio fallisce compare il pulsante "Invia su WhatsApp" con il riepilogo già scritto.
- Invio con **Netlify Forms** (form `preventivo`). `company.demo = true` mostra la conferma anche senza backend: **mettere `false` quando va online**.

## Dove modificare

- `src/data/company.ts` — nome, contatti, indirizzo, orari, numeri, zone servite, modalità demo
- `src/data/services.ts` — i 6 servizi (testi, SEO, FAQ, foto)
- `src/data/content.ts` — metodo, motivi, lavori, recensioni, FAQ della home
- `src/data/images.ts` — elenco foto con testo alternativo
- Foto: metti i file in `_sorgenti-foto/full/<nome>.jpg` (stessi nomi) → `npm run images` → `public/images/*.webp` (+ og-image)
- Colori e font: `tailwind.config.ts` (pietra, grafite, **cotto** come accento), Archivo stretto per i titoli + Instrument Sans

## SEO

- HTML statico per ogni pagina con title, description, canonical, Open Graph, JSON-LD: `GeneralContractor` (con zone servite e catalogo servizi), `Service`, `BreadcrumbList`, `FAQPage`.
- `sitemap.xml`, `robots.txt`, `404.html` generati da `scripts/prerender.mjs` (le pagine servizio derivano da `services.ts`).
- Impostare `VITE_SITE_URL` (dominio vero) e, per GitHub Pages in sottocartella, `BASE_PATH=/nome-repo/`.
- Nessun cookie né servizio esterno: font self-hosted, nessuna mappa incorporata.

## Foto

Foto di esempio da Unsplash (licenza libera, anche commerciale) — elenco in `_sorgenti-foto/CREDITI-unsplash.txt`. Da sostituire con i cantieri veri dell'impresa.
