import { FiArrowDown } from 'react-icons/fi'
import Section from './Section'
import { caseStudy } from '../data/caseStudy'
import { useLang } from '../context/LangContext'
import { t } from '../i18n/translations'

function Node({ children, accent = false, className = '' }) {
  return (
    <div
      className={`flex items-center justify-center border px-2 py-2.5 text-center text-xs leading-snug sm:text-sm lg:px-3 lg:py-3 ${
        accent ? 'border-accent bg-paper font-medium text-accent' : 'border-rule bg-paper text-ink'
      } ${className}`}
    >
      {children}
    </div>
  )
}

// Flecha hacia abajo, con una etiqueta opcional debajo.
function Down({ label }) {
  return (
    <div className="flex flex-col items-center gap-1 py-2">
      <FiArrowDown className="text-base text-faint" />
      {label && (
        <span className="text-center font-mono text-[10px] leading-tight text-accent sm:text-[11px]">
          {label}
        </span>
      )}
    </div>
  )
}

// Fila de flechas alineada con la fila de nodos de arriba. null deja la celda vacía.
// 'tall' iguala la altura de las dos columnas cuando se ven lado a lado (md en adelante).
function Arrows({ cols, cells, tall = false }) {
  return (
    <div className={`grid items-start gap-2 sm:gap-3 ${cols} ${tall ? 'md:min-h-[4.25rem]' : ''}`}>
      {cells.map((c, i) => (c === null ? <span key={i} /> : <Down key={i} label={c || undefined} />))}
    </div>
  )
}

function Note({ children }) {
  return <p className="mt-2 text-center text-xs text-muted">{children}</p>
}

function Column({ heading, children }) {
  return (
    <div>
      <p className="label mb-4 text-center">{heading}</p>
      {children}
    </div>
  )
}

function Diagram({ d }) {
  return (
    <figure className="border border-rule bg-panel p-5 sm:p-8">
      {/* El esquema es visual; su equivalente en texto está en el figcaption. */}
      <div aria-hidden="true" className="grid gap-10 md:grid-cols-2 md:gap-12">
        <Column heading={d.before}>
          {/* La app móvil solo usaba la web; el panel de entidades era una aplicación aparte. */}
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <Node className="h-full">{d.mobile}</Node>
            <span />
          </div>
          <Arrows cols="grid-cols-2" cells={['', null]} tall />
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <Node className="h-full">{d.legacyWeb}</Node>
            <Node className="h-full">{d.legacyPanel}</Node>
          </div>
          <Note>{d.legacyNote}</Note>
          <Arrows cols="grid-cols-2" cells={['', '']} />
          <Node>{d.database}</Node>
        </Column>

        <Column heading={d.after}>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <Node className="h-full">{d.mobile}</Node>
            <Node className="h-full">{d.web}</Node>
            <Node className="h-full">{d.panel}</Node>
          </div>
          <Arrows cols="grid-cols-3" cells={[d.unchanged, '', '']} tall />
          <Node accent>{d.service}</Node>
          <Note>{d.serviceNote}</Note>
          <Arrows cols="grid-cols-1" cells={['']} />
          <Node>{d.database}</Node>
        </Column>
      </div>
      <figcaption className="mt-6 text-center text-xs text-muted">
        {d.caption}
        <span className="sr-only"> {d.description}</span>
      </figcaption>
    </figure>
  )
}

export default function CaseStudy() {
  const { lang } = useLang()
  const c = caseStudy[lang]

  return (
    <Section id="caso-quejate" index="02" title={t[lang].caseStudy.title}>
      <p className="label">{c.kicker}</p>
      <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{c.title}</h3>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{c.lead}</p>

      <dl className="mt-12 grid grid-cols-2 gap-y-8 border-t border-rule pt-8 md:grid-cols-4">
        {c.stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-1 pr-4">
            <dt className="order-2 text-sm text-muted">{s.label}</dt>
            <dd className="order-1 font-mono text-3xl font-medium tracking-tight sm:text-4xl">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12">
        <Diagram d={c.diagram} />
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {c.blocks.map((b, i) => (
          <div key={b.title} className="border-t border-ink pt-4">
            <p className="label">{String(i + 1).padStart(2, '0')}</p>
            <h4 className="mt-2 text-lg font-semibold">{b.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted">{b.text}</p>
          </div>
        ))}
      </div>

      <aside className="mt-12 border-l-2 border-accent pl-6">
        <h4 className="text-lg font-semibold">{c.ai.title}</h4>
        <p className="mt-2 max-w-3xl leading-relaxed text-muted">{c.ai.text}</p>
      </aside>
    </Section>
  )
}
