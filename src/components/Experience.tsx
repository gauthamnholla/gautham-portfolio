import { useLayoutEffect, useRef } from 'react'
import { experience } from '../data/content'
import { gsap, prefersReducedMotion } from '../lib/motion'
import SectionHead from './SectionHead'

export default function Experience() {
  const list = useRef<HTMLOListElement>(null)

  // The timeline spine draws itself as you scroll; each node lights up when reached.
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !list.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.tl__fill',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list.current, start: 'top 65%', end: 'bottom 65%', scrub: true } },
      )
      gsap.utils.toArray<HTMLElement>('.tl__item').forEach((item) => {
        gsap.from(item.querySelector('.tl__card'), {
          x: 40,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 80%', once: true },
        })
        gsap.to(item, {
          scrollTrigger: { trigger: item, start: 'top 65%', toggleClass: 'is-lit' },
        })
      })
    }, list)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" className="section exp" aria-labelledby="exp-title">
      <div className="wrap">
        <SectionHead
          num="04"
          label="Experience"
          id="exp-title"
          title={<>From the server room <em className="serif">to the</em> shipping room.</>}
        />
        <ol className="tl" ref={list}>
          <span className="tl__spine" aria-hidden="true">
            <span className="tl__fill" />
          </span>
          {experience.map((r) => (
            <li key={r.company + r.role} className={`tl__item ${r.current ? 'is-current' : ''}`}>
              <div className="tl__when">
                <span className="tl__year">{r.start}</span>
                <span className="mono">{r.period}</span>
              </div>
              <span className="tl__node" aria-hidden="true" />
              <div className="tl__card glass">
                <div className="tl__head">
                  <div>
                    <h3>{r.role}</h3>
                    <p className="tl__co">
                      {r.company} <span>· {r.location}</span>
                    </p>
                  </div>
                  {r.current && <span className="pill pill--live"><i aria-hidden="true" />Current</span>}
                </div>
                <p className="tl__period mono">{r.period}</p>
                <ul className="tl__points">
                  {r.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <ul className="tags tags--small">
                  {r.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
