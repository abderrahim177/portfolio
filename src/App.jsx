import { useEffect, useState } from 'react'
import { content } from './i18n.js'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Stack from './components/Stack.jsx'
import Background from './components/Background.jsx'
import Contact, { Footer } from './components/Contact.jsx'

const STORAGE_KEY = 'portfolio.lang'

function initialLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'fr') return saved
  } catch (error) {
    /* private mode */
  }
  const browser = (navigator.language || 'en').toLowerCase()
  return browser.startsWith('fr') ? 'fr' : 'en'
}

export default function App() {
  const [lang, setLang] = useState(initialLang)
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = t.htmlLang
    document.title = t.title
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', t.description)
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.setAttribute('content', t.title)
    const ogDescription = document.querySelector('meta[property="og:description"]')
    if (ogDescription) ogDescription.setAttribute('content', t.description)
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch (error) {
      /* private mode */
    }
  }, [lang, t])

  return (
    <div className="relative min-h-screen bg-ink text-paper antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-copper focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium focus:text-ink"
      >
        {t.skip}
      </a>
      <Nav t={t} lang={lang} setLang={setLang} />
      <main id="main">
        <Hero t={t} />
        <Work t={t} />
        <Stack t={t} />
        <Background t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </div>
  )
}
