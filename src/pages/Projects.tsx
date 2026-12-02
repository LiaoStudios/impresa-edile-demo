import { useState } from 'react'
import { Calendar, Clock, MapPin, Ruler } from 'lucide-react'
import { projects, type Project } from '../data/content'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { Img, Reveal } from '../components/ui'
import { CtaBand } from '../components/CtaBand'
import { breadcrumbSchema, graph } from '../lib/schema'

const CATS = ['Tutti', ...Array.from(new Set(projects.map((p) => p.category)))] as const

export function Projects() {
  const [cat, setCat] = useState<string>('Tutti')
  const list = cat === 'Tutti' ? projects : projects.filter((p) => p.category === cat)
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Lavori', path: '/lavori' }]
  return (
    <>
      <Seo
        title="Lavori realizzati a Bologna e provincia"
        description="Ristrutturazioni, bagni, tetti, facciate e nuove costruzioni realizzati dalla nostra impresa edile a Bologna e provincia: tempi, metrature e dettagli dei cantieri."
        path="/lavori"
        jsonLd={graph(breadcrumbSchema(crumbs))}
      />
      <PageHero image="villa-italiana" eyebrow="Lavori realizzati" title="Ogni cantiere è il nostro biglietto da visita." text="Una selezione dei lavori consegnati negli ultimi anni, con tempi e metrature reali." crumbs={crumbs} />
      <section className="bg-stone py-12 md:py-24">
        <div className="shell">
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 [&>:first-child]:ml-auto [&>:last-child]:mr-auto sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 sm:[&>*]:m-0 md:justify-start" role="tablist" aria-label="Filtra per categoria">
            {CATS.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${cat === c ? 'bg-graphite text-stone' : 'bg-white text-ink hover:bg-stone-deep'}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-x-5 gap-y-10 md:mt-10 md:grid-cols-2 md:gap-y-12">
            {list.map((p) => (
              <ProjectCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Il prossimo può essere il tuo." />
    </>
  )
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <Reveal as="article" className="text-center md:text-left">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-graphite">
        <Img k={p.image} sizes="(min-width:768px) 50vw, 100vw" />
        <span className="absolute left-5 top-5 rounded-full bg-stone/90 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">{p.category}</span>
      </div>
      <h2 className="mt-6 text-2xl font-semibold">{p.title}</h2>
      <p className="mt-2 leading-relaxed text-ink-soft">{p.text}</p>
      <dl className="mt-5 grid grid-cols-2 gap-3 text-center text-sm sm:grid-cols-4 md:text-left">
        {[
          { I: MapPin, k: 'Dove', v: p.place.split(',')[0] },
          { I: Calendar, k: 'Anno', v: p.year },
          { I: Clock, k: 'Durata', v: p.duration },
          { I: Ruler, k: 'Superficie', v: p.size },
        ].map(({ I, k, v }) => (
          <div key={k} className="rounded-2xl bg-white p-3">
            <dt className="flex items-center justify-center gap-1.5 text-xs text-ink-mute md:justify-start"><I className="h-3.5 w-3.5" />{k}</dt>
            <dd className="mt-1 font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  )
}
