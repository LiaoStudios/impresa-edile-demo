import { useState } from 'react'
import { Plus } from 'lucide-react'

/** Accordion FAQ: le risposte sono sempre nel DOM (indicizzabili), nascoste con grid-rows. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="divide-y divide-stone-line border-y border-stone-line">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-5 text-center text-lg font-semibold md:gap-6 md:py-6 md:text-left md:text-xl"
              >
                <span className="flex-1">{f.q}</span>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${isOpen ? 'rotate-45 border-cotto bg-cotto text-white' : 'border-stone-line'}`}>
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-6 text-center leading-relaxed text-ink-soft md:pb-7 md:text-left">{f.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
