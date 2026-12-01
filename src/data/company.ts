// ─────────────────────────────────────────────────────────────────────────────
//  DATI DELL'IMPRESA — tutto ciò che va adattato al cliente sta qui.
//  Sono SEGNAPOSTO per la demo: nome, numeri, indirizzo e P.IVA vanno sostituiti
//  con quelli veri (vedi DA-VERIFICARE.md).
// ─────────────────────────────────────────────────────────────────────────────

export const company = {
  // Modalità demo: il modulo preventivo mostra la conferma anche se l'invio non riesce
  // (la demo non ha un backend). Mettere false quando il sito va online su Netlify.
  demo: true,

  name: 'Rinaldi Costruzioni',
  shortName: 'Rinaldi',
  legalName: 'Rinaldi Costruzioni S.r.l.',
  vat: '00000000000',
  founded: 1989,
  tagline: 'Impresa edile a Bologna',

  // Contatti
  phone: '051 000 0000',
  phoneHref: 'tel:+390510000000',
  whatsapp: '+39 333 000 0000',
  whatsappHref: 'https://wa.me/393330000000',
  email: 'info@rinaldicostruzioni.it',

  // Sede
  address: 'Via dell’Industria 12',
  zip: '40138',
  city: 'Bologna',
  province: 'BO',
  region: 'Emilia-Romagna',
  geo: { lat: 44.4949, lng: 11.3426 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bologna',

  hours: [
    { days: 'Lunedì – Venerdì', value: '08:00 – 12:30 · 14:00 – 18:00' },
    { days: 'Sabato', value: 'su appuntamento' },
    { days: 'Domenica', value: 'chiuso' },
  ],

  // Numeri di fiducia (segnaposto: chiedere i dati reali)
  stats: [
    { value: new Date().getFullYear() - 1989, suffix: '', label: 'anni di cantieri' },
    { value: 620, suffix: '+', label: 'lavori consegnati' },
    { value: 24, suffix: '', label: 'tecnici e operai interni' },
    { value: 48, suffix: 'h', label: 'per avere il preventivo' },
  ],

  social: {
    facebook: '',
    instagram: '',
  },

  // Zone servite (SEO locale)
  areas: [
    'Bologna',
    'Casalecchio di Reno',
    'San Lazzaro di Savena',
    'Castel Maggiore',
    'Zola Predosa',
    'Pianoro',
    'Granarolo dell’Emilia',
    'Castenaso',
    'Calderara di Reno',
    'Anzola dell’Emilia',
    'Sasso Marconi',
    'Budrio',
    'Imola',
    'San Giovanni in Persiceto',
  ],
}

export type Company = typeof company
