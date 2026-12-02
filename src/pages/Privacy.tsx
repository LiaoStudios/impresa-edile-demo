import { company } from '../data/company'
import { Seo } from '../components/Seo'

export function Privacy() {
  return (
    <>
      <Seo title="Privacy e cookie" description={`Informativa privacy e cookie di ${company.legalName}.`} path="/privacy" noindex />
      <section className="bg-graphite pb-12 pt-28 md:pb-14 md:pt-40">
        <div className="shell text-center md:text-left"><h1 className="h1 text-stone">Privacy e cookie</h1></div>
      </section>
      <section className="bg-stone py-16 md:py-24">
        <div className="shell max-w-3xl space-y-6 text-[17px] leading-relaxed text-ink-soft">
          <p className="rounded-2xl border border-cotto/30 bg-cotto/5 p-4 text-sm text-ink">Testo provvisorio della demo: da sostituire con l&rsquo;informativa definitiva prima della pubblicazione.</p>
          <h2 className="text-xl font-semibold text-ink">Titolare del trattamento</h2>
          <p>{company.legalName}, {company.address}, {company.zip} {company.city} — P.IVA {company.vat} — {company.email}.</p>
          <h2 className="text-xl font-semibold text-ink">Dati raccolti con il modulo preventivo</h2>
          <p>Nome, telefono, email (facoltativa) e le informazioni sul lavoro che scegli di indicarci. Li usiamo solo per ricontattarti e preparare il preventivo richiesto (base giuridica: misure precontrattuali, art. 6.1.b GDPR) e li conserviamo per il tempo necessario a gestire la richiesta.</p>
          <h2 className="text-xl font-semibold text-ink">Cookie</h2>
          <p>Questo sito non usa cookie di profilazione né strumenti di analisi di terze parti. I caratteri sono ospitati sul nostro server.</p>
          <h2 className="text-xl font-semibold text-ink">I tuoi diritti</h2>
          <p>Puoi chiedere in ogni momento accesso, rettifica o cancellazione dei tuoi dati scrivendo a {company.email}, e proporre reclamo al Garante per la protezione dei dati personali.</p>
        </div>
      </section>
    </>
  )
}
