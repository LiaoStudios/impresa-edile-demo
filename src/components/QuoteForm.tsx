import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Lock } from 'lucide-react'
import { company } from '../data/company'
import { services } from '../data/services'
import { withBase } from '../lib/site'
import { ServiceGlyph } from './ui'
import { WhatsAppIcon } from './WhatsAppIcon'

const OTHER = 'Altro / non so ancora'
const IMMOBILI = ['Appartamento', 'Casa indipendente', 'Villa', 'Condominio', 'Locale commerciale']
const SUPERFICI = ['Fino a 50 m²', '50 – 100 m²', '100 – 200 m²', 'Oltre 200 m²', 'Non lo so']
const TEMPI = ['Il prima possibile', 'Entro 3 mesi', 'Entro 6 mesi', 'Sto valutando']
const CANALI = ['Telefono', 'WhatsApp', 'Email']

type Data = {
  intervento: string
  immobile: string
  superficie: string
  comune: string
  tempistica: string
  nome: string
  telefono: string
  email: string
  messaggio: string
  contatto_preferito: string
  privacy: boolean
}

const EMPTY: Data = {
  intervento: '',
  immobile: '',
  superficie: '',
  comune: '',
  tempistica: '',
  nome: '',
  telefono: '',
  email: '',
  messaggio: '',
  contatto_preferito: 'Telefono',
  privacy: false,
}

const STEP_TITLES = ['Che lavoro devi fare?', 'Qualche dettaglio', 'Dove ti ricontattiamo?']

function Chip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-all ${
        active ? 'border-cotto bg-cotto text-white shadow-sm' : 'border-stone-line bg-white text-ink hover:border-ink/40'
      }`}
    >
      {children}
    </button>
  )
}

export function QuoteForm({ preset, compact }: { preset?: string; compact?: boolean }) {
  const [d, setD] = useState<Data>({ ...EMPTY, intervento: preset ?? '' })
  const [step, setStep] = useState(preset ? 1 : 0)
  const [dir, setDir] = useState(1)
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [touched, setTouched] = useState(false)

  // ?tipo=<slug> preseleziona il servizio (link dalle card)
  useEffect(() => {
    if (preset) return
    const tipo = new URLSearchParams(window.location.search).get('tipo')
    const s = tipo && services.find((x) => x.slug === tipo)
    if (s) {
      setD((p) => ({ ...p, intervento: s.name }))
      setStep(1)
    }
  }, [preset])

  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD((p) => ({ ...p, [k]: v }))
  const go = (n: number) => {
    setDir(n > step ? 1 : -1)
    setStep(n)
  }

  const phoneOk = d.telefono.replace(/\D/g, '').length >= 8
  const emailOk = !d.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)
  const canSend = d.nome.trim().length > 1 && phoneOk && emailOk && d.privacy

  const summary = useMemo(
    () =>
      [
        `Richiesta preventivo — ${d.intervento || 'lavori edili'}`,
        d.immobile && `Immobile: ${d.immobile}`,
        d.superficie && `Superficie: ${d.superficie}`,
        d.comune && `Comune: ${d.comune}`,
        d.tempistica && `Quando: ${d.tempistica}`,
        d.messaggio && `Note: ${d.messaggio}`,
        `Nome: ${d.nome}`,
      ]
        .filter(Boolean)
        .join('\n'),
    [d],
  )

  async function submit(e: FormEvent) {
    e.preventDefault()
    setTouched(true)
    if (!canSend) return
    setStatus('sending')
    try {
      const body = new URLSearchParams({
        'form-name': 'preventivo',
        ...Object.fromEntries(Object.entries(d).map(([k, v]) => [k, String(v)])),
      })
      const res = await fetch(withBase('/'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('ok')
    } catch {
      setStatus(company.demo ? 'ok' : 'error')
    }
  }

  const waLink = `${company.whatsappHref}?text=${encodeURIComponent(summary)}`

  if (status === 'ok') {
    return (
      <div className="rounded-[28px] bg-white p-7 text-center shadow-card md:p-12 md:text-left">
        <CheckCircle2 className="mx-auto h-12 w-12 text-cotto md:mx-0" strokeWidth={1.5} />
        <h3 className="mt-6 font-display text-3xl font-bold uppercase leading-none [font-stretch:80%]">Richiesta ricevuta, grazie {d.nome.split(' ')[0]}!</h3>
        <p className="mx-auto mt-4 max-w-md text-ink-soft md:mx-0">Ecco cosa succede adesso:</p>
        <ol className="mt-6 space-y-4 text-left">
          {['Entro 1 giorno lavorativo ti contattiamo per capire meglio il lavoro.', 'Fissiamo il sopralluogo gratuito quando ti è comodo.', 'Entro 48 ore dal sopralluogo ricevi il preventivo dettagliato.'].map((t, i) => (
            <li key={t} className="flex gap-4">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-stone-deep text-xs font-bold">{i + 1}</span>
              <span className="pt-0.5">{t}</span>
            </li>
          ))}
        </ol>
        <Link to="/lavori" className="btn-dark mt-8">Intanto guarda i nostri lavori <ArrowRight className="h-4 w-4" /></Link>
      </div>
    )
  }

  return (
    <form
      onSubmit={submit}
      name="preventivo"
      data-netlify="true"
      netlify-honeypot="bot-field"
      className={`relative overflow-hidden rounded-[28px] bg-white shadow-card ${compact ? 'p-6 md:p-8' : 'p-6 md:p-10'}`}
      noValidate
    >
      <input type="hidden" name="form-name" value="preventivo" />
      <p className="hidden">
        <label>Non compilare: <input name="bot-field" /></label>
      </p>

      {/* Avanzamento */}
      <div className="flex flex-col items-center gap-1.5 md:flex-row md:justify-between md:gap-4">
        <p className="eyebrow text-ink-mute">
          Passo {step + 1} di 3
        </p>
        <p className="flex items-center gap-1.5 text-xs text-ink-mute">
          <Lock className="h-3.5 w-3.5" /> Gratuito e senza impegno
        </p>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className={`h-1 rounded-full transition-colors duration-500 ${i <= step ? 'bg-cotto' : 'bg-stone-deep'}`} />
        ))}
      </div>
      <h3 className="mt-6 text-center font-display text-[28px] font-bold uppercase leading-none tracking-tight [font-stretch:80%] md:mt-7 md:text-left md:text-4xl">{STEP_TITLES[step]}</h3>

      <div className="relative mt-7">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -24 }}
            transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {step === 0 && (
              <div className={`grid gap-2.5 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
                {[...services.map((s) => ({ name: s.name, icon: s.icon })), { name: OTHER, icon: null }].map((o) => {
                  const active = d.intervento === o.name
                  return (
                    <button
                      key={o.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        set('intervento', o.name)
                        setTimeout(() => go(1), 180)
                      }}
                      className={`group flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                        active ? 'border-cotto bg-cotto/5 ring-1 ring-cotto' : 'border-stone-line hover:border-ink/30 hover:bg-stone/40'
                      }`}
                    >
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors ${active ? 'bg-cotto text-white' : 'bg-stone text-ink'}`}>
                        {o.icon ? <ServiceGlyph icon={o.icon} /> : <span className="text-lg font-bold">?</span>}
                      </span>
                      <span className="text-[15px] font-semibold leading-tight">{o.name}</span>
                    </button>
                  )
                })}
              </div>
            )}

            {step === 1 && (
              <div className="space-y-7">
                <fieldset>
                  <legend className="field-label">Tipo di immobile</legend>
                  <div className="mt-3 flex flex-wrap justify-center gap-2 md:justify-start">
                    {IMMOBILI.map((v) => <Chip key={v} active={d.immobile === v} onClick={() => set('immobile', v)}>{v}</Chip>)}
                  </div>
                </fieldset>
                <fieldset>
                  <legend className="field-label">Superficie indicativa</legend>
                  <div className="mt-3 flex flex-wrap justify-center gap-2 md:justify-start">
                    {SUPERFICI.map((v) => <Chip key={v} active={d.superficie === v} onClick={() => set('superficie', v)}>{v}</Chip>)}
                  </div>
                </fieldset>
                <fieldset>
                  <legend className="field-label">Quando vorresti iniziare?</legend>
                  <div className="mt-3 flex flex-wrap justify-center gap-2 md:justify-start">
                    {TEMPI.map((v) => <Chip key={v} active={d.tempistica === v} onClick={() => set('tempistica', v)}>{v}</Chip>)}
                  </div>
                </fieldset>
                <label className="block">
                  <span className="field-label">Comune dell&rsquo;immobile</span>
                  <input
                    className="field mt-2"
                    list="comuni"
                    name="comune"
                    autoComplete="address-level2"
                    placeholder="Es. Bologna"
                    value={d.comune}
                    onChange={(e) => set('comune', e.target.value)}
                  />
                  <datalist id="comuni">{company.areas.map((a) => <option key={a} value={a} />)}</datalist>
                </label>
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="field-label">Nome e cognome *</span>
                  <input className="field mt-2" name="nome" autoComplete="name" value={d.nome} onChange={(e) => set('nome', e.target.value)} aria-invalid={touched && d.nome.trim().length < 2} />
                  {touched && d.nome.trim().length < 2 && <span className="field-error">Inserisci il tuo nome</span>}
                </label>
                <label className="block">
                  <span className="field-label">Telefono *</span>
                  <input className="field mt-2" name="telefono" type="tel" inputMode="tel" autoComplete="tel" value={d.telefono} onChange={(e) => set('telefono', e.target.value)} aria-invalid={touched && !phoneOk} />
                  {touched && !phoneOk && <span className="field-error">Serve un numero valido per richiamarti</span>}
                </label>
                <label className="block sm:col-span-2">
                  <span className="field-label">Email (facoltativa)</span>
                  <input className="field mt-2" name="email" type="email" inputMode="email" autoComplete="email" value={d.email} onChange={(e) => set('email', e.target.value)} aria-invalid={touched && !emailOk} />
                  {touched && !emailOk && <span className="field-error">Controlla l&rsquo;indirizzo email</span>}
                </label>
                <label className="block sm:col-span-2">
                  <span className="field-label">Descrivi brevemente il lavoro</span>
                  <textarea className="field mt-2 min-h-[96px] resize-y" name="messaggio" placeholder="Es. vorrei rifare il bagno e trasformare la vasca in doccia" value={d.messaggio} onChange={(e) => set('messaggio', e.target.value)} />
                </label>
                <fieldset className="sm:col-span-2">
                  <legend className="field-label">Preferisci essere contattato via</legend>
                  <div className="mt-3 flex flex-wrap justify-center gap-2 md:justify-start">
                    {CANALI.map((v) => <Chip key={v} active={d.contatto_preferito === v} onClick={() => set('contatto_preferito', v)}>{v}</Chip>)}
                  </div>
                </fieldset>
                <label className="flex items-start gap-3 text-sm text-ink-soft sm:col-span-2">
                  <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors ${d.privacy ? 'border-cotto bg-cotto text-white' : touched ? 'border-red-500' : 'border-ink/30'}`}>
                    {d.privacy && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </span>
                  <input type="checkbox" name="privacy" className="sr-only" checked={d.privacy} onChange={(e) => set('privacy', e.target.checked)} />
                  <span>
                    Ho letto l&rsquo;<Link to="/privacy" className="underline underline-offset-2">informativa privacy</Link> e acconsento a essere ricontattato per questa richiesta. *
                  </span>
                </label>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {status === 'error' && (
        <div className="mt-6 rounded-2xl border border-cotto/30 bg-cotto/5 p-4 text-center text-sm md:text-left">
          <p className="font-semibold">Non siamo riusciti a inviare la richiesta.</p>
          <p className="mt-1 text-ink-soft">Mandaci lo stesso riepilogo su WhatsApp con un tocco, oppure chiamaci al {company.phone}.</p>
          <a href={waLink} target="_blank" rel="noopener" className="btn-dark mt-4 !bg-[#1FA855]">
            <WhatsAppIcon className="h-4 w-4" /> Invia su WhatsApp
          </a>
        </div>
      )}

      {/* Navigazione */}
      <div className="mt-8 flex items-center justify-between gap-3 border-t border-stone-deep pt-6">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="inline-flex items-center gap-2 rounded-full px-2 py-2 text-sm font-semibold text-ink-soft hover:text-ink">
            <ArrowLeft className="h-4 w-4" /> Indietro
          </button>
        ) : (
          <span className="text-xs text-ink-mute">Ci vogliono 60 secondi</span>
        )}
        {step < 2 ? (
          <button key="next" type="button" onClick={() => go(step + 1)} disabled={step === 0 && !d.intervento} className="btn-cotto disabled:cursor-not-allowed disabled:opacity-40">
            Avanti <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button key="submit" type="submit" disabled={status === 'sending'} className="btn-cotto !px-7">
            {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Invia la richiesta
          </button>
        )}
      </div>
    </form>
  )
}
