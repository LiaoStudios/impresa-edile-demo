import type { ImageKey } from './images'

// Testi di esempio della demo: recensioni, lavori e FAQ vanno sostituiti con quelli reali.

export const steps = [
  { n: '01', title: 'Sopralluogo gratuito', text: 'Veniamo a vedere, misuriamo e ascoltiamo cosa desideri. Senza impegno.' },
  { n: '02', title: 'Preventivo in 48 ore', text: 'Voce per voce, con materiali, tempi e costi. Nessuna voce “varia”.' },
  { n: '03', title: 'Cantiere organizzato', text: 'Un capocantiere dedicato, cronoprogramma scritto e aggiornamenti settimanali.' },
  { n: '04', title: 'Consegna e garanzia', text: 'Pulizia finale, documentazione completa e garanzia scritta sui lavori.' },
]

export const reasons = [
  { title: 'Prezzo bloccato a preventivo', text: 'Quello che firmi è quello che paghi. Gli extra si concordano prima, per iscritto.' },
  { title: 'Tempi scritti nel contratto', text: 'Data di inizio e di consegna nero su bianco, non promesse a voce.' },
  { title: 'Squadre interne', text: 'Muratori, piastrellisti e cartongessisti nostri: meno subappalti, più controllo.' },
  { title: 'Pratiche e detrazioni', text: 'CILA, SCIA e documentazione per le detrazioni fiscali le seguiamo noi.' },
]

export interface Project {
  slug: string
  title: string
  place: string
  year: number
  category: 'Ristrutturazioni' | 'Bagni' | 'Facciate' | 'Tetti' | 'Nuove costruzioni'
  duration: string
  size: string
  image: ImageKey
  text: string
}

export const projects: Project[] = [
  { slug: 'appartamento-santo-stefano', title: 'Appartamento anni ’60 riportato a nuovo', place: 'Bologna, quartiere Santo Stefano', year: 2026, category: 'Ristrutturazioni', duration: '12 settimane', size: '110 m²', image: 'soggiorno', text: 'Demolizione completa, nuovi impianti, open space cucina-soggiorno e pavimenti in rovere.' },
  { slug: 'villa-casalecchio', title: 'Villa bifamiliare in classe A', place: 'Casalecchio di Reno', year: 2025, category: 'Nuove costruzioni', duration: '14 mesi', size: '2 × 160 m²', image: 'villa-piscina', text: 'Struttura antisismica, cappotto da 16 cm, pompa di calore e fotovoltaico.' },
  { slug: 'tetto-san-lazzaro', title: 'Tetto ventilato con coppi recuperati', place: 'San Lazzaro di Savena', year: 2026, category: 'Tetti', duration: '3 settimane', size: '180 m²', image: 'tetto-coppi', text: 'Nuova struttura in legno, isolamento e recupero dei coppi originali.' },
  { slug: 'bagno-castel-maggiore', title: 'Bagno con doccia filo pavimento', place: 'Castel Maggiore', year: 2026, category: 'Bagni', duration: '9 giorni', size: '7 m²', image: 'bagno', text: 'Vasca sostituita da doccia a filo, grandi lastre e mobile sospeso su misura.' },
  { slug: 'condominio-cappotto', title: 'Cappotto termico su condominio', place: 'Bologna, zona Mazzini', year: 2025, category: 'Facciate', duration: '4 mesi', size: '24 unità', image: 'facciata-ponteggio', text: 'Cappotto, frontalini e tinteggiatura con il condominio abitato.' },
  { slug: 'cucina-zola', title: 'Cucina e zona giorno open space', place: 'Zola Predosa', year: 2025, category: 'Ristrutturazioni', duration: '6 settimane', size: '45 m²', image: 'cucina', text: 'Abbattimento tramezzo, trave in acciaio e nuova cucina con isola.' },
  { slug: 'villa-storica-pianoro', title: 'Restauro di villa storica', place: 'Pianoro', year: 2024, category: 'Facciate', duration: '7 mesi', size: '320 m²', image: 'villa-italiana', text: 'Consolidamento, intonaci a calce e recupero delle persiane originali.' },
  { slug: 'bagno-imola', title: 'Bagno padronale effetto pietra', place: 'Imola', year: 2025, category: 'Bagni', duration: '11 giorni', size: '9 m²', image: 'bagno-2', text: 'Rivestimento in gres effetto pietra, nicchie con luce led e sanitari sospesi.' },
]

export const testimonials = [
  { name: 'Giulia M.', place: 'Bologna', job: 'Ristrutturazione appartamento', text: 'Ci avevano dato una data di consegna e l’hanno rispettata. Il capocantiere ci mandava le foto ogni venerdì: non ci siamo mai sentiti persi.' },
  { name: 'Roberto e Anna', place: 'Casalecchio di Reno', job: 'Nuova costruzione', text: 'Preventivo chiarissimo, nessuna sorpresa a fine lavori. Casa calda d’inverno e bollette dimezzate rispetto a prima.' },
  { name: 'Studio Ferri', place: 'Amministrazione condomini', job: 'Facciata condominiale', text: 'Puntuali con documenti e comunicazioni ai condomini. Il cantiere era sempre in ordine e i residenti non si sono mai lamentati.' },
]

export const faqs = [
  { q: 'Il sopralluogo è davvero gratuito?', a: 'Sì. Veniamo a vedere, prendiamo le misure e ti spieghiamo le possibilità. Non c’è nessun impegno.' },
  { q: 'In quanto tempo ricevo il preventivo?', a: 'Di solito entro 48 ore lavorative dal sopralluogo. Per lavori grandi o condomini può servire qualche giorno in più per il computo metrico.' },
  { q: 'Il prezzo può cambiare durante i lavori?', a: 'No, il preventivo è a corpo e voce per voce. Eventuali lavori aggiuntivi che chiedi tu si concordano prima, per iscritto.' },
  { q: 'Vi occupate voi delle pratiche comunali?', a: 'Sì, il nostro tecnico prepara e presenta CILA o SCIA, segue la direzione lavori e prepara la documentazione per le detrazioni fiscali.' },
  { q: 'Che garanzie date sui lavori?', a: 'Lavori coperti da garanzia scritta, assicurazione RC e DURC sempre regolare. A fine cantiere consegniamo le certificazioni di impianti e materiali.' },
  { q: 'In quali zone lavorate?', a: 'A Bologna e in tutta la provincia: Casalecchio, San Lazzaro, Castel Maggiore, Zola Predosa, Imola e comuni vicini.' },
]
