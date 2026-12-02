import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { company } from '../data/company'
import { Seo } from '../components/Seo'
import { QuoteForm } from '../components/QuoteForm'
import { WhatsAppIcon } from '../components/WhatsAppIcon'
import { Img } from '../components/ui'
import { breadcrumbSchema, businessSchema, graph } from '../lib/schema'

export function Quote() {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Preventivo', path: '/preventivo' }]
  return (
    <>
      <Seo
        title="Preventivo gratuito lavori edili a Bologna"
        description="Richiedi un preventivo gratuito per ristrutturazioni e lavori edili a Bologna e provincia. Sopralluogo senza impegno e preventivo dettagliato in 48 ore."
        path="/preventivo"
        jsonLd={graph(businessSchema(), breadcrumbSchema(crumbs))}
      />
      <section className="relative isolate overflow-hidden bg-graphite pb-44 pt-28 md:pb-56 md:pt-40">
        <div className="absolute inset-0 -z-20 opacity-40"><Img k="progetto" eager sizes="100vw" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-graphite/70 to-graphite" />
        <div className="shell text-center md:text-left">
          <p className="eyebrow fade-up text-cotto-soft">Preventivo gratuito · Senza impegno</p>
          <h1 className="h1 fade-up mx-auto mt-5 max-w-4xl md:mx-0 text-stone [animation-delay:80ms]">Raccontaci il lavoro. Al resto pensiamo noi.</h1>
          <p className="fade-up mx-auto mt-6 max-w-xl text-lg text-stone/70 md:mx-0 [animation-delay:160ms]">Tre domande veloci: ti richiamiamo entro un giorno lavorativo per fissare il sopralluogo.</p>
        </div>
      </section>
      <section className="bg-stone pb-16 md:pb-32">
        <div className="shell -mt-36 grid grid-cols-1 gap-8 md:-mt-44 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
          <div className="fade-up [animation-delay:200ms]">
            <QuoteForm />
          </div>
          <aside className="space-y-4 lg:pt-0">
            <div className="rounded-[28px] bg-graphite p-7 text-stone md:p-8">
              <p className="eyebrow text-center text-stone/50 md:text-left">Preferisci parlare con noi?</p>
              <a href={company.phoneHref} className="mt-5 flex items-center gap-4 rounded-2xl bg-white/5 p-4 transition-colors hover:bg-white/10">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-cotto"><Phone className="h-5 w-5" /></span>
                <span><span className="block text-xs text-stone/50">Chiama</span><span className="block text-lg font-semibold">{company.phone}</span></span>
              </a>
              <a href={company.whatsappHref} target="_blank" rel="noopener" className="mt-3 flex items-center gap-4 rounded-2xl bg-white/5 p-4 transition-colors hover:bg-white/10">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#1FA855]"><WhatsAppIcon className="h-5 w-5" /></span>
                <span><span className="block text-xs text-stone/50">WhatsApp</span><span className="block text-lg font-semibold">{company.whatsapp}</span></span>
              </a>
              <a href={`mailto:${company.email}`} className="mt-3 flex items-center gap-4 rounded-2xl bg-white/5 p-4 transition-colors hover:bg-white/10">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10"><Mail className="h-5 w-5" /></span>
                <span className="min-w-0"><span className="block text-xs text-stone/50">Email</span><span className="block truncate font-semibold">{company.email}</span></span>
              </a>
            </div>
            <div className="rounded-[28px] bg-white p-7 md:p-8">
              <p className="flex flex-col items-center gap-2 text-center md:flex-row md:items-start md:gap-3 md:text-left"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cotto" /><span><span className="font-semibold">Sede e ufficio tecnico</span><br /><span className="text-ink-soft">{company.address}, {company.zip} {company.city} ({company.province})</span></span></p>
              <div className="mt-5 flex flex-col items-center gap-2 border-t border-stone-line pt-5 md:flex-row md:items-start md:gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-cotto" />
                <dl className="w-full space-y-1.5 text-sm">
                  {company.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4"><dt className="text-ink-soft">{h.days}</dt><dd className="text-right font-medium">{h.value}</dd></div>
                  ))}
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
