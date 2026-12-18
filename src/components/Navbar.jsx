import { useState, useEffect } from 'react'
import { site } from '../data/site'
import { useLang } from '../context/LangContext'
import { t } from '../i18n/translations'

function LangToggle({ lang, toggleLang, label, className = '' }) {
  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={label}
      className={`font-mono text-xs tracking-wider ${className}`}
    >
      <span className={lang === 'es' ? 'text-ink' : 'text-faint'}>ES</span>
      <span className="px-1 text-faint">/</span>
      <span className={lang === 'en' ? 'text-ink' : 'text-faint'}>EN</span>
    </button>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { lang, toggleLang } = useLang()
  const tr = t[lang].nav

  const links = [
    { label: tr.about, href: '#sobre-mi' },
    { label: tr.caseStudy, href: '#caso-quejate' },
    { label: tr.experience, href: '#experiencia' },
    { label: tr.projects, href: '#proyectos' },
    { label: tr.skills, href: '#skills' },
    { label: tr.contact, href: '#contacto' },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-paper transition-colors ${
        scrolled || open ? 'border-rule' : 'border-transparent'
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#hero" className="text-sm font-semibold tracking-tight">
          {site.name}
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-muted transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <LangToggle lang={lang} toggleLang={toggleLang} label={tr.language} className="hidden sm:block" />
          <a href={site.cv[lang]} download className="hidden text-sm font-medium sm:block link">
            {tr.cv}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="-mr-2 px-2 py-3 font-mono text-xs uppercase tracking-wider lg:hidden"
          >
            {open ? tr.close : tr.menu}
          </button>
        </div>
      </nav>

      {open && (
        <div id="menu-movil" className="border-t border-rule bg-paper lg:hidden">
          <ul className="wrap flex flex-col py-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-base text-muted hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-2 flex items-center gap-6 border-t border-rule pt-4 sm:hidden">
              <LangToggle lang={lang} toggleLang={toggleLang} label={tr.language} className="py-2" />
              <a href={site.cv[lang]} download className="link py-2 text-sm font-medium">
                {tr.cv}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
