import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { projects, type Link, type Project } from '../data/content'
import { gsap, hasFinePointer, prefersReducedMotion, ScrollTrigger } from '../lib/motion'

function ProjectLink({ link, label, primary }: { link: Link; label: string; primary?: boolean }) {
  if (!link.href) {
    return (
      <span className="btn btn--small btn--placeholder" title="Placeholder — add this link in src/data/content.ts">
        {link.note ?? `${label} — to add`}
      </span>
    )
  }
  return (
    <a
      className={`btn btn--small ${primary ? 'btn--primary' : 'btn--ghost'}`}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="Open ↗"
    >
      {label} <span aria-hidden="true">↗</span>
    </a>
  )
}

function Visual({ p }: { p: Project }) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: React.PointerEvent) => {
    if (!hasFinePointer() || prefersReducedMotion() || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -6}deg`)
    ref.current.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`)
  }
  const reset = () => {
    ref.current?.style.setProperty('--rx', '0deg')
    ref.current?.style.setProperty('--ry', '0deg')
  }
  const v = p.visual
  return (
    <div className="pvis" ref={ref} onPointerMove={onMove} onPointerLeave={reset}>
      <div className="pvis__tilt">
        {v.kind === 'screens' && v.secondary && !v.phone && (
          <figure className="browser browser--back" aria-hidden="true">
            <div className="browser__bar"><span /><span /><span /></div>
            <img src={v.secondary} alt="" loading="lazy" decoding="async" width={1440} height={900} />
          </figure>
        )}
        <figure className="browser">
          <div className="browser__bar">
            <span /><span /><span />
            <em>{p.links.live?.href ? p.links.live.href.replace('https://', '') : `${p.client} · preview`}</em>
          </div>
          <img src={v.desktop} alt={v.desktopAlt} loading="lazy" decoding="async" width={1440} height={900} />
        </figure>
        {v.kind === 'screens' && v.phone && v.secondary && (
          <figure className="phone">
            <img src={v.secondary} alt={v.secondaryAlt ?? ''} loading="lazy" decoding="async" width={430} height={929} />
          </figure>
        )}
      </div>
      {p.visual.kind === 'screens' && p.id === 'attendance' && <p className="pvis__note mono">Screens show demo data</p>}
    </div>
  )
}

function Panel({ p }: { p: Project }) {
  return (
    <article className="proj" style={{ '--accent': p.accent } as CSSProperties} aria-labelledby={`p-${p.id}`}>
      <div className="proj__info">
        <div className="proj__top mono">
          <span className="proj__idx">{p.index}</span>
          <span className="proj__cat">{p.category}</span>
          <span className={`pill pill--${p.status.tone}`}>
            <i aria-hidden="true" />
            {p.status.label}
          </span>
        </div>
        <h3 id={`p-${p.id}`} className="proj__title">{p.title}</h3>
        <p className="proj__client mono">for {p.client}</p>
        <p className="proj__sum">{p.summary}</p>
        <div className="proj__problem">
          <span className="mono">problem</span>
          <p>{p.problem}</p>
        </div>
        <ul className="proj__feats">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <ul className="proj__stack mono" aria-label="Technology stack">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {p.highlight && (
          <p className="proj__hl">
            <strong>{p.highlight.value}</strong> {p.highlight.label}
            <small className="mono"> · {p.highlight.source}</small>
          </p>
        )}
        <div className="proj__links">
          {p.links.live && <ProjectLink link={p.links.live} label={p.category === 'Website' ? 'Visit website' : 'Live demo'} primary />}
          {p.links.manual && <ProjectLink link={p.links.manual} label="User manual" primary={!p.links.live} />}
          <ProjectLink link={p.links.github} label="GitHub" />
        </div>
      </div>
      <Visual p={p} />
    </article>
  )
}

export default function Projects() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const bar = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1100px) and (min-height: 680px)', () => {
      const el = track.current!
      const distance = () => el.scrollWidth - window.innerWidth
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          pin: true,
          scrub: 0.8,
          start: 'top top',
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
          snap: {
            // Settle on the intro, on each project, or on the outro.
            // Directional: any forward scroll settles on the next panel, any backward
            // scroll on the previous one. Never jumps past where the visitor scrolled.
            snapTo: (value: number, self?: ScrollTrigger) => {
              const d = distance()
              const points = Array.from(el.children).map((c) => Math.min(1, (c as HTMLElement).offsetLeft / d))
              const cur = self ? self.progress : value
              const eps = 0.002
              if (!self || self.direction > 0) return points.find((p) => p >= cur - eps) ?? 1
              return [...points].reverse().find((p) => p <= cur + eps) ?? 0
            },
            duration: { min: 0.25, max: 0.7 },
            delay: 0.08,
            ease: 'power2.inOut',
          },
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`
            // Active project = the panel whose centre is nearest the viewport centre.
            const x = -self.progress * distance()
            const mid = window.innerWidth / 2
            let best = 0
            let bestD = Infinity
            el.querySelectorAll<HTMLElement>('.proj').forEach((panel, i) => {
              const d = Math.abs(panel.offsetLeft + panel.offsetWidth / 2 + x - mid)
              if (d < bestD) {
                bestD = d
                best = i
              }
            })
            setActive(best)
          },
        },
      })
      // Each panel's visual drifts slightly against the track for depth.
      gsap.utils.toArray<HTMLElement>('.proj .pvis').forEach((v) => {
        gsap.fromTo(
          v,
          { xPercent: 5 },
          {
            xPercent: -5,
            ease: 'none',
            scrollTrigger: { trigger: v.closest('.proj'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
          },
        )
      })
      section.current?.classList.add('work--h')
      return () => section.current?.classList.remove('work--h')
    })
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => {
      mm.revert()
      window.removeEventListener('load', refresh)
    }
  }, [])

  // Clamp in case the project list changes while the page is open (hot reload).
  const current = projects[Math.min(active, projects.length - 1)]

  return (
    <section id="work" ref={section} className="work" aria-labelledby="work-title">
      <div className="work__track" ref={track}>
        <div className="work__intro">
          <div className="work__intro-main">
          <p className="shead__label mono">
            <span className="shead__num">§ 02</span>
            <span className="shead__rule" aria-hidden="true" />
            Selected builds
          </p>
          <h2 id="work-title" className="work__title">
            Things I’ve <em className="serif">shipped.</em>
          </h2>
          <p className="work__lede">
            Four real products for real businesses — from a first prompt to software people use at work. Built with
            AI-assisted development, tested, and deployed.
          </p>
          <p className="work__hint mono" aria-hidden="true">
            scroll <span>→</span>
          </p>
          </div>
          <ul className="work__index mono">
            {projects.map((p) => (
              <li key={p.id}>
                <span>{p.index}</span> {p.title.replace('Speed Falcon ', '').replace('Wider Universal ', 'Wider · ')}
              </li>
            ))}
          </ul>
        </div>
        {projects.map((p) => (
          <Panel key={p.id} p={p} />
        ))}
        <div className="work__outro">
          <p className="mono">// more in the lab</p>
          <p className="work__outro-big">
            Next build <em className="serif">loading…</em>
          </p>
          <a className="btn btn--ghost" href="https://github.com/gauthamnholla" target="_blank" rel="noopener noreferrer">
            See GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="work__hud mono" aria-hidden="true">
        <span>
          {current.index} <i>/ 0{projects.length}</i>
        </span>
        <span className="work__bar">
          <span ref={bar} />
        </span>
        <span className="work__hud-name">{current.title}</span>
      </div>
    </section>
  )
}
