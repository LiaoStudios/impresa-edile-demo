import { Award, HardHat, Leaf, Users } from 'lucide-react'
import { company } from '../data/company'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { CountUp, Img, Reveal, SectionHead } from '../components/ui'
import { CtaBand } from '../components/CtaBand'
import { breadcrumbSchema, businessSchema, graph } from '../lib/schema'

const values = [
  { I: HardHat, t: 'Mestiere', d: 'Muratori, piastrellisti e carpentieri formati in casa, che lavorano insieme da anni.' },
  { I: Users, t: 'Rapporto diretto', d: 'Parli con chi decide: titolare e capocantiere sono sempre raggiungibili.' },
  { I: Award, t: 'Regolarità', d: 'DURC, Cassa Edile, assicurazione RC e sicurezza in cantiere sempre in ordine.' },
  { I: Leaf, t: 'Cantiere pulito', d: 'Smaltimento certificato delle macerie e cantiere in ordine ogni sera.' },
]

export function About() {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Chi siamo', path: '/chi-siamo' }]
  const years = new Date().getFullYear() - company.founded
  return (
    <>
      <Seo
        title="Chi siamo: impresa edile di famiglia a Bologna"
        description={`${company.name}: impresa edile di famiglia a Bologna dal ${company.founded}. Squadre interne, un unico referente e lavori garantiti per iscritto.`}
        path="/chi-siamo"
        jsonLd={graph(businessSchema(), breadcrumbSchema(crumbs))}
      />
      <PageHero image="tecnici" eyebrow="Chi siamo" title={<>Un&rsquo;impresa di famiglia, <br className="hidden md:block" />da {years} anni a Bologna.</>} crumbs={crumbs} />

      <section className="bg-stone py-16 md:py-32">
        <div className="shell grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal className="text-center md:text-left">
            <p className="eyebrow text-cotto">La nostra storia</p>
            <h2 className="h2 mt-5">Dal primo cantiere a oggi, lo stesso modo di lavorare.</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
              <p>
                Tutto è iniziato nel {company.founded} con una piccola squadra di muratori e tanta voglia di fare le cose per bene. Negli anni l&rsquo;impresa è cresciuta, ma il metodo è rimasto quello: sopralluogo di persona, preventivo chiaro, cantiere seguito da vicino.
              </p>
              <p>
                Oggi seguiamo ristrutturazioni, nuove costruzioni e lavori condominiali a Bologna e provincia, con squadre interne e un ufficio tecnico che si occupa di progetti e pratiche.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100} className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] overflow-hidden rounded-[24px]"><Img k="progetto-2" sizes="25vw" /></div>
            <div className="mt-12 aspect-[3/4] overflow-hidden rounded-[24px]"><Img k="falegname" sizes="25vw" /></div>
          </Reveal>
        </div>
      </section>

      <section className="bg-graphite py-14 md:py-24">
        <div className="shell grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {company.stats.map((s) => (
            <div key={s.label} className="border-white/10 text-center even:border-l lg:border-l lg:pl-7 lg:text-left">
              <p className="font-display text-5xl font-bold text-stone [font-stretch:78%] md:text-7xl"><CountUp to={s.value} suffix={s.suffix} /></p>
              <p className="mt-2 text-sm text-stone/55 md:text-base">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 md:py-32">
        <div className="shell">
          <SectionHead eyebrow="I nostri valori" title="Quello su cui non scendiamo a compromessi." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
            {values.map(({ I, t, d }, i) => (
              <Reveal key={t} delay={i * 80} className="rounded-[24px] bg-stone p-7 text-center md:p-8 md:text-left">
                <I className="mx-auto h-8 w-8 text-cotto md:mx-0" strokeWidth={1.5} />
                <h3 className="mt-6 text-xl font-semibold md:mt-8">{t}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
