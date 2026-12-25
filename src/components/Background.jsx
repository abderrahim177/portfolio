import Reveal from './Reveal.jsx'

export default function Background({ t }) {
  return (
    <section id="background" className="relative border-t border-line-soft/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal as="p" className="font-mono text-[10px] uppercase tracking-[0.28em] text-copper/85 sm:text-[11px]">
          {t.background.label}
        </Reveal>

        <Reveal as="h2" delay={60} className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] sm:text-[40px]">
          {t.background.title}
        </Reveal>

        <div className="mt-10 grid gap-12 sm:mt-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-16">
          <ol className="relative">
            <span className="absolute left-[7px] top-2 bottom-2 w-px bg-line" aria-hidden="true" />
            {t.background.items.map((item, index) => (
              <Reveal as="li" key={`${item.title}-${item.period}`} delay={index * 70} className="relative pl-8 pb-9 last:pb-0">
                <span
                  className={`absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border ${
                    item.current ? 'border-copper bg-copper/25' : 'border-line bg-ink'
                  }`}
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-copper/80">{item.period}</span>
                  {item.current ? (
                    <span className="rounded-full border border-copper/30 bg-copper/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-copper-soft">
                      {t.background.currentLabel}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-2 font-display text-[17px] leading-snug tracking-[-0.01em] sm:text-lg">{item.title}</h3>
                <p className="mt-1 text-[12px] text-muted-2">{item.place}</p>
                <p className="mt-2 max-w-[52ch] text-[13.5px] leading-relaxed text-muted">{item.desc}</p>
              </Reveal>
            ))}
          </ol>

          <div className="space-y-8">
            <Reveal className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper/80">
                {t.background.languagesTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {t.background.languages.map((language) => (
                  <li key={language.name} className="flex items-baseline justify-between gap-4">
                    <span className="text-[13.5px] text-paper/90">{language.name}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-2">{language.level}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={80} className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper/80">{t.background.nowTitle}</h3>
              <p className="mt-4 text-[13.5px] leading-relaxed text-muted">{t.background.nowBody}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
