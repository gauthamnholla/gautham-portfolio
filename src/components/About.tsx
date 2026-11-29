import { useLayoutEffect, useRef } from 'react'
import { about, site } from '../data/content'
import { gsap, prefersReducedMotion } from '../lib/motion'
import SectionHead from './SectionHead'
import Terminal from './Terminal'

export default function About() {
  const quote = useRef<HTMLParagraphElement>(null)

  // Words light up one by one as the statement scrolls through the viewport.
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !quote.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.statement__w',
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: { trigger: quote.current, start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      )
    }, quote)
    return () => ctx.revert()
  }, [])

  const words = site.philosophy.split(' ')
  const accent = new Set(['ideas', 'working', 'digital', 'products.', 'AI-assisted', 'real-world'])

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap">
        <SectionHead num="01" label="About" id="about-title" title={<>Infrastructure by day. <em className="serif">Products</em> by design.</>} />

        <p className="statement" ref={quote}>
          <span className="statement__mark" aria-hidden="true">“</span>
          {words.map((w, i) => (
            <span key={i} className={`statement__w ${accent.has(w) ? 'is-accent' : ''}`}>
              {w}{' '}
            </span>
          ))}
        </p>

        <div className="about__grid">
          <div className="about__copy">
            <p data-reveal>{about.profile}</p>
            <p data-reveal>{about.interest}</p>

            <ul className="facts" data-reveal>
              {about.facts.map((f) => (
                <li key={f.label}>
                  <strong>{f.value}</strong>
                  <span>{f.label}</span>
                </li>
              ))}
            </ul>

            <div className="spec" data-reveal>
              <h3 className="mono">focus.areas</h3>
              <ul className="tags">
                {about.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about__side">
            <div data-reveal>
              <Terminal />
            </div>
            <dl className="spec-list" data-reveal>
              <div>
                <dt className="mono">education</dt>
                <dd>
                  {about.education.map((e) => (
                    <p key={e.degree}>
                      <b>{e.degree}</b>
                      <span>
                        {e.school} · {e.years}
                      </span>
                    </p>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="mono">certifications</dt>
                <dd>
                  {about.certifications.map((c) => (
                    <p key={c}>{c}</p>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="mono">languages</dt>
                <dd>
                  <p>{about.languages}</p>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
