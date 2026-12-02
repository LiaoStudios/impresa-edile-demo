import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { services } from '../data/services'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { Img, Reveal, ServiceGlyph } from '../components/ui'
import { CtaBand } from '../components/CtaBand'
import { breadcrumbSchema, businessSchema, graph } from '../lib/schema'

export function Services() {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Servizi', path: '/servizi' }]
  return (
    <>
      <Seo
        title="Servizi edili a Bologna: ristrutturazioni, bagni, tetti, cappotto"
        description="Tutti i servizi della nostra impresa edile a Bologna: ristrutturazioni chiavi in mano, rifacimento bagni, cappotto termico, tetti, nuove costruzioni e lavori condominiali."
        path="/servizi"
        jsonLd={graph(businessSchema(), breadcrumbSchema(crumbs))}
      />
      <PageHero image="progetto" eyebrow="Servizi" title="Tutto il cantiere, un solo interlocutore." text="Sei aree di lavoro, squadre interne e un tecnico che coordina ogni fase." crumbs={crumbs} />
      <section className="bg-stone py-12 md:py-28">
        <div className="shell space-y-5">
          {services.map((s, i) => (
            <Reveal key={s.slug}>
              <Link to={`/servizi/${s.slug}`} className="group grid overflow-hidden rounded-[28px] bg-white shadow-card transition-shadow hover:shadow-lift md:grid-cols-2">
                <div className={`relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[380px] ${i % 2 ? 'md:order-2' : ''}`}>
                  <Img k={s.image} sizes="(min-width:768px) 50vw, 100vw" className="transition-transform duration-[1.2s] group-hover:scale-105" />
                </div>
                <div className="flex flex-col items-center justify-center p-7 text-center md:items-start md:p-12 md:text-left">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-stone text-cotto">
                    <ServiceGlyph icon={s.icon} className="h-6 w-6" />
                  </span>
                  <h2 className="mt-6 font-display text-4xl font-bold uppercase leading-none [font-stretch:80%] md:text-5xl">{s.name}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink-soft">{s.short}</p>
                  <ul className="mt-6 grid w-fit gap-2 text-left text-[15px] md:w-auto md:grid-cols-2">
                    {s.includes.slice(0, 4).map((it) => (
                      <li key={it} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-cotto" strokeWidth={3} />{it}</li>
                    ))}
                  </ul>
                  <span className="mt-7 inline-flex items-center gap-2 font-semibold">
                    Scopri di più <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Non sai da dove partire?" text="Raccontaci cosa vorresti cambiare: in un sopralluogo gratuito ti diciamo cosa serve davvero, quanto costa e quanto tempo ci vuole." />
    </>
  )
}
