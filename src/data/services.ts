import type { ImageKey } from './images'

export type ServiceIcon = 'home' | 'bath' | 'layers' | 'roof' | 'crane' | 'building'

export interface Service {
  slug: string
  /** Nome breve (menu, card) */
  name: string
  /** H1 della pagina: parola chiave + città */
  h1: string
  seoTitle: string
  seoDescription: string
  icon: ServiceIcon
  image: ImageKey
  gallery: ImageKey[]
  short: string
  intro: string
  includes: string[]
  highlights: { title: string; text: string }[]
  faqs: { q: string; a: string }[]
}

export const services: Service[] = [
  {
    slug: 'ristrutturazioni-chiavi-in-mano',
    name: 'Ristrutturazioni chiavi in mano',
    h1: 'Ristrutturazioni chiavi in mano a Bologna',
    seoTitle: 'Ristrutturazione casa chiavi in mano a Bologna',
    seoDescription:
      'Ristrutturazione completa di appartamenti e case a Bologna e provincia: progetto, pratiche, cantiere e consegna con un unico referente. Sopralluogo gratuito.',
    icon: 'home',
    image: 'soggiorno',
    gallery: ['ristrutturazione', 'corridoio', 'soggiorno-2'],
    short: 'Dalla demolizione alle finiture, un solo referente e un prezzo chiaro fin dall’inizio.',
    intro:
      'Ci occupiamo di tutto: rilievo, progetto, pratiche comunali, demolizioni, impianti, massetti, pavimenti, cartongesso, tinteggiature e serramenti. Tu scegli materiali e finiture, al coordinamento delle squadre pensiamo noi.',
    includes: [
      'Rilievo e progetto con il nostro tecnico',
      'Pratiche edilizie (CILA / SCIA) e direzione lavori',
      'Demolizioni e smaltimento macerie certificato',
      'Impianti elettrici, idraulici e di riscaldamento',
      'Massetti, pavimenti, rivestimenti e cartongesso',
      'Serramenti, porte interne e tinteggiature',
    ],
    highlights: [
      { title: 'Prezzo bloccato', text: 'Il preventivo è voce per voce: quello che firmi è quello che paghi.' },
      { title: 'Cronoprogramma scritto', text: 'Data di inizio e consegna nero su bianco, aggiornamenti ogni settimana.' },
      { title: 'Un unico referente', text: 'Un capocantiere dedicato che risponde al telefono, sempre.' },
    ],
    faqs: [
      {
        q: 'Quanto costa ristrutturare un appartamento a Bologna?',
        a: 'Dipende da cosa si rifà: una ristrutturazione completa con impianti nuovi parte in genere da qualche centinaio di euro al metro quadro. Dopo il sopralluogo gratuito ricevi un preventivo dettagliato voce per voce, senza sorprese.',
      },
      {
        q: 'Quanto durano i lavori?',
        a: 'Per un appartamento di 80–100 m² con rifacimento completo servono in media 10–14 settimane. La data di consegna è scritta nel contratto.',
      },
      {
        q: 'Posso restare in casa durante i lavori?',
        a: 'Per interventi parziali sì: organizziamo il cantiere per stanze e proteggiamo gli ambienti abitati. Per una ristrutturazione completa ti consigliamo una sistemazione temporanea, e ti diciamo con precisione per quante settimane.',
      },
    ],
  },
  {
    slug: 'ristrutturazione-bagno',
    name: 'Rifacimento bagni',
    h1: 'Rifacimento e ristrutturazione bagno a Bologna',
    seoTitle: 'Ristrutturazione bagno a Bologna in 10 giorni lavorativi',
    seoDescription:
      'Rifacimento bagno completo a Bologna: demolizione, impianti, piastrelle, sanitari e doccia filo pavimento. Tempi certi e preventivo gratuito in 48 ore.',
    icon: 'bath',
    image: 'bagno',
    gallery: ['bagno-2', 'intonaco', 'pavimento'],
    short: 'Bagno nuovo in tempi certi: impianti, rivestimenti, doccia filo pavimento e sanitari sospesi.',
    intro:
      'Il bagno è la stanza dove ogni dettaglio si vede. Rifacciamo impianti e scarichi, impermeabilizziamo, posiamo grandi lastre e mosaici, montiamo sanitari, box doccia e mobili. Ti accompagniamo anche nella scelta dei materiali.',
    includes: [
      'Demolizione e smaltimento del vecchio bagno',
      'Nuovo impianto idraulico ed elettrico',
      'Impermeabilizzazione certificata della zona doccia',
      'Posa piastrelle, grandi lastre e mosaico',
      'Doccia filo pavimento, vasca o vasca-doccia',
      'Sanitari, rubinetteria, mobile e box doccia',
    ],
    highlights: [
      { title: 'In circa 10 giorni', text: 'Per un bagno standard, dalla demolizione alla consegna.' },
      { title: 'Showroom partner', text: 'Ti accompagniamo a scegliere piastrelle e sanitari ai prezzi riservati all’impresa.' },
      { title: 'Zero polvere in casa', text: 'Teli, protezioni e pulizia a fine giornata.' },
    ],
    faqs: [
      {
        q: 'Quanto tempo serve per rifare un bagno?',
        a: 'Per un bagno di dimensioni standard servono in media 8–12 giorni lavorativi, compresi impianti e finiture.',
      },
      {
        q: 'Si può trasformare la vasca in doccia senza rifare tutto il bagno?',
        a: 'Sì: è un intervento che facciamo spesso, in 2–3 giorni, con piatto doccia a filo e nuovo rivestimento nella sola zona interessata.',
      },
    ],
  },
  {
    slug: 'cappotto-termico-facciate',
    name: 'Cappotto termico e facciate',
    h1: 'Cappotto termico e rifacimento facciate a Bologna',
    seoTitle: 'Cappotto termico e rifacimento facciate a Bologna',
    seoDescription:
      'Isolamento a cappotto, rifacimento facciate e risanamento frontalini per case e condomini a Bologna. Più comfort, bollette più leggere, casa che vale di più.',
    icon: 'layers',
    image: 'facciata-ponteggio',
    gallery: ['tecnici', 'palazzina', 'villa-italiana'],
    short: 'Isolamento a cappotto, ripristino frontalini e tinteggiature esterne per case e condomini.',
    intro:
      'Un cappotto ben progettato riduce le dispersioni, elimina muffe e ponti termici e rinnova l’aspetto dell’edificio. Montiamo ponteggi certificati, gestiamo la sicurezza e lavoriamo con sistemi a marchio certificato.',
    includes: [
      'Diagnosi e scelta dello spessore isolante',
      'Ponteggi certificati e piano di sicurezza',
      'Posa cappotto con sistema certificato',
      'Risanamento frontalini, balconi e cornicioni',
      'Intonaci, rasature e tinteggiature esterne',
      'Supporto per le detrazioni fiscali',
    ],
    highlights: [
      { title: 'Comfort tutto l’anno', text: 'Più caldo d’inverno, più fresco d’estate, meno condensa e muffa.' },
      { title: 'Cantiere sicuro', text: 'Ponteggi a norma, accessi protetti per chi abita nel palazzo.' },
      { title: 'Pratiche seguite', text: 'Ti aiutiamo con la documentazione tecnica per le detrazioni.' },
    ],
    faqs: [
      {
        q: 'Il cappotto si può fare anche in condominio?',
        a: 'Sì, serve la delibera assembleare. Prepariamo noi la documentazione tecnica e il preventivo da presentare all’amministratore.',
      },
      {
        q: 'Quanto si risparmia in bolletta con il cappotto?',
        a: 'Dipende da edificio e impianto, ma su case non isolate il risparmio sul riscaldamento è spesso significativo. Con la diagnosi iniziale ti diamo una stima sul tuo caso.',
      },
    ],
  },
  {
    slug: 'tetti-coperture',
    name: 'Tetti e coperture',
    h1: 'Rifacimento tetti e coperture a Bologna',
    seoTitle: 'Rifacimento tetto e coperture a Bologna',
    seoDescription:
      'Rifacimento tetti, coperture in coppi, isolamento e impermeabilizzazioni a Bologna e provincia. Riparazione infiltrazioni e linee vita. Sopralluogo gratuito.',
    icon: 'roof',
    image: 'tetto-coppi',
    gallery: ['casa-coppi', 'falegname', 'nuova-costruzione'],
    short: 'Rifacimento completo, isolamento, impermeabilizzazione e riparazione infiltrazioni.',
    intro:
      'Dal semplice ripasso dei coppi al rifacimento completo con struttura in legno ventilata e isolata. Interveniamo anche in urgenza per infiltrazioni e danni da maltempo.',
    includes: [
      'Ispezione e preventivo con foto del tetto',
      'Ripasso coppi e sostituzione tegole rotte',
      'Rifacimento completo con tetto ventilato',
      'Isolamento termico e guaine impermeabili',
      'Lattonerie, grondaie e pluviali',
      'Linee vita e lucernari',
    ],
    highlights: [
      { title: 'Interventi urgenti', text: 'Per infiltrazioni in corso mettiamo in sicurezza in tempi rapidi.' },
      { title: 'Foto prima e dopo', text: 'Ti mostriamo cosa c’è sul tetto, anche dove non puoi salire.' },
      { title: 'Garanzia scritta', text: 'Su impermeabilizzazioni e rifacimenti.' },
    ],
    faqs: [
      {
        q: 'Ogni quanto va controllato il tetto?',
        a: 'Un controllo ogni 2–3 anni e dopo eventi atmosferici forti evita la maggior parte delle infiltrazioni.',
      },
      {
        q: 'Si può rifare il tetto mantenendo i coppi originali?',
        a: 'Sì, quando sono in buono stato li recuperiamo e li rimontiamo sopra un nuovo pacchetto isolato e impermeabile.',
      },
    ],
  },
  {
    slug: 'nuove-costruzioni',
    name: 'Nuove costruzioni',
    h1: 'Nuove costruzioni e ampliamenti a Bologna',
    seoTitle: 'Costruzione case e ampliamenti a Bologna',
    seoDescription:
      'Costruzione di ville, bifamiliari e ampliamenti in classe energetica alta a Bologna e provincia. Struttura antisismica, progetto e cantiere con un’unica impresa.',
    icon: 'crane',
    image: 'villa-piscina',
    gallery: ['nuova-costruzione', 'progetto', 'cantiere-squadra'],
    short: 'Ville, bifamiliari e ampliamenti: struttura antisismica e alta classe energetica.',
    intro:
      'Seguiamo la costruzione dalle fondazioni alle finiture, coordinando progettisti, strutturisti e impiantisti. Edifici antisismici, ben isolati e pensati per costare poco da vivere.',
    includes: [
      'Studio di fattibilità sul lotto',
      'Fondazioni e strutture antisismiche',
      'Murature, solai e coperture',
      'Impianti ad alta efficienza',
      'Finiture interne ed esterne',
      'Sistemazioni esterne e recinzioni',
    ],
    highlights: [
      { title: 'Alta classe energetica', text: 'Involucro isolato e impianti efficienti, bollette contenute.' },
      { title: 'Struttura antisismica', text: 'Calcoli e direzione lavori secondo le norme tecniche vigenti.' },
      { title: 'Stati di avanzamento', text: 'Paghi a stadi di lavoro completati e verificati.' },
    ],
    faqs: [
      {
        q: 'Seguite anche la parte di progettazione?',
        a: 'Sì, lavoriamo con progettisti di fiducia oppure con il tuo tecnico: in entrambi i casi coordiniamo noi il cantiere.',
      },
    ],
  },
  {
    slug: 'lavori-condominiali',
    name: 'Lavori per condomini',
    h1: 'Manutenzione e lavori condominiali a Bologna',
    seoTitle: 'Lavori condominiali e manutenzione edifici a Bologna',
    seoDescription:
      'Manutenzione straordinaria per condomini a Bologna: facciate, coperture, vani scala, impermeabilizzazioni e frontalini. Preventivi chiari per amministratori.',
    icon: 'building',
    image: 'palazzina',
    gallery: ['facciata-ponteggio', 'cantiere-squadra', 'tecnici'],
    short: 'Manutenzione straordinaria, facciate, coperture e vani scala. Preventivi pronti per l’assemblea.',
    intro:
      'Lavoriamo con amministratori e consiglieri: preventivi comparabili, cronoprogramma, comunicazioni ai condomini e cantiere organizzato per disturbare il meno possibile.',
    includes: [
      'Sopralluogo con amministratore',
      'Preventivo e capitolato per l’assemblea',
      'Facciate, cappotti e frontalini',
      'Coperture, terrazzi e impermeabilizzazioni',
      'Vani scala, androni e parti comuni',
      'Avvisi ai condomini e gestione accessi',
    ],
    highlights: [
      { title: 'Pronti per l’assemblea', text: 'Documentazione chiara da presentare ai condomini.' },
      { title: 'Comunicazione costante', text: 'Aggiornamenti periodici all’amministratore.' },
      { title: 'Regolarità certificata', text: 'DURC, assicurazioni e sicurezza sempre in ordine.' },
    ],
    faqs: [
      {
        q: 'Partecipate alle assemblee condominiali?',
        a: 'Sì, se l’amministratore lo ritiene utile veniamo a presentare il progetto e a rispondere alle domande dei condomini.',
      },
    ],
  },
]

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)
