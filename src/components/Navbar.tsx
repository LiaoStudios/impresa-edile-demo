import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react'
import { company } from '../data/company'
import { services } from '../data/services'
import { useScrollLock } from '../lib/useScrollLock'
import { Logo, ServiceGlyph } from './ui'

const links = [
  { to: '/lavori', label: 'Lavori' },
  { to: '/chi-siamo', label: 'Chi siamo' },
  { to: '/preventivo', label: 'Contatti' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [mega, setMega] = useState(false)
  const { pathname } = useLocation()
  useScrollLock(open)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    setOpen(false)
    setMega(false)
  }, [pathname])

  const solid = scrolled || mega
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        solid ? 'bg-graphite/90 shadow-[0_1px_0_rgba(255,255,255,.06)] backdrop-blur-xl' : 'bg-transparent'
      }`}
      onMouseLeave={() => setMega(false)}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-6 md:h-20">
        <Link to="/" aria-label={`${company.name} — home`} className="shrink-0">
          <Logo light />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principale">
          <div onMouseEnter={() => setMega(true)}>
            <button
              type="button"
              className={`nav-link flex items-center gap-1.5 ${pathname.startsWith('/servizi') ? 'text-stone' : ''}`}
              aria-expanded={mega}
              aria-controls="mega-servizi"
              onClick={() => setMega((m) => !m)}
            >
              Servizi <ChevronDown className={`h-4 w-4 transition-transform ${mega ? 'rotate-180' : ''}`} />
            </button>
          </div>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `nav-link ${isActive ? 'text-stone' : ''}`} onMouseEnter={() => setMega(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <a href={company.phoneHref} className="hidden items-center gap-2 px-3 text-sm font-semibold text-stone/85 transition-colors hover:text-stone xl:flex">
            <Phone className="h-4 w-4 text-cotto-soft" /> {company.phone}
          </a>
          <Link to="/preventivo" className="btn-cotto hidden !py-2.5 sm:inline-flex">
            Preventivo gratuito
          </Link>
          <a href={company.phoneHref} aria-label="Chiama" className="grid h-11 w-11 place-items-center rounded-full border border-stone/20 text-stone sm:hidden">
            <Phone className="h-[18px] w-[18px]" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Apri il menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-stone/20 text-stone lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mega menu servizi (desktop) */}
      <AnimatePresence>
        {mega && (
          <motion.div
            id="mega-servizi"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className="absolute inset-x-0 top-full hidden border-t border-white/5 bg-graphite/95 backdrop-blur-xl lg:block"
          >
            <div className="shell grid grid-cols-3 gap-2 py-8">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to={`/servizi/${s.slug}`}
                  className="group flex gap-4 rounded-2xl p-4 transition-colors hover:bg-white/5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cotto/15 text-cotto-soft">
                    <ServiceGlyph icon={s.icon} />
                  </span>
                  <span>
                    <span className="flex items-center gap-2 font-semibold text-stone">
                      {s.name}
                      <ArrowRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-stone/55">{s.short}</span>
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Menu mobile a tutto schermo */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col bg-graphite-deep lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="shell flex h-[72px] items-center justify-between">
              <Logo light />
              <button type="button" onClick={() => setOpen(false)} aria-label="Chiudi il menu" className="grid h-11 w-11 place-items-center rounded-full border border-stone/20 text-stone">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="shell flex-1 overflow-y-auto pb-6 pt-4 text-center" aria-label="Menu mobile">
              <p className="eyebrow text-stone/40">Servizi</p>
              <ul className="mt-3 divide-y divide-white/5">
                {services.map((s, i) => (
                  <motion.li key={s.slug} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                    <Link to={`/servizi/${s.slug}`} className="flex items-center justify-center gap-3 py-3.5 text-[17px] font-medium text-stone">
                      <ServiceGlyph icon={s.icon} className="h-5 w-5 text-cotto-soft" />
                      {s.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col items-center gap-1 border-t border-white/5 pt-6">
                {[{ to: '/', label: 'Home' }, ...links.slice(0, 2)].map((l) => (
                  <Link key={l.to} to={l.to} className="py-2 font-display text-3xl font-bold uppercase text-stone [font-stretch:80%]">
                    {l.label}
                  </Link>
                ))}
              </div>
            </nav>
            <div className="shell grid grid-cols-2 gap-3 border-t border-white/10 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <a href={company.phoneHref} className="btn-ghost-light justify-center">
                <Phone className="h-4 w-4" /> Chiama
              </a>
              <Link to="/preventivo" className="btn-cotto justify-center">
                Preventivo
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
