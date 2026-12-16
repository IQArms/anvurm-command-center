'use client'

import { useCallback, useState } from 'react'
import { ArrowRight, ChevronLeft } from 'lucide-react'
import { format, type ScenarioId } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { LanguageProvider, useLanguage } from './language-provider'
import { LanguageSwitch } from './language-switch'
import { AnotherWayScreen } from './screens/another-way-screen'
import { AnvurmCommandScreen } from './screens/anvurm-command-screen'
import { AudienceScreen } from './screens/audience-screen'
import { ChooseScreen } from './screens/choose-screen'
import { CollapseScreen } from './screens/collapse-screen'
import { ContactScreen } from './screens/contact-screen'
import { DecisionScreen } from './screens/decision-screen'
import { CompareScreen } from './screens/compare-screen'
import { FinalScreen } from './screens/final-screen'
import { ReflectionScreen } from './screens/reflection-screen'
import { RestoredScreen } from './screens/restored-screen'
import { SolutionsScreen } from './screens/solutions-screen'
import { WelcomeScreen } from './screens/welcome-screen'
import { WorksScreen } from './screens/works-screen'

const STEPS = ['welcome', 'audience', 'choose', 'works', 'collapse', 'contact-family', 'contact-mom', 'contact-lead', 'contact-boss', 'decision', 'another', 'restored', 'reflection', 'final', 'compare', 'solutions', 'anvurm-command'] as const
const CHAPTERS = STEPS.length - 1
type AudienceId = 'family' | 'work' | 'team' | 'leader'
const audienceContactOrder: Record<AudienceId, [0 | 1 | 2 | 3, 0 | 1 | 2 | 3, 0 | 1 | 2 | 3, 0 | 1 | 2 | 3]> = {
  family: [0, 1, 2, 3],
  work: [3, 2, 0, 1],
  team: [2, 0, 1, 3],
  leader: [3, 2, 0, 1],
}

export function StoryApp() {
  return (
    <LanguageProvider>
      <Story />
    </LanguageProvider>
  )
}

function Story() {
  const { t } = useLanguage()
  const [step, setStep] = useState(0)
  const [scenario, setScenario] = useState<ScenarioId>('blackout')
  const [audience, setAudience] = useState<AudienceId>('family')
  const [collapseDone, setCollapseDone] = useState(false)
  const [decisionDone, setDecisionDone] = useState(false)

  const goTo = useCallback((next: number) => {
    setStep(Math.max(0, Math.min(STEPS.length - 1, next)))
    window.scrollTo({ top: 0 })
  }, [])

  const handleCollapseDone = useCallback((done: boolean) => setCollapseDone(done), [])

  const current = STEPS[step]
  const showContinue = step >= 3 && step < STEPS.length - 1
  const continueBlocked = current === 'collapse' && !collapseDone

  return (
    <div className="relative flex min-h-dvh flex-col">
      <header className="absolute inset-x-0 top-0 z-50 flex items-center justify-between gap-4 px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8">
        {step > 0 ? (
          <div
            className="flex flex-1 items-center gap-1.5"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={CHAPTERS}
            aria-valuenow={step}
            aria-label={format(t.ui.progress, { current: step, total: CHAPTERS })}
          >
            {Array.from({ length: CHAPTERS }, (_, i) => (
              <span
                key={i}
                className={cn(
                  'h-1 flex-1 rounded-full transition-colors duration-500 sm:max-w-12',
                  i < step ? 'bg-primary' : 'bg-foreground/15',
                )}
              />
            ))}
          </div>
        ) : (
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/70">{t.welcome.duration.split('·')[0]}</span>
        )}
        <LanguageSwitch />
      </header>

      {current === 'welcome' ? (
        <WelcomeScreen onStart={() => goTo(1)} />
      ) : (
        <>
          <main
            key={current}
            className="flex flex-1 animate-in fade-in slide-in-from-bottom-4 flex-col justify-center px-5 pb-6 pt-20 duration-700 motion-reduce:animate-none sm:px-8"
          >
            {current === 'choose' && (
              <ChooseScreen
                onSelect={(id) => {
                  setScenario(id)
                  setCollapseDone(false)
                  setDecisionDone(false)
                  goTo(3)
                }}
              />
            )}
            {current === 'audience' && <AudienceScreen onSelect={(id) => { setAudience(id as AudienceId); goTo(2) }} />}
            {current === 'works' && <WorksScreen scenario={scenario} />}
            {current === 'collapse' && <CollapseScreen scenario={scenario} onDone={handleCollapseDone} />}
            {current === 'contact-family' && <ContactScreen contactIndex={audienceContactOrder[audience][0]} />}
            {current === 'contact-mom' && <ContactScreen contactIndex={audienceContactOrder[audience][1]} />}
            {current === 'contact-lead' && <ContactScreen contactIndex={audienceContactOrder[audience][2]} />}
            {current === 'contact-boss' && <ContactScreen contactIndex={audienceContactOrder[audience][3]} />}
            {current === 'decision' && <DecisionScreen onDone={() => setDecisionDone(true)} />}
            {current === 'another' && <AnotherWayScreen />}
            {current === 'restored' && <RestoredScreen scenario={scenario} />}
            {current === 'reflection' && <ReflectionScreen />}
            {current === 'final' && <FinalScreen />}
            {current === 'compare' && <CompareScreen />}
            {current === 'solutions' && (
              <SolutionsScreen
                scenario={scenario}
                onRestart={() => {
                  setCollapseDone(false)
                  setDecisionDone(false)
                  goTo(0)
                }}
              />
            )}
            {current === 'anvurm-command' && <AnvurmCommandScreen />}
          </main>

          <footer className="sticky bottom-0 z-40 bg-linear-to-t from-background via-background/95 to-transparent px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-6 sm:px-8">
            <div className="mx-auto flex w-full max-w-md items-center gap-3">
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                aria-label={t.ui.back}
                className="flex size-14 shrink-0 items-center justify-center rounded-full text-foreground ring-1 ring-foreground/20 transition-colors hover:bg-foreground/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronLeft className="size-6" aria-hidden="true" />
              </button>
              {showContinue && (
                <button
                  type="button"
                  onClick={() => goTo(step + 1)}
                  disabled={continueBlocked || (current === 'decision' && !decisionDone)}
                  className="group flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-foreground font-semibold text-background transition-all active:scale-[0.98] disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  {t.ui.continue}
                  <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </footer>
        </>
      )}
    </div>
  )
}
