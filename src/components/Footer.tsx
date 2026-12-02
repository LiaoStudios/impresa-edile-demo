import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { company } from '../data/company'
import { services } from '../data/services'
import { Logo } from './ui'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-graphite-deep pb-28 pt-16 text-center text-stone/70 md:pt-20 md:text-left lg:pb-10">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex justify-center md:justify-start"><Logo light /></div>
            <p className="mx-auto mt-6 max-w-xs text-sm leading-relaxed md:mx-0">
              Impresa edile a {company.city} dal {company.founded}. Ristrutturazioni, nuove costruzioni e manutenzioni con squadre interne e un unico referente.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2 text-[11px] md:justify-start font-semibold uppercase tracking-[0.14em] text-stone/50">
              {['DURC regolare', 'Iscritta Cassa Edile', 'Assicurazione RC'].map((b) => (
                <span key={b} className="rounded-full border border-white/10 px-3 py-1.5">{b}</span>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow text-stone/40">Servizi</p>
            <ul className="mt-4 space-y-3 text-sm md:mt-5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/servizi/${s.slug}`} className="transition-colors hover:text-stone">{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-stone/40">Impresa</p>
            <ul className="mt-4 space-y-3 text-sm md:mt-5">
              <li><Link to="/lavori" className="hover:text-stone">Lavori realizzati</Link></li>
              <li><Link to="/chi-siamo" className="hover:text-stone">Chi siamo</Link></li>
              <li><Link to="/preventivo" className="hover:text-stone">Preventivo gratuito</Link></li>
              <li><Link to="/privacy" className="hover:text-stone">Privacy e cookie</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-stone/40">Contatti</p>
            <ul className="mt-4 space-y-5 text-sm md:mt-5 md:space-y-4">
              <li>
                <a href={company.phoneHref} className="flex flex-col items-center gap-1.5 hover:text-stone md:flex-row md:items-start md:gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cotto-soft" />
                  <span className="text-base font-semibold text-stone">{company.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="flex flex-col items-center gap-1.5 hover:text-stone md:flex-row md:items-start md:gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cotto-soft" /> {company.email}
                </a>
              </li>
              <li>
                <a href={company.mapsUrl} target="_blank" rel="noopener" className="flex flex-col items-center gap-1.5 hover:text-stone md:flex-row md:items-start md:gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cotto-soft" />
                  <span>{company.address}<br />{company.zip} {company.city} ({company.province})</span>
                </a>
              </li>
              <li className="flex flex-col items-center gap-1.5 md:flex-row md:items-start md:gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cotto-soft" />
                <span>{company.hours.map((h) => <span key={h.days} className="block">{h.days}: {h.value}</span>)}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 md:mt-14">
          <p className="text-xs leading-relaxed text-stone/40">
            Operiamo a {company.areas.join(', ')} e in tutta la provincia di {company.city}.
          </p>
          <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-stone/40 sm:flex-row sm:gap-3">
            <p>© {year} {company.legalName} · P.IVA {company.vat}</p>
            <p>Sito dimostrativo · foto di esempio</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
