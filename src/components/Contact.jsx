import { useState } from 'react'
import { FiArrowUpRight, FiArrowRight, FiLoader } from 'react-icons/fi'
import Section from './Section'
import { site } from '../data/site'
import { useLang } from '../context/LangContext'
import { t } from '../i18n/translations'

const FORMSPREE_URL = 'https://formspree.io/f/mbdedlnr'

export default function Contact() {
  const { lang } = useLang()
  const tr = t[lang].contact
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | sent | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const locked = status === 'loading' || status === 'sent'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const links = [
    { href: site.linkedin, label: 'LinkedIn' },
    { href: site.github, label: 'GitHub' },
  ]

  return (
    <Section id="contacto" index="06" title={tr.title}>
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
        <div>
          <h3 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{tr.heading}</h3>
          <p className="mt-4 text-muted">{tr.text}</p>
          <a
            href={`mailto:${site.email}`}
            className="link mt-8 inline-block break-all text-lg font-medium sm:text-xl"
          >
            {site.email}
          </a>
          <ul className="mt-6 flex gap-6">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link inline-flex items-center gap-1 text-sm font-medium"
                >
                  {l.label}
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">
          <div className="grid gap-7 sm:grid-cols-2">
            <label className="block">
              <span className="label">{tr.name}</span>
              <input
                name="name"
                required
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                disabled={locked}
                className="field"
                placeholder={tr.namePh}
              />
            </label>
            <label className="block">
              <span className="label">{tr.email}</span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                disabled={locked}
                className="field"
                placeholder={tr.emailPh}
              />
            </label>
          </div>
          <label className="block">
            <span className="label">{tr.message}</span>
            <textarea
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              disabled={locked}
              className="field resize-none"
              placeholder={tr.messagePh}
            />
          </label>

          <div aria-live="polite">
            {status === 'error' && <p className="mb-4 text-sm text-accent">{tr.error}</p>}
            {status === 'sent' ? (
              <p className="text-sm font-medium">{tr.sent}</p>
            ) : (
              <button type="submit" disabled={locked} className="btn btn-solid disabled:cursor-not-allowed disabled:opacity-70">
                {status === 'loading' ? (
                  <>
                    <FiLoader aria-hidden="true" className="animate-spin" />
                    {tr.sending}
                  </>
                ) : (
                  <>
                    {tr.send}
                    <FiArrowRight aria-hidden="true" />
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </Section>
  )
}
