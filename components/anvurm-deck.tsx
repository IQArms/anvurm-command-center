'use client'

import Image from 'next/image'
import { ArrowLeft, ArrowRight, CircleCheck, Command, Layers3, Radio, ShieldCheck, Smartphone, WifiOff, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type Slide = {
  eyebrow: string
  title: string
  body: string
  narration?: string
  audio?: string
  image: string
  accent: 'amber' | 'blue' | 'cyan'
  channel: string
}

type BrandTheme = 'blue' | 'gold' | 'red'

const brandLogos: Record<BrandTheme, string> = {
  blue: '/branding/powersec-global-communications-logo.png',
  gold: '/branding/powersec-black-gold-shadow-logo.png',
  red: '/branding/powersec-black-red-shadow-logo.png',
}

const destinationUrl = 'https://anvurm.com/user?ref=KNOCHL'

const slides: Slide[] = [
  { eyebrow: 'A PILLANAT', title: 'Ha a hálózat eltűnt…', body: 'A bizonytalanság első perceiben nem több információ kell. Egy közös, hiteles helyzetkép kell.', narration: 'Ha a hálózat eltűnt, a bizonytalanság első perceiben nem több információ kell. Egy közös, hiteles helyzetkép kell.', audio: '/audio/opening-hu.mp3', image: '/images/scenario-blackout.png', accent: 'amber', channel: 'GSM OFFLINE' },
  { eyebrow: 'FÜGGETLEN MŰKÖDÉS', title: 'A GSM kieshet. Elmegy az internet.', body: 'IoT Havária Mobil · más rendszer, más megoldás.', narration: 'Amikor a GSM és az internet nem működik, akkor is van esélyed a működő telefonra. Más rendszer, más megoldások. Áj-ó-té Havária Mobil.', audio: '/audio/gsm-independent-hu.mp3', image: '/concepts/mobile-readiness.png', accent: 'cyan', channel: 'ALWAYS ON' },
  { eyebrow: 'KRITIKUS ÁLLAPOT', title: '12 emberből 5 nem elérhető.', body: 'A rendszer összegyűjti az utolsó ismert státuszokat, kijelöli a felelőst, és elindítja a következő lépést.', narration: '12 emberből 5 nem elérhető. A rendszer összegyűjti az utolsó ismert státuszokat, kijelöli a felelőst, és elindítja a következő lépést.', audio: '/audio/critical-status-hu.mp3', image: '/images/scenario-border.png', accent: 'amber', channel: 'ONLINE' },
  { eyebrow: 'ÁLLAPOTKÖZPONT', title: 'Minden rendben.', body: 'A működés látható. A csapat elérhető. A döntéshez szükséges kép egyetlen képernyőn él.', narration: 'Minden rendben. A működés látható. A csapat elérhető. A döntéshez szükséges kép egyetlen képernyőn él.', audio: '/audio/status-center-hu.mp3', image: '/concepts/status-center.png', accent: 'cyan', channel: 'ONLINE' },
  { eyebrow: 'KÉSZENLÉTI NÉZET', title: 'A rendszer készen áll.', body: 'Egyetlen erős állapotjelzés, ami akkor is érthető marad, amikor minden más bizonytalanná válik.', narration: 'A rendszer készen áll. Egyetlen erős állapotjelzés akkor is érthető marad, amikor minden más bizonytalanná válik.', audio: '/audio/readiness-hu.mp3', image: '/concepts/mobile-readiness.png', accent: 'amber', channel: 'ONLINE' },
  { eyebrow: 'VEZETŐI DÖNTÉS', title: 'Most nem találgatunk.', body: 'A vezető látja a kockázatot, a csapatok helyzetét és a tartalék tervet — egyetlen döntést kell meghoznia.', narration: 'Most nem találgatunk. A vezető látja a kockázatot, a csapatok helyzetét és a tartalék tervet — egyetlen döntést kell meghoznia.', audio: '/audio/leadership-decision-hu.mp3', image: '/images/scenario-remote.png', accent: 'blue', channel: 'ONLINE' },
  { eyebrow: 'VILÁGRENDSZER', title: 'Egy hálózat. Bárhol.', body: 'Szerverek, rádiók, csapatok és állapotok egyetlen élő világtérképen.', narration: 'Egyetlen élő világrendszerben kapcsoljuk össze a szervereket, a rádiókat és a csapatokat. Bárhol vagyunk, látjuk, mi működik, ki elérhető, és mi a következő lépés.', audio: '/audio/world-system-hu.mp3', image: '/concepts/world-network.png', accent: 'blue', channel: 'GLOBAL ONLINE' },
  { eyebrow: 'HELYREÁLLÁS', title: 'A kapcsolat visszatért.', body: 'Nem csak újra működünk. Tudjuk, mi történt, ki van biztonságban, és hogyan folytatjuk kontrolláltan.', narration: 'A kapcsolat visszatért. Nem csak újra működünk. Tudjuk, mi történt, ki van biztonságban, és hogyan folytatjuk kontrolláltan.', audio: '/audio/restored-hu.mp3', image: '/images/scenario-flood.png', accent: 'cyan', channel: 'ONLINE' },
]

const slidesEn: Slide[] = [
  { eyebrow: 'THE MOMENT', title: 'When the network disappears…', body: 'In the first minutes of uncertainty, you do not need more information. You need one shared, trusted picture.', image: '/images/scenario-blackout.png', accent: 'amber', channel: 'GSM OFFLINE' },
  { eyebrow: 'INDEPENDENT OPERATION', title: 'GSM can fail. The internet can go down.', body: 'IoT Emergency Mobile · a different system, a different solution.', image: '/concepts/mobile-readiness.png', accent: 'cyan', channel: 'ALWAYS ON' },
  { eyebrow: 'CRITICAL STATUS', title: '5 of 12 people are unreachable.', body: 'The system collects the last known statuses, assigns responsibility and starts the next step.', image: '/images/scenario-border.png', accent: 'amber', channel: 'ONLINE' },
  { eyebrow: 'STATUS CENTRE', title: 'Everything is fine.', body: 'Operations are visible. The team is reachable. The picture needed for a decision lives on one screen.', image: '/concepts/status-center.png', accent: 'cyan', channel: 'ONLINE' },
  { eyebrow: 'READINESS VIEW', title: 'The system is ready.', body: 'One strong status signal that remains understandable when everything else becomes uncertain.', image: '/concepts/mobile-readiness.png', accent: 'amber', channel: 'ONLINE' },
  { eyebrow: 'LEADERSHIP DECISION', title: 'We do not guess now.', body: 'The leader sees the risk, the teams’ situation and the fallback plan — only one decision remains.', image: '/images/scenario-remote.png', accent: 'blue', channel: 'ONLINE' },
  { eyebrow: 'WORLD SYSTEM', title: 'One network. Anywhere.', body: 'Servers, radios, teams and statuses on one living world map.', image: '/concepts/world-network.png', accent: 'blue', channel: 'GLOBAL ONLINE' },
  { eyebrow: 'RESTORATION', title: 'The connection is back.', body: 'We are not merely online again. We know what happened, who is safe and how to continue in control.', image: '/images/scenario-flood.png', accent: 'cyan', channel: 'ONLINE' },
]

export function AnvurmDeck() {
  const [index, setIndex] = useState(0)
  const [locale, setLocale] = useState<'hu' | 'en'>('hu')
  const [brandTheme, setBrandTheme] = useState<BrandTheme>('red')
  const currentSlides = locale === 'en' ? slidesEn : slides
  const slide = currentSlides[index]
  const logoShadow = brandTheme === 'gold' ? 'drop-shadow-[0_0_1rem_rgba(251,191,36,.75)]' : brandTheme === 'red' ? 'drop-shadow-[0_0_1rem_rgba(239,68,68,.8)]' : 'drop-shadow-[0_0_1rem_rgba(34,211,238,.75)]'
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const move = (delta: number) => setIndex((index + delta + slides.length) % slides.length)
  useEffect(() => {
    audioRef.current?.pause()
    if (!slide.audio || typeof window === 'undefined') return
    const audio = new Audio(slide.audio)
    audioRef.current = audio
    void audio.play().catch(() => undefined)
    return () => {
      audio.pause()
      audio.currentTime = 0
    }
  }, [slide.audio])
  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#03080b] text-white">
      <style jsx global>{`header > div:first-child img { height: 5rem !important; width: auto !important; } header > div:first-child .size-10 { display: none !important; } section > div { min-width: 0; max-width: 100%; } div[class*="w-64"][class*="backdrop-blur-md"] { display: none !important; } @media (max-width: 639px) { header > div:first-child img { height: 2.75rem !important; } section { min-height: 0 !important; height: calc(100dvh - 130px) !important; align-items: start !important; gap: .35rem !important; padding-top: 0 !important; padding-bottom: 0 !important; } section > div:first-child { transform: scale(.72); transform-origin: top left; width: 139%; } section > div:first-child h1 { font-size: 2.15rem !important; } section > div:first-child p { margin-top: .5rem !important; } section > div:first-child .mt-6 { margin-top: .5rem !important; } section > div:first-child .mt-9 { margin-top: .5rem !important; } section > div:first-child .mt-10, section > div:first-child .mt-12 { margin-top: .5rem !important; } section > div:first-child > div:last-child { display: none !important; } section > div:last-child > div { aspect-ratio: 2.2 !important; } footer { display: none !important; } }`}</style>
      <div className="relative z-20 flex justify-end px-6 pt-3 sm:px-10"><div className="flex items-center gap-1 rounded-full bg-black/40 p-1 text-[10px] font-bold uppercase tracking-[.18em] ring-1 ring-white/15" aria-label="Language switcher"><button onClick={() => setLocale('hu')} aria-pressed={locale === 'hu'} className={`rounded-full px-3 py-1.5 transition ${locale === 'hu' ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}>HU</button><button onClick={() => setLocale('en')} aria-pressed={locale === 'en'} className={`rounded-full px-3 py-1.5 transition ${locale === 'en' ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}>EN</button></div></div>
      <div className={`absolute -right-32 top-20 size-[34rem] rounded-full blur-3xl transition-colors duration-700 ${brandTheme === 'gold' ? 'bg-amber-400/25' : brandTheme === 'red' ? 'bg-red-500/25' : slide.accent === 'amber' ? 'bg-amber-400/20' : slide.accent === 'blue' ? 'bg-blue-500/25' : 'bg-cyan-300/25'}`} aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(0,229,255,.16),transparent_35%),radial-gradient(circle_at_15%_85%,rgba(255,172,54,.1),transparent_30%)]" aria-hidden="true" />
      <header className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-6 py-6 sm:px-10"><div className="flex items-center gap-3"><div className="flex size-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200 ring-1 ring-cyan-300/35"><Command className="size-5" /></div><Image src={brandLogos[brandTheme]} alt="Powersec Global Communikations" width={300} height={72} className={`h-12 w-auto max-w-[min(70vw,22rem)] object-contain object-left ${logoShadow}`} /></div><div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[.18em]"><span className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-white/55 ring-1 ring-white/10"><WifiOff className="size-3" /> GSM-től független</span><span className="flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-2 text-emerald-200 ring-1 ring-emerald-300/25"><ShieldCheck className="size-3" /> mindig online · határok nélkül</span><div className="flex items-center gap-1 rounded-full bg-black/25 p-1 ring-1 ring-white/10" aria-label="Arculat választása">{(['blue', 'gold', 'red'] as BrandTheme[]).map((theme) => <button key={theme} onClick={() => setBrandTheme(theme)} aria-label={`${theme} arculat`} aria-pressed={brandTheme === theme} className={`size-4 rounded-full ring-1 ring-white/40 transition-transform hover:scale-125 ${theme === 'gold' ? 'bg-amber-400' : theme === 'red' ? 'bg-red-500' : 'bg-cyan-300'} ${brandTheme === theme ? 'scale-125 ring-2 ring-white' : ''}`} />)}</div></div></header>
      <section className="relative z-10 mx-auto grid min-h-[calc(100dvh-104px)] w-full min-w-0 max-w-[1500px] items-center gap-8 overflow-x-hidden px-6 pb-10 sm:px-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-14">
        <a href={destinationUrl} target="_blank" rel="noreferrer" aria-label="Powersec Global Communikations megnyitása" className="absolute right-8 top-4 z-20 rounded-full bg-black/70 px-4 py-2 text-[10px] font-bold uppercase tracking-[.18em] text-white/85 ring-1 ring-white/20 backdrop-blur-md transition hover:bg-red-600 hover:text-white">POWERSEC GLOBAL COMMUNIKATIONS ↗</a>
        <div className="order-2 max-w-xl lg:order-1"><p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[.28em] text-cyan-200/75"><span className="h-px w-10 bg-cyan-300/70" />{slide.eyebrow}</p><h1 className="font-display text-5xl font-semibold leading-[.95] tracking-tight text-balance sm:text-7xl">{slide.title}</h1><p className="mt-7 max-w-md text-lg leading-relaxed text-white/60 sm:text-xl">{slide.body}</p><div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[.18em] text-white/65 ring-1 ring-white/10"><Radio className="size-3 text-cyan-200" /> {slide.channel}</div><div className="mt-9 flex flex-wrap items-center gap-3"><button onClick={() => move(-1)} aria-label="Előző slide" className="flex size-12 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/15 transition hover:bg-white/10"><ArrowLeft className="size-5" /></button><button onClick={() => move(1)} aria-label="Következő slide" className="flex size-12 items-center justify-center rounded-full bg-cyan-300 text-[#031014] shadow-[0_0_2rem_rgba(34,211,238,.35)] transition hover:scale-105"><ArrowRight className="size-5" /></button><span className="ml-2 text-sm text-white/45">{String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span></div><div className="mt-10 flex gap-2">{slides.map((item, i) => <button key={item.eyebrow} onClick={() => setIndex(i)} aria-label={`Slide ${i + 1}`} className={`h-1 rounded-full transition-all ${i === index ? 'w-16 bg-cyan-300 shadow-[0_0_1rem_rgba(34,211,238,.8)]' : 'w-8 bg-white/20 hover:bg-white/40'}`} />)}</div><div className="mt-12 flex flex-wrap gap-5 text-sm text-white/45"><span className="flex items-center gap-2"><CircleCheck className="size-4 text-emerald-300" /> 6 / 6 elérhető</span><span className="flex items-center gap-2"><Layers3 className="size-4 text-cyan-200" /> egy közös műveleti kép</span></div></div>
        <div className="order-1 lg:order-2"><div className="relative aspect-[1.45] overflow-hidden rounded-[2rem] bg-[#071419] shadow-[0_2rem_6rem_rgba(0,0,0,.5),0_0_4rem_rgba(34,211,238,.14)] ring-1 ring-cyan-200/30"><Image key={slide.image} src={slide.image} alt="Kommunikációs képernyőterv" fill priority sizes="(max-width: 1024px) 100vw, 65vw" className="scale-[1.01] object-cover object-top transition-all duration-700" /><div className="absolute inset-0 bg-linear-to-t from-[#03080b]/55 via-transparent to-cyan-300/5" /><div className="absolute left-5 top-5 z-10 w-64 rounded-xl bg-black/45 p-2 shadow-2xl ring-1 ring-white/20 backdrop-blur-md sm:left-7 sm:top-7 sm:w-80"><Image src={brandLogos[brandTheme]} alt="Powersec Global Communikations" width={640} height={190} className={`h-auto w-full object-contain ${logoShadow}`} /></div><div className="absolute bottom-14 right-7 flex items-end gap-3 sm:right-10"><div className="hidden rounded-2xl bg-[#061217]/85 px-3 py-2 text-right text-[9px] font-semibold uppercase tracking-[.18em] text-cyan-100/80 shadow-xl ring-1 ring-cyan-200/25 backdrop-blur-md sm:block"><span className="block text-cyan-200">POWERSEC GLOBAL COMMUNIKATIONS</span><span className="mt-1 block text-white/45">saját kapcsolat</span></div><div className="relative w-24 drop-shadow-[0_1rem_1.5rem_rgba(0,0,0,.6)] sm:w-32"><Image src="/images/anvurm-device.png" alt="Saját kommunikációs eszköz" width={320} height={420} className="h-auto w-full" />{index === 1 && <div className="absolute -left-20 bottom-3 flex flex-col items-center gap-1 rounded-xl bg-red-950/85 px-2 py-2 text-red-100 shadow-xl ring-1 ring-red-300/50"><div className="relative"><Image src="/images/hero-phone.png" alt="Normál mobiltelefon" width={300} height={180} className="h-9 w-16 rounded-lg object-cover grayscale opacity-80" /><X className="absolute -inset-2 size-12 stroke-[1.8] text-red-300" /></div><span className="text-[8px] font-bold uppercase tracking-[.16em]">nem GSM</span></div>}</div></div><div className="absolute inset-x-6 bottom-5 flex items-center justify-between rounded-full bg-black/45 px-4 py-2 text-[10px] font-semibold uppercase tracking-[.22em] text-white/65 backdrop-blur-md"><span>POWERSEC GLOBAL COMMUNIKATIONS / LIVE SYSTEM</span><span className="flex items-center gap-2 text-emerald-300"><span className="size-1.5 animate-pulse rounded-full bg-emerald-300" /> online</span></div></div></div>
      </section>
      <footer className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-col items-center justify-between gap-3 border-t border-white/10 px-6 py-5 text-center text-xs uppercase tracking-[.18em] text-white/35 sm:flex-row sm:px-10"><a href={destinationUrl} target="_blank" rel="noreferrer" className="transition hover:text-white">POWERSEC GLOBAL COMMUNIKATIONS</a><span>{slides.length} {locale === 'hu' ? 'nézet · egy rendszer' : 'views · one system'}</span></footer>
    </main>
  )
}
