import Reveal from './Reveal.jsx'
import PreviewVideo from './PreviewVideo.jsx'
import Arrow from './Arrow.jsx'

export default function Work({ t }) {
  const previewBase = `${import.meta.env.BASE_URL}previews/`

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

          <div className="mt-7 grid gap-4 sm:mt-8 sm:gap-5 md:grid-cols-2">
            {t.work.builds.map((build, index) => (
              <Reveal
                key={build.name}
                delay={index * 90}
                className="card-lift group relative overflow-hidden rounded-2xl border border-line bg-surface"
              >
                <a href={build.href} target="_blank" rel="noreferrer" className="flex h-full flex-col">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line-soft bg-ink">
                    <PreviewVideo
                      src={`${previewBase}${build.slug}.mp4`}
                      poster={`${previewBase}${build.slug}.jpg`}
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/10 bg-ink/70 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-paper/80 backdrop-blur-sm">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="pointer-events-none absolute bottom-3 right-3 hidden items-center gap-1.5 rounded-full border border-white/10 bg-ink/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-paper/85 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 sm:inline-flex">
                      {t.work.visit}
                      <Arrow />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h4 className="font-display text-[17px] tracking-[-0.01em] transition-colors group-hover:text-copper-soft sm:text-lg">
                          {build.name}
                        </h4>
                        <p className="mt-1 text-[12px] leading-relaxed text-muted">{build.place}</p>
                      </div>
                      <Arrow className="mt-1 text-muted-2 group-hover:text-copper-soft" />
                    </div>
                    <p className="mt-auto pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-2">{build.stack}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
