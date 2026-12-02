import { useEffect, useRef, useState, type ReactNode, type ElementType } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Bath, Building2, Construction, Home, Layers, Triangle } from 'lucide-react'
import { images, type ImageKey } from '../data/images'
import type { ServiceIcon } from '../data/services'
import { company } from '../data/company'
import { withBase } from '../lib/site'

/* ── Immagine responsive (webp 800/1600) con dimensioni intrinseche per evitare salti di layout ── */
export function Img({
  k,
  className = '',
  sizes = '(min-width: 1024px) 50vw, 100vw',
  eager,
  alt,
}: {
  k: ImageKey
  className?: string
  sizes?: string
  eager?: boolean
  alt?: string
}) {
  const im = images[k]
  return (
    <img
      src={withBase(`/images/${k}.webp`)}
      srcSet={`${withBase(`/images/${k}-sm.webp`)} 800w, ${withBase(`/images/${k}.webp`)} 1600w`}
      sizes={sizes}
      width={im.w}
      height={im.h}
      alt={alt ?? im.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      {...(eager ? { fetchpriority: 'high' } : {})}
      className={`h-full w-full object-cover ${className}`}
    />
  )
}

/* ── Comparsa al scroll: solo CSS + IntersectionObserver. Senza JS il contenuto resta visibile. ── */
export function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  delay = 0,
}: {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('is-in')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  )
}

/* ── Numero che conta fino al valore quando entra in vista ── */
export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(to)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setN(0)
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const dur = 1400
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur)
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [to])
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  )
}

/* ── Intestazione di sezione ── */
export function SectionHead({
  eyebrow,
  title,
  text,
  align = 'left',
  dark,
  action,
}: {
  eyebrow: string
  title: ReactNode
  text?: ReactNode
  align?: 'left' | 'center'
  dark?: boolean
  action?: ReactNode
}) {
  return (
    <div className={`flex flex-col gap-6 ${align === 'center' ? 'items-center text-center' : 'items-center text-center md:flex-row md:items-end md:justify-between md:text-left'}`}>
      <Reveal className={align === 'center' ? 'max-w-4xl' : 'max-w-3xl'}>
        <p className={`eyebrow ${dark ? 'text-cotto-soft' : 'text-cotto'}`}>{eyebrow}</p>
        <h2 className={`h2 mt-4 ${dark ? 'text-stone' : 'text-ink'}`}>{title}</h2>
        {text && <p className={`mt-5 text-lg leading-relaxed ${dark ? 'text-stone/70' : 'text-ink-soft'}`}>{text}</p>}
      </Reveal>
      {action && <Reveal delay={100}>{action}</Reveal>}
    </div>
  )
}

/* ── Marchio: un timpano (il tetto) sopra la linea di base ── */
export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#C2532A" />
      <path d="M8 21 20 10l12 11" fill="none" stroke="#F3F0EA" strokeWidth="3.4" strokeLinecap="square" />
      <path d="M12 30V22M20 30V18M28 30V22" stroke="#F3F0EA" strokeWidth="3.4" />
    </svg>
  )
}

export function Logo({ light }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark />
      <span className="leading-none">
        <span className={`block font-display text-[19px] font-extrabold uppercase tracking-[0.04em] [font-stretch:85%] ${light ? 'text-stone' : 'text-ink'}`}>
          {company.shortName}
        </span>
        <span className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.32em] ${light ? 'text-stone/60' : 'text-ink-mute'}`}>
          Costruzioni
        </span>
      </span>
    </span>
  )
}

const ICONS: Record<ServiceIcon, ElementType> = {
  home: Home,
  bath: Bath,
  layers: Layers,
  roof: Triangle,
  crane: Construction,
  building: Building2,
}
export function ServiceGlyph({ icon, className = 'h-5 w-5' }: { icon: ServiceIcon; className?: string }) {
  const I = ICONS[icon]
  return <I className={className} strokeWidth={1.6} aria-hidden="true" />
}

/* ── Link freccia ── */
export function ArrowLink({ to, children, light }: { to: string; children: ReactNode; light?: boolean }) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-2 text-sm font-semibold ${light ? 'text-stone' : 'text-ink'}`}
    >
      <span className="border-b border-current pb-0.5">{children}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  )
}

/* ── Stelline ── */
export function Stars({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-cotto" aria-label="5 stelle su 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={className} fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  )
}
