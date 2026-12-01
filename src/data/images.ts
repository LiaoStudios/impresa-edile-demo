// Foto della demo (Unsplash, licenza libera) — da sostituire con le foto dei cantieri veri.
// Ogni immagine esiste in /images/<chiave>.webp (1600px) e /images/<chiave>-sm.webp (800px).
export const images = {
  'hero-villa': { w: 1600, h: 1200, alt: 'Villa moderna con piscina appena consegnata' },
  'facciata-ponteggio': { w: 1600, h: 1065, alt: 'Ponteggio su facciata per posa del cappotto termico' },
  'tetto-coppi': { w: 1600, h: 1067, alt: 'Operai al lavoro sul rifacimento di un tetto in coppi' },
  bagno: { w: 1600, h: 1360, alt: 'Bagno ristrutturato con vasca freestanding e doccia in vetro' },
  'bagno-2': { w: 1600, h: 1200, alt: 'Bagno moderno con rivestimento effetto pietra e luci led' },
  cucina: { w: 1600, h: 1067, alt: 'Cucina luminosa con isola dopo la ristrutturazione' },
  soggiorno: { w: 1600, h: 1000, alt: 'Soggiorno open space con grandi vetrate' },
  'soggiorno-2': { w: 1600, h: 1200, alt: 'Soggiorno ristrutturato dai toni caldi' },
  ristrutturazione: { w: 1600, h: 1067, alt: 'Appartamento durante la demolizione con puntelli di sostegno' },
  'nuova-costruzione': { w: 1600, h: 1060, alt: 'Cantiere di nuova costruzione con armature in acciaio' },
  'cantiere-squadra': { w: 1600, h: 1200, alt: 'Capocantiere e tecnico che verificano il cantiere' },
  progetto: { w: 1600, h: 900, alt: 'Tecnico che disegna il progetto della ristrutturazione' },
  'progetto-2': { w: 1600, h: 2133, alt: 'Tecnico che controlla le tavole di progetto in cantiere' },
  tecnici: { w: 1600, h: 1067, alt: 'Due tecnici con caschetto che consultano il progetto su tablet' },
  intonaco: { w: 1600, h: 1067, alt: 'Mani di un artigiano che stendono l’intonaco con la cazzuola' },
  pavimento: { w: 1600, h: 1067, alt: 'Parquet in rovere posato a spina di pesce' },
  'villa-italiana': { w: 1600, h: 2400, alt: 'Villa storica restaurata con facciata intonacata' },
  'casa-coppi': { w: 1600, h: 1200, alt: 'Casa colonica con tetto in coppi vista dall’alto' },
  palazzina: { w: 1600, h: 1849, alt: 'Palazzina residenziale con facciata rinnovata' },
  corridoio: { w: 1600, h: 1067, alt: 'Corridoio di un appartamento in fase di finitura' },
  falegname: { w: 1600, h: 1067, alt: 'Carpentiere che lavora le travi in legno per la copertura' },
  'villa-piscina': { w: 1600, h: 1067, alt: 'Villa bifamiliare di nuova costruzione con piscina' },
} as const

export type ImageKey = keyof typeof images
