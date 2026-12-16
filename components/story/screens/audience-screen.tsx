'use client'

import { BriefcaseBusiness, Crown, Heart, Users } from 'lucide-react'
import { useLanguage } from '../language-provider'
import { Eyebrow, Reveal } from '../stage'

const icons = [Heart, BriefcaseBusiness, Users, Crown]

export function AudienceScreen({ onSelect }: { onSelect: (id: string) => void }) {
  const { t } = useLanguage()
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-8" aria-labelledby="audience-title">
      <header className="flex flex-col items-center gap-3 text-center">
        <Eyebrow>{t.audience.eyebrow}</Eyebrow>
        <h2 id="audience-title" className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{t.audience.title}</h2>
        <p className="text-muted-foreground">{t.audience.hint}</p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2">
        {t.audience.options.map((option, i) => {
          const Icon = icons[i]
          return (
            <Reveal as="li" key={option.id} delay={150 + i * 100}>
              <button type="button" onClick={() => onSelect(option.id)} className="flex w-full items-center gap-4 rounded-3xl bg-card p-5 text-left ring-1 ring-foreground/10 transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Icon className="size-6" /></span>
                <span><span className="block font-display text-xl font-semibold">{option.title}</span><span className="text-sm text-muted-foreground">{option.body}</span></span>
              </button>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}
