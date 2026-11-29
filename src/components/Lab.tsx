import { lab } from '../data/content'

/** Small public side projects: proof of tinkering beyond client work. */
export default function Lab() {
  return (
    <section id="lab" className="lab" aria-labelledby="lab-title">
      <div className="wrap">
        <div className="lab__head" data-reveal>
          <p className="mono lab__kicker">// from the lab</p>
          <h2 id="lab-title" className="lab__title">
            Side builds &amp; <em className="serif">experiments.</em>
          </h2>
          <a className="btn btn--small btn--ghost" href="https://github.com/gauthamnholla" target="_blank" rel="noopener noreferrer">
            All repos on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
        <ul className="lab__grid">
          {lab.map((x, i) => (
            <li key={x.name} className="labcard glass" data-reveal>
              <span className="mono labcard__n">exp_0{i + 1}</span>
              <h3>{x.name}</h3>
              <p>{x.note}</p>
              <ul className="tags tags--small">
                {x.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="labcard__links">
                {x.live && (
                  <a href={x.live} target="_blank" rel="noopener noreferrer" data-cursor="Try ↗">
                    Live demo ↗
                  </a>
                )}
                <a href={x.github} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
