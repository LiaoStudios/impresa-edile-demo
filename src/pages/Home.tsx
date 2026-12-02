import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BadgeCheck, CalendarCheck, FileSignature, MapPin, Phone, Quote, ShieldCheck } from 'lucide-react'
import { company } from '../data/company'
import { services } from '../data/services'
import { faqs, projects, reasons, steps, testimonials } from '../data/content'
import { Seo } from '../components/Seo'
import { ArrowLink, CountUp, Img, Reveal, SectionHead, ServiceGlyph, Stars } from '../components/ui'
import { Faq } from '../components/Faq'
import { CtaBand } from '../components/CtaBand'
import { businessSchema, faqSchema, graph } from '../lib/schema'

export function Home() {
  return (
    <>
      <Seo
        title={`Impresa edile a Bologna | Ristrutturazioni e costruzioni — ${company.name}`}
        description={`Impresa edile a Bologna dal ${company.founded}: ristrutturazioni chiavi in mano, bagni, cappotto termico, tetti e nuove costruzioni. Sopralluogo gratuito e preventivo in 48 ore.`}
        path="/"
        jsonLd={graph(businessSchema(), faqSchema(faqs))}
      />
      <Hero />
      <Stats />
      <Services />
      <WhyUs />
      <Process />
      <Projects />
      <Reviews />
      <Incentives />
      <Areas />
      <section className="bg-white py-16 md:py-32">
        <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="Domande frequenti" title={<>Le risposte che cerchi <span className="text-cotto">prima</span> di chiamare.</>} />
            <Reveal className="mt-8 rounded-3xl bg-graphite p-7 text-center text-stone md:mt-10 md:text-left">
              <p className="font-semibold">Hai un dubbio che non trovi qui?</p>
              <p className="mt-2 text-sm text-stone/65">Ti risponde direttamente un nostro tecnico, non un call center.</p>
              <a href={company.phoneHref} className="btn-cotto mt-6">
                <Phone className="h-4 w-4" /> {company.phone}
              </a>
            </Reveal>
          </div>
          <Reveal>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

/* ─────────────────────────────── HERO ─────────────────────────────── */
function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-graphite">
      <div className="hero-zoom absolute inset-0 -z-20">
        <Img k="hero-villa" eager sizes="100vw" className="object-[60%_center]" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(17,18,19,.92)_0%,rgba(17,18,19,.72)_45%,rgba(17,18,19,.25)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-graphite to-transparent" />

      <div className="shell grid flex-1 grid-cols-1 items-center gap-12 pb-12 pt-28 md:pt-36 lg:grid-cols-[1.55fr_1fr] lg:gap-14 lg:pb-20">
        <div>
          <h1>
            <span className="eyebrow fade-up flex items-center gap-3 text-cotto-soft">
              <span className="h-px w-8 bg-cotto-soft" /> Impresa edile a Bologna dal {company.founded}
            </span>
            <span className="h1 h1-hero fade-up mt-6 block text-stone [animation-delay:90ms]">
              Lavori fatti bene.<br />
              <span className="text-stone/55">Nei tempi promessi.</span>
            </span>
          </h1>
          <p className="fade-up mt-6 max-w-xl text-[15px] leading-relaxed text-stone/75 [animation-delay:180ms] md:text-xl lg:mt-7">
            Ristrutturazioni chiavi in mano, bagni, cappotto termico, tetti e nuove costruzioni. Un unico referente, prezzo bloccato e date scritte nel contratto.
          </p>
          <div className="fade-up mt-8 flex flex-col gap-3 [animation-delay:270ms] sm:flex-row lg:mt-10">
            <Link to="/preventivo" className="btn-cotto justify-center !px-7 !py-4 text-base">
              Richiedi un preventivo gratuito <ArrowRight className="h-5 w-5" />
            </Link>
            <a href={company.phoneHref} className="btn-ghost-light justify-center !py-4">
              <Phone className="h-4 w-4" /> Chiama {company.phone}
            </a>
          </div>
          <ul className="fade-up mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm lg:mt-10 lg:gap-x-7 text-stone/70 [animation-delay:360ms]">
            {['Sopralluogo gratuito', 'Preventivo in 48 ore', 'Garanzia scritta'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <BadgeCheck className="h-[18px] w-[18px] text-cotto-soft" /> {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Scelta rapida del lavoro: porta al form già compilato */}
        <div className="fade-up hidden [animation-delay:300ms] lg:block">
          <div className="rounded-[28px] border border-white/10 bg-graphite/55 p-7 shadow-lift backdrop-blur-xl">
            <p className="eyebrow text-stone/50">Preventivo in 60 secondi</p>
            <p className="mt-3 font-display text-3xl font-bold uppercase leading-none text-stone [font-stretch:80%]">Che lavoro devi fare?</p>
            <div className="mt-6 grid gap-2">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to={`/preventivo?tipo=${s.slug}`}
                  className="group flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[.04] px-4 py-3 text-stone transition-all hover:border-cotto/60 hover:bg-cotto/15"
                >
                  <ServiceGlyph icon={s.icon} className="h-[18px] w-[18px] text-cotto-soft" />
                  <span className="flex-1 text-[15px] font-medium">{s.name}</span>
                  <ArrowRight className="h-4 w-4 -translate-x-1 opacity-40 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              ))}
            </div>
            <p className="mt-5 flex items-center gap-2 text-xs text-stone/50">
              <ShieldCheck className="h-4 w-4" /> Nessun impegno · ti richiamiamo entro 1 giorno lavorativo
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────── NUMERI ─────────────────────────────── */
function Stats() {
  return (
    <section className="border-t border-white/5 bg-graphite pb-14 md:pb-20" aria-label="L'impresa in numeri">
      <div className="shell grid grid-cols-2 gap-y-10 lg:grid-cols-4">
        {company.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80} className="border-white/10 text-center even:border-l lg:border-l lg:pl-7 lg:text-left">
            <p className="font-display text-5xl font-bold text-stone [font-stretch:78%] md:text-7xl">
              <CountUp to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm text-stone/55 md:text-base">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────── SERVIZI ─────────────────────────────── */
function Services() {
  return (
    <section className="bg-stone py-16 md:py-32" id="servizi">
      <div className="shell">
        <SectionHead
          eyebrow="Cosa facciamo"
          title={<>Un&rsquo;unica impresa, <br className="hidden md:block" />dal progetto alle chiavi.</>}
          text="Squadre interne per ogni fase del cantiere: meno passaggi di mano, più controllo sulla qualità e sui tempi."
          action={<ArrowLink to="/servizi">Tutti i servizi</ArrowLink>}
        />
      </div>
      {/* Mobile: carosello con scroll-snap · Desktop: griglia */}
      <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-3 md:gap-4 overflow-x-auto px-4 pb-4 sm:px-6 md:grid md:grid-cols-2 md:overflow-visible md:px-10 lg:mx-auto lg:max-w-[1320px] lg:grid-cols-3 lg:gap-5">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 3) * 90} className="w-[82%] shrink-0 snap-center sm:w-[60%] md:w-auto">
            <Link to={`/servizi/${s.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[24px] bg-graphite md:aspect-[5/6]">
              <Img k={s.image} sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 82vw" className="transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite-deep via-graphite-deep/40 to-transparent" />
              <div className="absolute inset-x-0 top-0 flex items-start justify-between p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-stone backdrop-blur-md">
                  <ServiceGlyph icon={s.icon} />
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-stone text-ink transition-all duration-500 group-hover:rotate-45 group-hover:bg-cotto group-hover:text-white">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-center md:text-left">
                <h3 className="font-display text-[28px] font-bold uppercase leading-[.95] text-stone [font-stretch:80%]">{s.name}</h3>
                <p className="mt-3 text-[15px] leading-snug text-stone/70">{s.short}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────── PERCHÉ NOI ─────────────────────────────── */
function WhyUs() {
  return (
    <section className="overflow-hidden bg-white py-16 md:py-32">
      <div className="shell grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[5/6]">
            <Img k="cantiere-squadra" sizes="(min-width:1024px) 45vw, 100vw" />
          </div>
          <div className="absolute -bottom-8 -right-2 w-[46%] overflow-hidden rounded-[22px] border-[6px] border-white shadow-lift sm:-right-8">
            <div className="aspect-square">
              <Img k="intonaco" sizes="25vw" />
            </div>
          </div>
          <div className="absolute -left-2 top-8 rounded-2xl bg-cotto px-5 py-4 text-white shadow-lift sm:-left-6">
            <p className="font-display text-5xl font-bold leading-none [font-stretch:78%]">{new Date().getFullYear() - company.founded}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em]">anni di cantieri</p>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHead
            eyebrow="Perché sceglierci"
            title={<>Le promesse che <span className="text-cotto">mettiamo per iscritto.</span></>}
            text="Chi ristruttura casa teme due cose: i costi che lievitano e i lavori che non finiscono mai. Noi le togliamo dal tavolo prima di iniziare."
          />
          <ul className="mt-10 grid gap-8 md:mt-12 sm:grid-cols-2">
            {reasons.map((r, i) => {
              const Icon = [FileSignature, CalendarCheck, BadgeCheck, ShieldCheck][i]
              return (
                <Reveal as="li" key={r.title} delay={i * 80} className="text-center sm:text-left">
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-stone text-cotto sm:mx-0">
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{r.text}</p>
                </Reveal>
              )
            })}
          </ul>
          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:mt-12 md:justify-start">
            <Link to="/preventivo" className="btn-dark">
              Prenota il sopralluogo <ArrowRight className="h-4 w-4" />
            </Link>
            <ArrowLink to="/chi-siamo">Conosci l&rsquo;impresa</ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────── METODO ─────────────────────────────── */
function Process() {
  return (
    <section className="relative overflow-hidden bg-graphite py-16 text-stone md:py-32">
      <div className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-cotto/10 blur-3xl" />
      <div className="shell relative">
        <SectionHead dark eyebrow="Come lavoriamo" title={<>Quattro passi, <br className="hidden sm:block" />zero sorprese.</>} />
        <ol className="mt-10 grid gap-px md:mt-16 overflow-hidden rounded-[28px] bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 90} className="group relative bg-graphite p-8 text-center transition-colors duration-500 hover:bg-graphite-line md:p-10 md:text-left">
              <span className="font-display text-7xl font-bold leading-none text-white/[.08] transition-colors duration-500 [font-stretch:75%] group-hover:text-cotto/60">{s.n}</span>
              <h3 className="mt-6 text-xl font-semibold md:mt-10">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-stone/60">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ─────────────────────────────── LAVORI ─────────────────────────────── */
function Projects() {
  const featured = projects.slice(0, 4)
  return (
    <section className="bg-stone py-16 md:py-32">
      <div className="shell">
        <SectionHead
          eyebrow="Lavori recenti"
          title="Cantieri consegnati, clienti che tornano."
          action={<ArrowLink to="/lavori">Vedi tutti i lavori</ArrowLink>}
        />
        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:gap-5">
          {featured.map((p, i) => {
            const span = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7'][i]
            return (
              <Reveal key={p.slug} delay={(i % 2) * 100} className={span}>
                <Link to="/lavori" className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] md:aspect-auto md:h-[420px]">
                    <Img k={p.image} sizes="(min-width:768px) 58vw, 100vw" className="transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                    <span className="absolute left-5 top-5 rounded-full bg-stone/90 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">{p.category}</span>
                  </div>
                  <div className="mt-5 flex flex-col items-center gap-0 text-center md:flex-row md:items-start md:justify-between md:gap-6 md:text-left">
                    <div>
                      <h3 className="text-xl font-semibold">{p.title}</h3>
                      <p className="mt-1.5 flex items-center justify-center gap-1.5 text-sm text-ink-mute md:justify-start">
                        <MapPin className="h-3.5 w-3.5" /> {p.place} · {p.duration}
                      </p>
                    </div>
                    <span className="mt-1 hidden h-10 w-10 shrink-0 place-items-center rounded-full border md:grid border-ink/15 transition-all group-hover:border-cotto group-hover:bg-cotto group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────── RECENSIONI ─────────────────────────────── */
function Reviews() {
  return (
    <section className="bg-white py-16 md:py-32">
      <div className="shell">
        <SectionHead align="center" eyebrow="Dicono di noi" title="La fiducia si costruisce un cantiere alla volta." />
        <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90} className="flex flex-col rounded-[24px] bg-stone p-7 text-center md:p-8 md:text-left">
              <div className="flex items-center justify-center md:justify-between">
                <Stars />
                <Quote className="hidden h-8 w-8 text-cotto/25 md:block" />
              </div>
              <p className="mt-6 flex-1 text-[17px] leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-7 flex items-center justify-center gap-3 border-t border-stone-line pt-6 md:mt-8 md:justify-start">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-graphite font-semibold text-stone">{t.name[0]}</span>
                <span className="text-left">
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-sm text-ink-mute">{t.job} · {t.place}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────── DETRAZIONI ─────────────────────────────── */
function Incentives() {
  return (
    <section className="bg-white pb-16 md:pb-32">
      <div className="shell">
        <Reveal className="grid overflow-hidden rounded-[28px] bg-cotto text-white lg:grid-cols-2">
          <div className="p-7 text-center md:p-14 md:text-left">
            <p className="eyebrow text-white/70">Bonus e detrazioni fiscali</p>
            <h2 className="h2 mt-5">Le pratiche le seguiamo noi.</h2>
            <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-white/85 md:mx-0">
              Molti lavori di ristrutturazione ed efficientamento danno diritto a detrazioni fiscali. Il nostro tecnico verifica cosa spetta al tuo caso e prepara la documentazione necessaria, così non perdi nulla per strada.
            </p>
            <ul className="mx-auto mt-8 grid w-fit gap-3 text-left text-[15px] md:mx-0 md:w-auto md:grid-cols-2">
              {['Verifica dei requisiti', 'Pratiche CILA / SCIA', 'Fatture e documenti in regola', 'Asseverazioni tecniche'].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <BadgeCheck className="h-5 w-5 shrink-0" /> {t}
                </li>
              ))}
            </ul>
            <Link to="/preventivo" className="btn mt-10 bg-white text-ink hover:bg-graphite hover:text-white">
              Verifica il tuo caso <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative min-h-[240px] md:min-h-[280px]">
            <Img k="tecnici" sizes="(min-width:1024px) 50vw, 100vw" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ─────────────────────────────── ZONE ─────────────────────────────── */
function Areas() {
  return (
    <section className="border-t border-stone-line bg-stone py-14 md:py-24">
      <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
        <SectionHead eyebrow="Dove lavoriamo" title="Bologna e provincia." text="Squadre che partono ogni mattina dalla nostra sede: arriviamo puntuali e conosciamo regolamenti e uffici tecnici dei comuni." />
        <Reveal>
          <ul className="flex flex-wrap justify-center gap-2 md:justify-start md:gap-2.5">
            {company.areas.map((a) => (
              <li key={a} className="flex items-center gap-1.5 rounded-full border border-stone-line bg-white px-3.5 py-2 text-sm font-medium md:px-4 md:py-2.5">
                <MapPin className="h-3.5 w-3.5 text-cotto" /> {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
