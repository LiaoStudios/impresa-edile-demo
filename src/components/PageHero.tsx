import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import type { ImageKey } from '../data/images'
import { Img } from './ui'

/** Testata delle pagine interne: foto scura, breadcrumb visibile, H1. */
export function PageHero({
  image,
  eyebrow,
  title,
  text,
  crumbs,
  children,
}: {
  image: ImageKey
  eyebrow: string
  title: ReactNode
  text?: ReactNode
  crumbs: { name: string; path: string }[]
  children?: ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden bg-graphite pb-14 pt-28 md:pb-24 md:pt-44">
      <div className="hero-zoom absolute inset-0 -z-20">
        <Img k={image} eager sizes="100vw" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-graphite via-graphite/75 to-graphite/40" />
      <div className="shell text-center md:text-left">
        <nav aria-label="Percorso" className="mb-6 md:mb-8">
          <ol className="flex flex-wrap items-center justify-center gap-1.5 text-xs md:justify-start font-medium text-stone/60">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3" />}
                {i < crumbs.length - 1 ? (
                  <Link to={c.path} className="hover:text-stone">{c.name}</Link>
                ) : (
                  <span className="text-stone/90" aria-current="page">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow fade-up text-cotto-soft">{eyebrow}</p>
        <h1 className="h1 fade-up mx-auto mt-5 max-w-5xl md:mx-0 text-stone [animation-delay:80ms]">{title}</h1>
        {text && <p className="fade-up mx-auto mt-6 max-w-2xl text-lg md:mx-0 leading-relaxed text-stone/75 [animation-delay:160ms] md:text-xl">{text}</p>}
        {children && <div className="fade-up [animation-delay:240ms]">{children}</div>}
      </div>
    </section>
  )
}
