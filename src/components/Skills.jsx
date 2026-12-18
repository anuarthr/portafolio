import Section from './Section'
import { skillCategories } from '../data/skills'
import { useLang } from '../context/LangContext'
import { t } from '../i18n/translations'

const label = (skill, lang) => (typeof skill === 'string' ? skill : skill[lang])

export default function Skills() {
  const { lang } = useLang()

  return (
    <Section id="skills" index="05" title={t[lang].skills.title}>
      <dl>
        {skillCategories.map((cat) => (
          <div
            key={cat.en}
            className="grid gap-1 border-t border-rule py-4 first:border-t-0 first:pt-0 sm:grid-cols-[12rem_1fr] sm:gap-8"
          >
            <dt className="font-medium">{cat[lang]}</dt>
            <dd className="leading-relaxed text-muted">
              {cat.skills.map((s) => label(s, lang)).join(', ')}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
