import { FiArrowUp } from 'react-icons/fi'
import { site } from '../data/site'
import { useLang } from '../context/LangContext'
import { t } from '../i18n/translations'

export default function Footer() {
  const { lang } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-rule">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 font-mono text-xs text-muted">
        <p>
          {site.name} · {year}
        </p>
        <a href="#hero" className="inline-flex items-center gap-1.5 hover:text-ink">
          {t[lang].footer.top}
          <FiArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
