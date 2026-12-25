import { profile } from '../i18n.js'
import Reveal from './Reveal.jsx'
import Arrow from './Arrow.jsx'

export function Footer({ t }) {
  return (
    <footer className="border-t border-line-soft/70 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-2">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="text-[11px] text-muted-2">{t.footer.built}</p>
        <a
          href="#top"
          className="group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-paper"
        >
          {t.footer.top}
          <svg viewBox="0 0 20 20" aria-hidden="true" className="h-3 w-3 transition-transform group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 15V6" />
            <path d="M6 10l4-4 4 4" />
          </svg>
        </a>
      </div>
    </footer>
  )
}

export default function Contact({ t }) {
  const cvHref = `${import.meta.env.BASE_URL}${profile.cv}`
  const rows = [
    { label: t.contact.emailLabel, value: profile.email, href: `mailto:${profile.email}` },
    { label: t.contact.githubLabel, value: profile.githubLabel, href: profile.github },
    { label: t.contact.phoneLabel, value: profile.phone, href: `tel:${profile.phoneHref}` },
    { label: t.contact.cvLabel, value: 'PDF', href: cvHref, download: true },
  ]

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line-soft/70 bg-ink-2 py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 h-80 opacity-60"
        aria-hidden="true"
        style={{ background: 'radial-gradient(60% 100% at 50% 100%, rgba(208,136,75,0.14), transparent 70%)' }}
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal as="p" className="font-mono text-[10px] uppercase tracking-[0.28em] text-copper/85 sm:text-[11px]">
          {t.contact.label}
        </Reveal>

        <div className="mt-4 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-16">
          <div>
            <Reveal as="h2" delay={60} className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-[52px]">
              {t.contact.title}
            </Reveal>
            <Reveal as="p" delay={120} className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-muted">
              {t.contact.body}
            </Reveal>
            <Reveal delay={170} className="mt-7">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2 rounded-full bg-copper px-5 py-3 text-[13px] font-medium text-ink transition-colors hover:bg-copper-soft"
              >
                {profile.email}
                <Arrow />
              </a>
            </Reveal>
          </div>

          <Reveal delay={140} className="rounded-2xl border border-line bg-surface/70 p-2">
            <ul className="divide-y divide-line-soft">
              {rows.map((row) => (
                <li key={row.label}>
                  <a
                    href={row.href}
                    {...(row.download ? { download: '' } : { target: '_blank', rel: 'noreferrer' })}
                    className="group flex items-center justify-between gap-4 px-4 py-4 transition-colors hover:bg-surface-2"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-2">{row.label}</span>
                    <span className="flex min-w-0 items-center gap-2 text-[13px] text-paper/90 transition-colors group-hover:text-copper-soft">
                      <span className="truncate">{row.value}</span>
                      <Arrow className="text-muted-2 group-hover:text-copper-soft" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="px-4 pb-3 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-2">
              {t.contact.locationLabel}: {t.contact.location}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
