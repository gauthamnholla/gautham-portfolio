import { useState } from 'react'
import { skillGroups } from '../data/content'
import SectionHead from './SectionHead'

/** Tech stack as a mechanical keyboard: filter by group, keys "press" on hover. */
export default function Stack() {
  const [group, setGroup] = useState<string>('all')
  const [last, setLast] = useState<string>('')
  const total = skillGroups.reduce((n, g) => n + g.skills.length, 0)

  return (
    <section id="stack" className="section stack" aria-labelledby="stack-title">
      <div className="wrap">
        <SectionHead
          num="03"
          label="Tech stack"
          id="stack-title"
          title={<>The <em className="serif">keyboard</em> I build with.</>}
          aside={<p>From racking a switch to shipping a Firebase app — one toolkit, {total} keys deep.</p>}
        />

        <div className="kb-tabs" role="tablist" aria-label="Filter skills by category" data-reveal>
          {[{ id: 'all', name: 'All' }, ...skillGroups].map((g) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={group === g.id}
              className={group === g.id ? 'is-on' : ''}
              onClick={() => setGroup(g.id)}
            >
              {g.name}
              <small>{g.id === 'all' ? total : skillGroups.find((s) => s.id === g.id)!.skills.length}</small>
            </button>
          ))}
        </div>

        <div className="kb" data-reveal>
          <div className="kb__screen mono" aria-live="polite">
            <span className="t-dim">last key ›</span> {last || 'hover or tap a key'}
            <i className="caret" aria-hidden="true" />
          </div>
          {skillGroups.map((g) => (
            <div key={g.id} className={`kb__row ${group !== 'all' && group !== g.id ? 'is-dim' : ''}`} data-group={g.id}>
              <p className="kb__label mono">{g.name}</p>
              <ul>
                {g.skills.map((s) => (
                  <li key={s.name}>
                    <button
                      type="button"
                      className="key"
                      onPointerEnter={() => setLast(s.name)}
                      onFocus={() => setLast(s.name)}
                      onClick={() => setLast(s.name)}
                      tabIndex={group !== 'all' && group !== g.id ? -1 : 0}
                    >
                      <span className="key__cap">
                        <span className="key__glyph mono" aria-hidden="true">{s.glyph}</span>
                        <span className="key__name">{s.name}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
