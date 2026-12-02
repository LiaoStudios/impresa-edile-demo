import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { company } from '../data/company'
import { Img, Reveal } from './ui'
import { WhatsAppIcon } from './WhatsAppIcon'

/** Chiusura di pagina: invito al preventivo con le tre vie di contatto. */
export function CtaBand({ title = 'Raccontaci il tuo progetto.', text }: { title?: string; text?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-graphite py-16 md:py-32">
      <div className="absolute inset-0 -z-10 opacity-30">
        <Img k="progetto" sizes="100vw" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-graphite via-graphite/90 to-graphite/60" />
      <div className="shell">
        <Reveal className="max-w-3xl text-center md:text-left">
          <p className="eyebrow text-cotto-soft">Sopralluogo gratuito · Preventivo in 48 ore</p>
          <h2 className="h2 mt-5 text-stone">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg md:mx-0 leading-relaxed text-stone/70">
            {text ?? 'Ti richiamiamo entro un giorno lavorativo, fissiamo il sopralluogo e ricevi un preventivo dettagliato. Nessun impegno.'}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center md:mt-10 md:justify-start">
            <Link to="/preventivo" className="btn-cotto justify-center !px-7 !py-4 text-base">
              Richiedi il preventivo <ArrowRight className="h-5 w-5" />
            </Link>
            <a href={company.phoneHref} className="btn-ghost-light justify-center !py-4">
              <Phone className="h-4 w-4" /> {company.phone}
            </a>
            <a href={company.whatsappHref} target="_blank" rel="noopener" className="btn-ghost-light justify-center !py-4">
              <WhatsAppIcon className="h-4 w-4" /> Scrivici su WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
