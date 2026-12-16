'use client'

import { CheckCircle2, Clock3, Radio } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '../language-provider'
import { Eyebrow, Reveal } from '../stage'

export function DecisionScreen({ onDone }: { onDone: () => void }) {
  const { t } = useLanguage()
  const [selected, setSelected] = useState<number | null>(null)
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-8" aria-labelledby="decision-title">
      <header className="flex flex-col items-center gap-3 text-center">
        <Eyebrow>{t.decision.eyebrow}</Eyebrow>
        <h2 id="decision-title" className="font-display text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-6xl">{t.decision.title}</h2>
        <p className="text-lg text-muted-foreground">{t.decision.body}</p>
      </header>
      <div className="grid gap-3">
        {t.decision.options.map((option, i) => (
          <Reveal key={option.title} delay={200 + i * 120}>
            <button type="button" onClick={() => { setSelected(i); onDone() }} className={`flex w-full items-center gap-4 rounded-3xl p-5 text-left ring-1 transition-colors ${selected === i ? 'bg-primary/15 ring-primary' : 'bg-card ring-foreground/10 hover:bg-primary/10'}`}>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-primary">{i === 0 ? <Clock3 className="size-5" /> : i === 1 ? <Radio className="size-5" /> : <CheckCircle2 className="size-5" />}</span>
              <span><span className="block font-display text-lg font-semibold">{option.title}</span><span className="text-sm text-muted-foreground">{option.body}</span></span>
            </button>
          </Reveal>
        ))}
      </div>
      {selected !== null && <p className="text-center font-semibold text-primary">{t.decision.confirmation}</p>}
    </section>
  )
}
