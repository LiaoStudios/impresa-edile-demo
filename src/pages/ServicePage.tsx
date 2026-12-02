import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Phone } from 'lucide-react'
import { company } from '../data/company'
import { serviceBySlug, services } from '../data/services'
import { steps } from '../data/content'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { Img, Reveal, SectionHead, ServiceGlyph } from '../components/ui'
import { Faq } from '../components/Faq'
import { QuoteForm } from '../components/QuoteForm'
import { breadcrumbSchema, businessSchema, faqSchema, graph, serviceSchema } from '../lib/schema'
import { NotFound } from './NotFound'

export function ServicePage() {
  const { slug = '' } = useParams()
  const s = serviceBySlug(slug)
  if (!s) return <NotFound />
  const path = `/servizi/${s.slug}`
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Servizi', path: '/servizi' },
    { name: s.name, path },
  ]
  const others = services.filter((x) => x.slug !== s.slug)

  return (
    <>
      <Seo
        title={s.seoTitle}
        description={s.seoDescription}
        path={path}
        image={`/images/${s.image}.webp`}
        jsonLd={graph(serviceSchema(s.slug, s.name, s.seoDescription), businessSchema(), breadcrumbSchema(crumbs), faqSchema(s.faqs))}
      />
      <PageHero image={s.image} eyebrow={company.tagline} title={s.h1} text={s.short} crumbs={crumbs}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:mt-9 md:justify-start">
          <a href="#preventivo" className="btn-cotto justify-center !px-7 !py-4 text-base">
            Preventivo gratuito <ArrowRight className="h-5 w-5" />
          </a>
          <a href={company.phoneHref} className="btn-ghost-light justify-center !py-4">
            <Phone className="h-4 w-4" /> {company.phone}
          </a>
        </div>
      </PageHero>

      {/* Intro + cosa comprende */}
      <section className="bg-stone py-16 md:py-32">
        <div className="shell grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal className="text-center md:text-left">
            <p className="eyebrow text-cotto">Il servizio</p>
            <p className="mt-5 font-display text-3xl font-semibold leading-[1.15] tracking-tight [font-stretch:90%] md:text-[40px]">{s.intro}</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-center text-lg font-semibold md:text-left">Cosa comprende</h2>
            <ul className="mt-6 divide-y divide-stone-line border-y border-stone-line">
              {s.includes.map((it) => (
                <li key={it} className="flex items-center gap-4 py-4 text-[17px]">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cotto text-white">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  {it}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Punti di forza + gallery */}
      <section className="bg-white py-16 md:py-32">
        <div className="shell">
          <div className="grid gap-5 md:grid-cols-3">
            {s.highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 90} className="rounded-[24px] border border-stone-line p-7 text-center md:p-8 md:text-left">
                <span className="font-display text-5xl font-bold text-cotto [font-stretch:78%]">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold md:mt-6">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{h.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {s.gallery.map((g, i) => (
              <Reveal key={g} delay={i * 90} className={`overflow-hidden rounded-[24px] ${i === 0 ? 'md:col-span-2' : ''}`}>
                <div className="aspect-[4/3] md:aspect-auto md:h-[360px]">
                  <Img k={g} sizes={i === 0 ? '(min-width:768px) 66vw, 100vw' : '(min-width:768px) 33vw, 100vw'} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Metodo */}
      <section className="bg-graphite py-16 text-stone md:py-28">
        <div className="shell">
          <SectionHead dark eyebrow="Come lavoriamo" title="Dal sopralluogo alla consegna." />
          <ol className="mt-10 grid gap-8 md:mt-14 md:grid-cols-4">
            {steps.map((st, i) => (
              <Reveal as="li" key={st.n} delay={i * 80} className="border-t border-white/15 pt-6 text-center md:text-left">
                <span className="text-sm font-semibold text-cotto-soft">{st.n}</span>
                <h3 className="mt-3 text-lg font-semibold">{st.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-stone/60">{st.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Preventivo + FAQ */}
      <section id="preventivo" className="scroll-mt-20 bg-stone py-16 md:py-32">
        <div className="shell grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <SectionHead eyebrow="Domande frequenti" title={`${s.name}: cosa sapere`} />
            <Reveal className="mt-10">
              <Faq items={s.faqs} />
            </Reveal>
          </div>
          <Reveal delay={100} className="lg:sticky lg:top-28 lg:self-start">
            <QuoteForm preset={s.name} compact />
          </Reveal>
        </div>
      </section>

      {/* Altri servizi (link interni) */}
      <section className="bg-white py-14 md:py-24">
        <div className="shell">
          <h2 className="text-center font-display text-3xl font-bold uppercase [font-stretch:80%] md:text-left md:text-4xl">Altri servizi</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <Link key={o.slug} to={`/servizi/${o.slug}`} className="group flex items-center justify-center gap-3 rounded-2xl md:justify-between border border-stone-line p-5 transition-colors hover:border-cotto hover:bg-stone">
                <span className="flex items-center gap-3 font-semibold">
                  <ServiceGlyph icon={o.icon} className="h-5 w-5 text-cotto" /> {o.name}
                </span>
                <ArrowUpRight className="hidden h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:block" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
