import { useEffect, useRef, useState } from 'react'
import { site } from '../data/content'
import { hasFinePointer, prefersReducedMotion } from '../lib/motion'
import SignalField from './SignalField'
import { go } from './Nav'

function useTypewriter(lines: string[]) {
  const [text, setText] = useState(prefersReducedMotion() ? lines[0] : '')
  useEffect(() => {
    if (prefersReducedMotion()) return
    let line = 0
    let char = 0
    let deleting = false
    let t = 0
    const tick = () => {
      const full = lines[line]
      if (!deleting) {
        char++
        setText(full.slice(0, char))
        if (char === full.length) {
          deleting = true
          t = window.setTimeout(tick, 2100)
          return
        }
        t = window.setTimeout(tick, 42 + Math.random() * 40)
      } else {
        char--
        setText(full.slice(0, char))
        if (char === 0) {
          deleting = false
          line = (line + 1) % lines.length
          t = window.setTimeout(tick, 380)
          return
        }
        t = window.setTimeout(tick, 22)
      }
    }
    t = window.setTimeout(tick, 1400)
    return () => clearTimeout(t)
  }, [lines])
  return text
}

const FRAGMENTS = [
  { cls: 'frag--a', depth: 18, body: <><b className="ok">✓</b> firebase deploy <span>--only hosting</span></> },
  { cls: 'frag--b', depth: -26, body: <><span className="k">prompt</span> → component → <span className="ok">ship</span></> },
  { cls: 'frag--c', depth: 12, body: <><span className="dim">ping</span> 10.0.0.1 · <b className="ok">0% loss</b></> },
  { cls: 'frag--d', depth: -14, body: <><span className="k">claude</span> › refactor export.ts</> },
]

export default function Hero() {
  const typed = useTypewriter(site.rotating)
  const stage = useRef<HTMLDivElement>(null)

  // Pointer parallax for the floating fragments.
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return
    const el = stage.current
    if (!el) return
    const move = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5
      const y = e.clientY / window.innerHeight - 0.5
      el.style.setProperty('--px', x.toFixed(3))
      el.style.setProperty('--py', y.toFixed(3))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <SignalField />
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__stage" ref={stage}>
        {FRAGMENTS.map((f) => (
          <div key={f.cls} className={`frag ${f.cls}`} style={{ ['--d' as string]: f.depth }} aria-hidden="true">
            {f.body}
          </div>
        ))}
      </div>

      <div className="hero__inner wrap">
        <p className="hero__meta mono">
          <span>GNH / BUILD-LOG</span>
          <span className="hide-sm">v2026.11</span>
          <span>24.71° N · 46.67° E</span>
        </p>

        <h1 id="hero-title" className="hero__title">
          <span className="line"><span>Building</span> <span>ideas</span></span>
          <span className="line"><span>into</span> <em className="serif">digital</em> <span>reality.</span></span>
        </h1>

        <div className="hero__grid">
          <div className="hero__copy">
            <p className="hero__typed mono" aria-live="off">
              <span className="prompt">&gt;</span> {typed}
              <i className="caret" aria-hidden="true" />
            </p>
            <span className="sr-only">{site.rotating.join(' ')}</span>
            <p className="hero__sub">{site.subtitle}</p>
            <div className="hero__ctas">
              <a href="#work" className="btn btn--primary" onClick={(e) => go(e, 'work')} data-cursor="Go">
                View my projects <span aria-hidden="true">→</span>
              </a>
              <a href="#contact" className="btn btn--ghost" onClick={(e) => go(e, 'contact')}>
                Let’s connect
              </a>
              <a href={site.resume} className="btn btn--link" download>
                Download resume <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <aside className="idcard glass" aria-label="Profile summary">
            <div className="idcard__top">
              <span className="idcard__avatar" aria-hidden="true">GNH</span>
              <div>
                <p className="idcard__name">{site.name}</p>
                <p className="idcard__role">{site.title}</p>
              </div>
            </div>
            <dl className="idcard__rows mono">
              <div><dt>loc</dt><dd>{site.location}</dd></div>
              <div><dt>mode</dt><dd>{site.roles.join(' · ')}</dd></div>
              <div><dt>status</dt><dd className="live"><i aria-hidden="true" />{site.availability}</dd></div>
            </dl>
          </aside>
        </div>
      </div>

      <a href="#about" className="scrollcue" onClick={(e) => go(e, 'about')} aria-label="Scroll to about section">
        <span className="scrollcue__track"><span /></span>
        <span className="mono">scroll to compile</span>
      </a>
    </section>
  )
}
