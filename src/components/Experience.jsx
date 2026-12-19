import Section from './Section'
import { experiences } from '../data/experience'
import { useLang } from '../context/LangContext'
import { t } from '../i18n/translations'

function ExperienceItem({ exp }) {
  const { lang } = useLang()
  const en = lang === 'en'
  const role = en ? exp.role_en : exp.role
  const period = en ? exp.period_en : exp.period
  const location = en ? exp.location_en : exp.location
  const summary = en ? exp.summary_en : exp.summary
  const highlights = en ? exp.highlights_en : exp.highlights
  const name = exp.app ?? exp.company

  return (
    <article className="grid gap-4 border-t border-rule pt-6 first:border-t-0 first:pt-0 sm:grid-cols-[13rem_1fr] sm:gap-8">
      <div className="font-mono text-sm text-muted">
        {/* Un periodo por línea: varios periodos en una sola no caben en la columna y pisan el cargo. */}
        {period.split(' · ').map((p) => (
          <p key={p} className="whitespace-nowrap">
            {p}
          </p>
        ))}
        <p className="mt-1">{location}</p>
      </div>

      <div>
        <h3 className="text-xl font-semibold tracking-tight">{role}</h3>
        <p className="mt-1 text-muted">
          <span className="font-medium text-ink">{name}</span>
          {exp.app && <> · {exp.company}</>}
        </p>
        <p className="mt-4 leading-relaxed text-muted">{summary}</p>

        <ul className="mt-6 space-y-3">
          {highlights.map((h, i) => (
            <li key={i} className="grid grid-cols-[1.25rem_1fr] leading-relaxed">
              <span aria-hidden="true" className="mt-[0.7em] h-px w-2.5 bg-accent" />
              {h}
            </li>
          ))}
        </ul>

        <p className="mt-6 font-mono text-xs leading-relaxed text-muted">{exp.tags.join(' · ')}</p>
      </div>
    </article>
  )
}

export default function Experience() {
  const { lang } = useLang()

  return (
    <Section id="experiencia" index="03" title={t[lang].experience.title}>
      <div className="space-y-12">
        {experiences.map((exp) => (
          <ExperienceItem key={exp.company + exp.role} exp={exp} />
        ))}
      </div>
    </Section>
  )
}
