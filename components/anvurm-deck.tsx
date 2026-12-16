'use client'

import Image from 'next/image'
import { ArrowLeft, ArrowRight, CircleCheck, Command, Layers3, Radio, ShieldCheck, Smartphone, WifiOff, X } from 'lucide-react'
import { useEffect, useState } from 'react'

type Slide = {
  eyebrow: string
  title: string
  body: string
  narration?: string
  image: string
  accent: 'amber' | 'blue' | 'cyan'
  channel: string
}

const slides: Slide[] = [
  { eyebrow: 'ANVURM · A PILLANAT', title: 'A hálózat eltűnt.', body: 'A bizonytalanság első perceiben nem több információ kell. Egy közös, hiteles helyzetkép kell.', image: '/images/scenario-blackout.png', accent: 'amber', channel: 'GSM OFFLINE' },
  { eyebrow: 'ANVURM · FÜGGETLEN MŰKÖDÉS', title: 'A GSM kieshet. A kapcsolat nem.', body: 'IoT Havária Mobil · más rendszer, más megoldás.', narration: 'Amikor a GSM és az internet nem működik, akkor is van esélyed a működő telefonra. Más rendszer, más megoldások. Áj-ó-té Havária Mobil.', image: '/concepts/mobile-readiness.png', accent: 'cyan', channel: 'ANVURM CHANNEL · ALWAYS ON' },
  { eyebrow: 'ANVURM · KRITIKUS ÁLLAPOT', title: '12 emberből 5 nem elérhető.', body: 'A rendszer összegyűjti az utolsó ismert státuszokat, kijelöli a felelőst, és elindítja a következő lépést.', image: '/images/scenario-border.png', accent: 'amber', channel: 'ANVURM CHANNEL · ONLINE' },
  { eyebrow: 'ANVURM · ÁLLAPOTKÖZPONT', title: 'Minden rendben.', body: 'A működés látható. A csapat elérhető. A döntéshez szükséges kép egyetlen képernyőn él.', image: '/concepts/status-center.png', accent: 'cyan', channel: 'ANVURM CHANNEL · ONLINE' },
  { eyebrow: 'ANVURM · KÉSZENLÉTI NÉZET', title: 'A rendszer figyel.', body: 'Egyetlen erős állapotjelzés, ami akkor is érthető marad, amikor minden más bizonytalanná válik.', image: '/concepts/mobile-readiness.png', accent: 'amber', channel: 'ANVURM CHANNEL · ONLINE' },
  { eyebrow: 'ANVURM · VEZETŐI DÖNTÉS', title: 'Most nem találgatunk.', body: 'A vezető látja a kockázatot, a csapatok helyzetét és a tartalék tervet — egyetlen döntést kell meghoznia.', image: '/images/scenario-remote.png', accent: 'blue', channel: 'ANVURM CHANNEL · ONLINE' },
  { eyebrow: 'ANVURM · VILÁGRENDSZER', title: 'Egy hálózat. Bárhol.', body: 'Szerverek, rádiók, csapatok és állapotok egyetlen élő világtérképen.', narration: 'Az ANVURM egyetlen élő világrendszerben kapcsolja össze a szervereket, a rádiókat és a csapatokat. Bárhol vagyunk, látjuk, mi működik, ki elérhető, és mi a következő lépés.', image: '/concepts/world-network.png', accent: 'blue', channel: 'ANVURM CHANNEL · GLOBAL ONLINE' },
  { eyebrow: 'ANVURM · HELYREÁLLÁS', title: 'A kapcsolat visszatért.', body: 'Nem csak újra működünk. Tudjuk, mi történt, ki van biztonságban, és hogyan folytatjuk kontrolláltan.', image: '/images/scenario-flood.png', accent: 'cyan', channel: 'ANVURM CHANNEL · ONLINE' },
]

export function AnvurmDeck() {
  const [index, setIndex] = useState(0)
  const slide = slides[index]
  const move = (delta: number) => setIndex((index + delta + slides.length) % slides.length)
  useEffect(() => {
    if (!slide.narration || typeof window === 'undefined' || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const speakNow = () => {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(slide.narration)
      utterance.lang = 'hu-HU'
      utterance.rate = 0.88
      utterance.pitch = 0.92
      const voice = window.speechSynthesis.getVoices().find((item) => item.name.toLowerCase().includes('szabolcs')) ?? window.speechSynthesis.getVoices().find((item) => item.lang.toLowerCase().startsWith('hu'))
      if (voice) utterance.voice = voice
      window.speechSynthesis.speak(utterance)
    }
    if (window.speechSynthesis.getVoices().length) speakNow()
    else window.speechSynthesis.onvoiceschanged = speakNow
    return () => {
      window.speechSynthesis.cancel()
      window.speechSynthesis.onvoiceschanged = null
    }
  }, [slide.narration])
  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#03080b] text-white">
      <div className={`absolute -right-32 top-20 size-[34rem] rounded-full blur-3xl transition-colors duration-700 ${slide.accent === 'amber' ? 'bg-amber-400/20' : slide.accent === 'blue' ? 'bg-blue-500/25' : 'bg-cyan-300/25'}`} aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(0,229,255,.16),transparent_35%),radial-gradient(circle_at_15%_85%,rgba(255,172,54,.1),transparent_30%)]" aria-hidden="true" />
      <header className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-6 py-6 sm:px-10"><div className="flex items-center gap-3"><div className="flex size-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200 ring-1 ring-cyan-300/35"><Command className="size-5" /></div><span className="font-display text-lg font-semibold tracking-[.2em]">ANVURM</span></div><div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[.18em]"><span className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-white/55 ring-1 ring-white/10"><WifiOff className="size-3" /> GSM-től független</span><span className="flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-2 text-emerald-200 ring-1 ring-emerald-300/25"><ShieldCheck className="size-3" /> mindig online · határok nélkül</span></div></header>
      <section className="relative z-10 mx-auto grid min-h-[calc(100dvh-104px)] max-w-[1500px] items-center gap-8 px-6 pb-10 sm:px-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-14">
        <div className="order-2 max-w-xl lg:order-1"><p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[.28em] text-cyan-200/75"><span className="h-px w-10 bg-cyan-300/70" />{slide.eyebrow}</p><h1 className="font-display text-5xl font-semibold leading-[.95] tracking-tight text-balance sm:text-7xl">{slide.title}</h1><p className="mt-7 max-w-md text-lg leading-relaxed text-white/60 sm:text-xl">{slide.body}</p><div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[.18em] text-white/65 ring-1 ring-white/10"><Radio className="size-3 text-cyan-200" /> {slide.channel}</div><div className="mt-9 flex flex-wrap items-center gap-3"><button onClick={() => move(-1)} aria-label="Előző slide" className="flex size-12 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/15 transition hover:bg-white/10"><ArrowLeft className="size-5" /></button><button onClick={() => move(1)} aria-label="Következő slide" className="flex size-12 items-center justify-center rounded-full bg-cyan-300 text-[#031014] shadow-[0_0_2rem_rgba(34,211,238,.35)] transition hover:scale-105"><ArrowRight className="size-5" /></button><span className="ml-2 text-sm text-white/45">{String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span></div><div className="mt-10 flex gap-2">{slides.map((item, i) => <button key={item.eyebrow} onClick={() => setIndex(i)} aria-label={`Slide ${i + 1}`} className={`h-1 rounded-full transition-all ${i === index ? 'w-16 bg-cyan-300 shadow-[0_0_1rem_rgba(34,211,238,.8)]' : 'w-8 bg-white/20 hover:bg-white/40'}`} />)}</div><div className="mt-12 flex flex-wrap gap-5 text-sm text-white/45"><span className="flex items-center gap-2"><CircleCheck className="size-4 text-emerald-300" /> 6 / 6 elérhető</span><span className="flex items-center gap-2"><Layers3 className="size-4 text-cyan-200" /> egy közös műveleti kép</span></div></div>
        <div className="order-1 lg:order-2"><div className="relative aspect-[1.45] overflow-hidden rounded-[2rem] bg-[#071419] shadow-[0_2rem_6rem_rgba(0,0,0,.5),0_0_4rem_rgba(34,211,238,.14)] ring-1 ring-cyan-200/30"><Image key={slide.image} src={slide.image} alt="ANVURM képernyőterv" fill priority sizes="(max-width: 1024px) 100vw, 65vw" className="scale-[1.01] object-cover object-top transition-all duration-700" /><div className="absolute inset-0 bg-linear-to-t from-[#03080b]/55 via-transparent to-cyan-300/5" /><div className="absolute bottom-14 right-7 flex items-end gap-3 sm:right-10"><div className="hidden rounded-2xl bg-[#061217]/85 px-3 py-2 text-right text-[9px] font-semibold uppercase tracking-[.18em] text-cyan-100/80 shadow-xl ring-1 ring-cyan-200/25 backdrop-blur-md sm:block"><span className="block text-cyan-200">ANVURM</span><span className="mt-1 block text-white/45">saját kapcsolat</span></div><div className="relative w-24 drop-shadow-[0_1rem_1.5rem_rgba(0,0,0,.6)] sm:w-32"><Image src="/images/anvurm-device.png" alt="ANVURM saját kommunikációs eszköz" width={320} height={420} className="h-auto w-full" />{index === 1 && <div className="absolute -left-20 bottom-3 flex flex-col items-center gap-1 rounded-xl bg-red-950/85 px-2 py-2 text-red-100 shadow-xl ring-1 ring-red-300/50"><div className="relative"><Image src="/images/hero-phone.png" alt="Normál mobiltelefon" width={300} height={180} className="h-9 w-16 rounded-lg object-cover grayscale opacity-80" /><X className="absolute -inset-2 size-12 stroke-[1.8] text-red-300" /></div><span className="text-[8px] font-bold uppercase tracking-[.16em]">nem GSM</span></div>}</div></div><div className="absolute inset-x-6 bottom-5 flex items-center justify-between rounded-full bg-black/45 px-4 py-2 text-[10px] font-semibold uppercase tracking-[.22em] text-white/65 backdrop-blur-md"><span>ANVURM / LIVE SYSTEM</span><span className="flex items-center gap-2 text-emerald-300"><span className="size-1.5 animate-pulse rounded-full bg-emerald-300" /> online</span></div></div></div>
      </section>
      <footer className="relative z-10 mx-auto flex w-full max-w-[1500px] items-center justify-between border-t border-white/10 px-6 py-5 text-xs uppercase tracking-[.18em] text-white/35 sm:px-10"><span>ANVURM / működési biztonság</span><span>{slides.length} nézet · egy rendszer</span></footer>
    </main>
  )
}
