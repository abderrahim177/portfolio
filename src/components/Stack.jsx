import Reveal from './Reveal.jsx'

export default function Stack({ t }) {
  return (
    <section id="stack" className="relative border-t border-line-soft/70 bg-ink-2 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal as="p" className="font-mono text-[10px] uppercase tracking-[0.28em] text-copper/85 sm:text-[11px]">
          {t.stack.label}
        </Reveal>

        <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <Reveal as="h2" delay={60} className="font-display text-3xl font-medium tracking-[-0.025em] sm:text-[40px]">
            {t.stack.title}
          </Reveal>
          <Reveal as="p" delay={120} className="max-w-[46ch] text-sm leading-relaxed text-muted">
            {t.stack.intro}
          </Reveal>
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-9 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {t.stack.groups.map((group, index) => (
            <Reveal key={group.name} delay={index * 60} className="border-t border-line pt-5">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper/80">{group.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-x-2 gap-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-[13px] leading-none text-paper/85">
                    <span className="rounded border border-line-soft bg-surface px-2.5 py-1.5 inline-block">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
