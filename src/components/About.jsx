import Section from './Section'
import { site } from '../data/site'
import { useLang } from '../context/LangContext'
import { t } from '../i18n/translations'

export default function About() {
  const { lang } = useLang()
  const tr = t[lang].about
  const data = site[lang]
  const edu = data.education

  return (
    <Section id="sobre-mi" index="01" title={tr.title}>
      <p className="max-w-3xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{data.about}</p>
      <p className="mt-6 max-w-3xl leading-relaxed text-muted">{tr.secondary}</p>

      <dl className="mt-14 grid gap-10 border-t border-rule pt-8 sm:grid-cols-2">
        <div>
          <dt className="label">{tr.education}</dt>
          <dd className="mt-3 space-y-1">
            <p className="font-medium">{edu.degree}</p>
            <p className="text-muted">{edu.school}</p>
            <p className="font-mono text-sm text-muted">{edu.period}</p>
            <p className="text-muted">{edu.note}</p>
          </dd>
        </div>
        <div>
          <dt className="label">{tr.nowLabel}</dt>
          <dd className="mt-3 text-muted">{tr.now}</dd>
        </div>
      </dl>
    </Section>
  )
}
