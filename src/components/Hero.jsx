import { Suspense, lazy } from 'react'
import { profile } from '../i18n.js'
import PhotoReveal from './PhotoReveal.jsx'
import Reveal from './Reveal.jsx'
import Arrow from './Arrow.jsx'

const HeroScene = lazy(() => import('./HeroScene.jsx'))
const PhotoRevealLazy = lazy(() => import('./PhotoReveal.jsx'))

export default function Hero({ t }) {
  const cvHref = `${import.meta.env.BASE_URL}${profile.cv}`
  const photoSrc = `${import.meta.env.BASE_URL}portrait.jpg`
  const robotSrc = `${import.meta.env.BASE_URL}robot.jpg`

  return (
    <section id="top" className="relative isolate overflow-hidden pt-20 sm:pt-28 lg:pt-36">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 opacity-40 sm:opacity-55 lg:inset-y-0 lg:left-auto lg:right-[-16%] lg:w-[58%] lg:opacity-100">
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </div>
        <div className="hero-mask absolute inset-0" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-5 pb-12 sm:gap-12 sm:pb-20 lg:grid-cols-[296px_minmax(0,1fr)] lg:gap-16 lg:pb-24">
        <Reveal className="order-1 w-full max-w-[210px] sm:max-w-[240px] lg:max-w-[296px]">
          <div className="relative">
            <div className="portrait-frame relative aspect-[4/5] w-full overflow-hidden rounded-[22px] border border-line">
              <Suspense fallback={<div className="h-full w-full bg-surface" />}>
                <PhotoRevealLazy photoSrc={photoSrc} robotSrc={robotSrc} alt={t.hero.portraitAlt} />
              </Suspense>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/[0.06]" />
            </div>
            <div className="pointer-events-none absolute -left-2 -top-2 h-6 w-6 border-l border-t border-copper/50" />
            <div className="pointer-events-none absolute -bottom-2 -right-2 h-6 w-6 border-b border-r border-copper/50" />
            <p className="mt-6 hidden font-mono text-[9px] uppercase tracking-[0.18em] text-muted-2 lg:block">
              {t.hero.revealHint}
            </p>
          </div>
        </Reveal>

        <div className="order-2 max-w-[46rem]">
          <Reveal as="p" delay={40} className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.26em] text-copper/90 sm:text-[11px]">
            <span className="h-px w-8 bg-copper/60" aria-hidden="true" />
            {t.hero.eyebrow}
          </Reveal>

          <Reveal as="h1" delay={90} className="mt-5 font-display text-[42px] font-medium leading-[0.94] tracking-[-0.035em] sm:text-[58px] lg:text-[68px]">
            Abderrahim
            <br />
            Akarchach
          </Reveal>

          <Reveal as="p" delay={150} className="mt-5 max-w-[34ch] font-display text-lg leading-snug text-paper/85 sm:text-xl">
            {t.hero.specialty}
          </Reveal>

          <Reveal as="p" delay={200} className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-muted">
            {t.hero.lead}
          </Reveal>

          <Reveal delay={250} className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={cvHref}
              download
              className="group inline-flex items-center gap-2 rounded-full bg-copper px-5 py-3 text-[13px] font-medium tracking-[-0.01em] text-ink transition-colors hover:bg-copper-soft"
            >
              {t.hero.ctaCv}
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 4v9" />
                <path d="M6.5 9.5 10 13l3.5-3.5" />
                <path d="M4.5 15.5h11" />
              </svg>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[13px] text-paper/90 transition-colors hover:border-copper/50 hover:text-paper"
            >
              {t.hero.ctaGithub}
              <Arrow />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full px-2 py-3 text-[13px] text-muted transition-colors hover:text-paper"
            >
              {t.hero.ctaEmail}
            </a>
          </Reveal>

          <Reveal delay={300} className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-line-soft pt-5">
            <span className="inline-flex items-center gap-2 whitespace-nowrap text-[12px] text-paper/80">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-copper/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-copper" />
              </span>
              {t.hero.availability}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-2">
              {t.hero.metaLocation}
            </span>
            <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-muted-2">{t.hero.metaLanguages}</span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
