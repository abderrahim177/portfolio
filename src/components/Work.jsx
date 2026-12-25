import Reveal from './Reveal.jsx'
import Arrow from './Arrow.jsx'

export default function Work({ t }) {
  return (
    <section id="work" className="relative border-t border-line-soft/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal as="p" className="font-mono text-[10px] uppercase tracking-[0.28em] text-copper/85 sm:text-[11px]">
          {t.work.label}
        </Reveal>

        <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <Reveal as="h2" delay={60} className="font-display text-3xl font-medium tracking-[-0.025em] sm:text-[40px]">
            {t.work.title}
          </Reveal>
          <Reveal as="p" delay={120} className="max-w-[46ch] text-sm leading-relaxed text-muted">
            {t.work.intro}
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2">
          {t.work.items.map((project, index) => (
            <Reveal
              key={project.name}
              delay={index * 90}
              className="card-lift group relative flex flex-col rounded-2xl border border-line bg-surface p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-[22px] tracking-[-0.02em] sm:text-2xl">{project.name}</h3>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-2">{project.kind}</p>
                </div>
                <span className="font-mono text-[10px] text-muted-2">{project.year}</span>
              </div>

              <p className="mt-5 text-[14px] leading-relaxed text-muted">{project.desc}</p>

              <ul className="mt-6 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <li key={item} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted">
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-7 text-[13px] text-paper/90 transition-colors hover:text-copper-soft"
              >
                {project.linkLabel}
                <Arrow />
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 sm:mt-20">
          <Reveal as="h3" className="font-display text-xl tracking-[-0.02em] sm:text-2xl">
            {t.work.buildsTitle}
          </Reveal>
          <Reveal as="p" delay={60} className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-muted">
            {t.work.buildsNote}
          </Reveal>

          <ul className="mt-7 divide-y divide-line-soft border-y border-line-soft">
            {t.work.builds.map((build, index) => (
              <li key={build.name}>
                <a
                  href={build.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 py-4 transition-colors sm:gap-6 sm:py-5"
                >
                  <span className="font-mono text-[10px] text-muted-2">{String(index + 1).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[15px] tracking-[-0.01em] transition-colors group-hover:text-copper-soft sm:text-base">
                      {build.name}
                    </span>
                    <span className="mt-1 block truncate text-[12px] text-muted">{build.place}</span>
                    <span className="mt-0.5 block truncate font-mono text-[10px] text-muted-2">{build.stack}</span>
                  </span>
                  <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted-2 sm:inline">
                    {t.work.visit}
                  </span>
                  <Arrow className="text-muted-2 group-hover:text-copper-soft" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
