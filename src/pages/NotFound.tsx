import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'

export function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-graphite px-4 pt-24 text-center text-stone">
      <Seo title="Pagina non trovata" description="La pagina cercata non esiste." path="/404" noindex />
      <div>
        <p className="font-display text-[120px] font-bold leading-none text-cotto [font-stretch:75%]">404</p>
        <h1 className="mt-4 text-2xl font-semibold">Questa pagina è ancora in cantiere.</h1>
        <Link to="/" className="btn-cotto mt-8">Torna alla home</Link>
      </div>
    </section>
  )
}
