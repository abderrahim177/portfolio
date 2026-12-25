import { profile } from '../i18n.js'

export default function Nav({ t, lang, setLang }) {
  const cvHref = `${import.meta.env.BASE_URL}${profile.cv}`
  const links = [
    { href: '#work', label: t.nav.work },
    { href: '#stack', label: t.nav.stack },
    { href: '#background', label: t.nav.background },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line-soft/70 bg-ink/75 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5 sm:h-16 sm:gap-6">
        <a href="#top" className="group flex min-w-0 items-center gap-2">
          <span className="truncate font-display text-[14px] font-medium tracking-[-0.01em] sm:text-[15px]">
            Abderrahim Akarchach
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-muted-2 lg:inline">
            / full-stack
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-5">
          <ul className="hidden items-center gap-6 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="link-underline font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-paper"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div
            className="flex items-center gap-0.5 rounded-full border border-line p-0.5"
            role="group"
            aria-label="Language / Langue"
          >
            {['en', 'fr'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                aria-label={code === 'en' ? 'English' : 'Français'}
                className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  lang === code ? 'bg-copper/15 text-copper-soft' : 'text-muted-2 hover:text-paper'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <a
            href={cvHref}
            download
            className="hidden rounded-full border border-line px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-copper/50 hover:text-paper sm:inline-block"
          >
            {t.nav.cv}
          </a>
        </div>
      </nav>
    </header>
  )
}
