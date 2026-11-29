import { useEffect, useState } from 'react'
import { projects, site, workbench } from '../data/content'
import SectionHead from './SectionHead'

function useRiyadhTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { timeZone: site.timezone, hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = window.setInterval(() => setT(fmt()), 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

/** A small live "dashboard" of what is on the desk right now. */
export default function Workbench() {
  const time = useRiyadhTime()
  const live = projects.filter((p) => p.status.tone === 'live' || p.status.tone === 'ongoing').length

  return (
    <section id="workbench" className="section bench" aria-labelledby="bench-title">
      <div className="wrap">
        <SectionHead num="05" label="Workbench" id="bench-title" title={<>On the desk <em className="serif">right now.</em></>} />
        <div className="bench__grid">
          <article className="tile tile--build glass" data-reveal>
            <h3 className="tile__label mono">things_i’m_building/</h3>
            <ul className="build-list">
              {workbench.building.map((b) => (
                <li key={b.name}>
                  <span className="build-list__dot" aria-hidden="true" />
                  <div>
                    <b>{b.name}</b>
                    <span>{b.note}</span>
                  </div>
                  <span className="build-list__bar" aria-hidden="true">
                    <span />
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article className="tile tile--explore glass" data-reveal>
            <h3 className="tile__label mono">currently_exploring/</h3>
            <ul className="explore-list">
              {workbench.exploring.map((x, i) => (
                <li key={x}>
                  <span className="mono">0{i + 1}</span>
                  {x}
                </li>
              ))}
            </ul>
          </article>

          <article className="tile tile--clock glass" data-reveal>
            <h3 className="tile__label mono">riyadh.local_time</h3>
            <p className="clock mono" aria-live="off">{time}</p>
            <p className="tile__foot">AST · UTC+3</p>
          </article>

          <article className="tile tile--stat glass" data-reveal>
            <h3 className="tile__label mono">deployed.products</h3>
            <p className="big-num">0{live}</p>
            <p className="tile__foot">web apps &amp; sites deployed to production</p>
          </article>

          <article className="tile tile--status glass" data-reveal>
            <h3 className="tile__label mono">status</h3>
            <p className="status-line">
              <i aria-hidden="true" /> {site.availability}
            </p>
            <p className="tile__foot">IT support · web &amp; internal tools · automation</p>
          </article>
        </div>
      </div>
    </section>
  )
}
