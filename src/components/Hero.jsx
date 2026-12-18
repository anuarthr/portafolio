import { FiArrowDown, FiDownload } from 'react-icons/fi'
import { site } from '../data/site'
import { projects } from '../data/projects'
import { useLang } from '../context/LangContext'
import { t } from '../i18n/translations'

export default function Hero() {
  const { lang } = useLang()
  const tr = t[lang].hero
  const data = site[lang]

  const stats = [
    { value: site.stats.productionMonths, label: tr.stats.months },
    { value: site.stats.production, label: tr.stats.production },
    { value: String(projects.length), label: tr.stats.projects },
  ]

  return (
    <section id="hero" className="wrap pb-16 pt-28 md:pb-24 md:pt-44">
      <div className="grid gap-8 md:grid-cols-12 md:items-end md:gap-12">
        <div className="md:col-span-8">
          <p className="label">
            {data.title} · {data.location}
          </p>

          <h1 className="mt-6 text-[clamp(3.25rem,10vw,7rem)] font-semibold leading-[0.9] tracking-[-0.04em]">
            Anuarth{' '}
            <br />
            Rincón
          </h1>

          <p className="mt-8 max-w-2xl text-xl leading-snug sm:text-2xl">
            {data.role}. <span className="text-muted">{data.intro}</span>
          </p>

          <p className="mt-6 flex items-center gap-2.5 font-mono text-sm text-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {tr.badge}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#caso-quejate" className="btn btn-solid">
              {tr.readCase}
              <FiArrowDown aria-hidden="true" />
            </a>
            <a href={site.cv[lang]} download className="btn">
              {tr.downloadCV}
              <FiDownload aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="order-first md:order-none md:col-span-4 md:justify-self-end">
          {/* La foto trae las esquinas en negro: se recorta en círculo y se amplía un poco para ocultar el borde. */}
          <div className="h-24 w-24 overflow-hidden rounded-full bg-panel sm:h-40 sm:w-40 md:h-48 md:w-48">
            <img
              src="/foto-perfil-576.webp"
              alt={tr.photoAlt}
              width={576}
              height={576}
              fetchpriority="high"
              decoding="async"
              className="h-full w-full scale-[1.03] object-cover"
            />
          </div>
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-3 border-t border-rule md:mt-20">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col gap-2 py-6 ${i === 0 ? 'pr-3' : 'border-l border-rule px-3 sm:px-6'}`}
          >
            <dt className="order-2 text-sm text-muted">{s.label}</dt>
            <dd className="order-1 font-mono text-4xl font-medium tracking-tight sm:text-5xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
