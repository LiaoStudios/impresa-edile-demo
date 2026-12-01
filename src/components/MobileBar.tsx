import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FileText, Phone } from 'lucide-react'
import { company } from '../data/company'
import { WhatsAppIcon } from './WhatsAppIcon'

/** Barra contatti fissa in basso su mobile: compare dopo il primo scroll, nascosta nella pagina preventivo. */
export function MobileBar() {
  const { pathname } = useLocation()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 420)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  if (pathname.startsWith('/preventivo')) return null
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-graphite/95 px-3 pb-[max(.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl transition-transform duration-500 lg:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="mx-auto grid max-w-md grid-cols-[1fr_1fr_1.4fr] gap-2">
        <a href={company.phoneHref} className="flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-semibold text-stone">
          <Phone className="h-5 w-5" /> Chiama
        </a>
        <a href={company.whatsappHref} target="_blank" rel="noopener" className="flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-semibold text-stone">
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp
        </a>
        <Link to="/preventivo" className="flex items-center justify-center gap-2 rounded-xl bg-cotto text-sm font-semibold text-white">
          <FileText className="h-4 w-4" /> Preventivo
        </Link>
      </div>
    </div>
  )
}
