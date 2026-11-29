import { useState } from 'react'
import { site } from '../data/content'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  const channels: { k: string; v: string; href?: string; cta: string; ext?: boolean }[] = [
    { k: 'email', v: 'Send a message', href: `mailto:${site.email}`, cta: 'Email me' },
    { k: 'linkedin', v: 'in/gauthamnholla', href: site.linkedin, cta: 'Connect on LinkedIn', ext: true },
    { k: 'github', v: 'gauthamnholla', href: site.github, cta: 'GitHub', ext: true },
    { k: 'based in', v: site.location, cta: site.workStatus },
  ]

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact__glow" aria-hidden="true" />
      <div className="wrap">
        <p className="shead__label mono" data-reveal>
          <span className="shead__num">§ 06</span>
          <span className="shead__rule" aria-hidden="true" />
          Contact
        </p>
        <h2 id="contact-title" className="contact__title" data-reveal>
          Got an idea? <br />
          Let’s make it <em className="serif">real.</em>
        </h2>

        <div className="contact__mail" data-reveal>
          <a href={`mailto:${site.email}`} className="contact__email" data-cursor="Write">
            {site.email}
          </a>
          <button type="button" className="btn btn--small btn--ghost" onClick={copy} aria-live="polite">
            {copied ? 'Copied ✓' : 'Copy email'}
          </button>
        </div>

        <ul className="channels">
          {channels.map((c) => (
            <li key={c.k} data-reveal>
              {c.href ? (
                <a href={c.href} {...(c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="channel glass">
                  <span className="mono channel__k">{c.k}</span>
                  <span className="channel__v">{c.v}</span>
                  <span className="channel__cta">
                    {c.cta} <span aria-hidden="true">{c.ext ? '↗' : '→'}</span>
                  </span>
                </a>
              ) : (
                <div className="channel channel--info glass">
                  <span className="mono channel__k">{c.k}</span>
                  <span className="channel__v">{c.v}</span>
                  <span className="channel__cta channel__cta--info">
                    <i aria-hidden="true" /> {c.cta}
                  </span>
                </div>
              )}
            </li>
          ))}
          <li data-reveal>
            <a href={site.resume} download className="channel channel--resume">
              <span className="mono channel__k">resume.pdf</span>
              <span className="channel__v">Download resume</span>
              <span className="channel__cta">
                PDF · 1 page <span aria-hidden="true">↓</span>
              </span>
            </a>
          </li>
        </ul>

        <p className="contact__loc mono" data-reveal>
          {site.name} · {site.location} · {site.availability.toLowerCase()}
        </p>
      </div>
    </section>
  )
}
