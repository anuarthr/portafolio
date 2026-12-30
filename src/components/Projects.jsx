import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi'
import Section from './Section'
import { projects } from '../data/projects'
import { useLang } from '../context/LangContext'
import { t } from '../i18n/translations'

// Cada imagen se sirve en dos anchos: src-640.webp (tarjeta) y src-1280.webp (pantallas x2 y visor).
const small = (src) => `${src}-640.webp`
const large = (src) => `${src}-1280.webp`
const altOf = (img, lang) => (lang === 'en' ? img.alt_en : img.alt)

const ctrl =
  'flex items-center justify-center bg-ink/80 text-paper transition-colors hover:bg-accent'

function Lightbox({ images, startIdx, onClose, tr, lang }) {
  const [idx, setIdx] = useState(startIdx)

  const prev = useCallback(() => setIdx((i) => (i - 1 + images.length) % images.length), [images.length])
  const next = useCallback(() => setIdx((i) => (i + 1) % images.length), [images.length])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, prev, next])

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={altOf(images[idx], lang)}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90"
      onClick={onClose}
    >
      <button onClick={onClose} className={`${ctrl} absolute right-4 top-4 h-10 w-10`} aria-label={tr.close} autoFocus>
        <FiX size={20} />
      </button>

      {images.length > 1 && (
        <span className="absolute left-4 top-6 font-mono text-sm text-white/70">
          {idx + 1} / {images.length}
        </span>
      )}

      <img
        src={large(images[idx].src)}
        alt={altOf(images[idx], lang)}
        decoding="async"
        className="max-h-[88vh] max-w-[92vw] object-contain"
        onClick={(e) => e.stopPropagation()}
      />

      {images.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); prev() }}
            className={`${ctrl} absolute left-4 top-1/2 h-11 w-11 -translate-y-1/2`}
            aria-label={tr.prev}
          >
            <FiChevronLeft size={22} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); next() }}
            className={`${ctrl} absolute right-4 top-1/2 h-11 w-11 -translate-y-1/2`}
            aria-label={tr.next}
          >
            <FiChevronRight size={22} />
          </button>
        </>
      )}
    </div>,
    document.body,
  )
}

function ProjectImage({ project, tr }) {
  const { lang } = useLang()
  const images = project.images ?? []
  const [idx, setIdx] = useState(0)
  const [lightbox, setLightbox] = useState(null)

  if (!images.length) return null

  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length)
  const next = () => setIdx((i) => (i + 1) % images.length)
  const img = images[idx]

  return (
    <figure>
      <button
        type="button"
        onClick={() => setLightbox(idx)}
        aria-label={tr.enlargeLabel}
        className="block aspect-video w-full cursor-zoom-in overflow-hidden border border-rule bg-panel"
      >
        <img
          src={small(img.src)}
          srcSet={`${small(img.src)} 640w, ${large(img.src)} 1280w`}
          sizes="(min-width: 1024px) 520px, (min-width: 768px) 60vw, calc(100vw - 48px)"
          alt={altOf(img, lang)}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </button>

      {images.length > 1 && (
        <figcaption className="mt-2 flex items-center justify-between font-mono text-xs text-muted">
          <span>
            {tr.shot} {idx + 1} / {images.length}
          </span>
          <span className="flex gap-1">
            <button type="button" onClick={prev} aria-label={tr.prev} className="p-1.5 hover:text-accent">
              <FiChevronLeft size={16} />
            </button>
            <button type="button" onClick={next} aria-label={tr.next} className="p-1.5 hover:text-accent">
              <FiChevronRight size={16} />
            </button>
          </span>
        </figcaption>
      )}

      {lightbox !== null && (
        <Lightbox images={images} startIdx={lightbox} onClose={() => setLightbox(null)} tr={tr} lang={lang} />
      )}
    </figure>
  )
}

function ExtLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1 text-sm font-medium">
      {children}
      <FiArrowUpRight aria-hidden="true" />
    </a>
  )
}

function ProjectLinks({ project, tr }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {project.demo && <ExtLink href={project.demo}>{tr.viewDemo}</ExtLink>}
      {project.docs && <ExtLink href={project.docs}>{tr.viewDocs}</ExtLink>}
      {project.github && (
        <ExtLink href={project.github}>{project.githubFrontend ? tr.backend : tr.viewCode}</ExtLink>
      )}
      {project.githubFrontend && <ExtLink href={project.githubFrontend}>{tr.frontend}</ExtLink>}
    </div>
  )
}

function FeaturedProject({ project, index, tr }) {
  const { lang } = useLang()
  const title = lang === 'en' ? project.title_en : project.title
  const description = lang === 'en' ? project.description_en : project.description

  return (
    <article className="grid gap-6 border-t border-rule pt-8 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-7">
        <ProjectImage project={project} tr={tr} />
      </div>
      <div className="lg:col-span-5">
        <p className="label">{String(index + 1).padStart(2, '0')}</p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
        <p className="mt-4 font-mono text-xs leading-relaxed text-muted">{project.tags.join(' · ')}</p>
        <div className="mt-5">
          <ProjectLinks project={project} tr={tr} />
        </div>
      </div>
    </article>
  )
}

function SmallProject({ project, tr }) {
  const { lang } = useLang()
  const title = lang === 'en' ? project.title_en : project.title
  const description = lang === 'en' ? project.description_en : project.description

  return (
    <li className="border-t border-rule py-6">
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      <p className="mt-3 font-mono text-xs leading-relaxed text-muted">{project.tags.join(' · ')}</p>
      {project.github && (
        <div className="mt-3">
          <ProjectLinks project={project} tr={tr} />
        </div>
      )}
    </li>
  )
}

export default function Projects() {
  const { lang } = useLang()
  const tr = t[lang].projects
  const featured = projects.filter((p) => p.featured)
  const other = projects.filter((p) => !p.featured)

  return (
    <Section id="proyectos" index="04" title={tr.title}>
      <div className="space-y-12">
        {featured.map((p, i) => (
          <FeaturedProject key={p.title} project={p} index={i} tr={tr} />
        ))}
      </div>

      {other.length > 0 && (
        <div className="mt-20">
          <h3 className="label mb-2">{tr.academicTitle}</h3>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {other.map((p) => (
              <SmallProject key={p.title} project={p} tr={tr} />
            ))}
          </ul>
        </div>
      )}
    </Section>
  )
}
