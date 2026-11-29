import { useEffect, useRef, useState } from 'react'
import { site } from '../data/content'
import { scrollToTarget, stopScroll } from '../lib/motion'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

// Page order. 'lab' counts as Work; 'workbench' has no nav link, so it clears the highlight.
const SECTIONS = ['top', 'about', 'work', 'lab', 'stack', 'experience', 'workbench', 'contact']

export function go(e: React.MouseEvent, id: string) {
  e.preventDefault()
  scrollToTarget(`#${id}`)
  history.replaceState(null, '', `#${id}`)
}

export default function Nav() {
  const bar = useRef<HTMLSpanElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const p = max > 0 ? window.scrollY / max : 0
        if (bar.current) bar.current.style.transform = `scaleX(${p})`
        setScrolled(window.scrollY > 40)
        // Active link = last section whose top has passed the middle of the viewport.
        // Measured from document position so it also works inside the pinned project rail.
        const line = window.scrollY + window.innerHeight * 0.45
        let current = ''
        for (const id of SECTIONS) {
          const el = document.getElementById(id)
          if (!el) continue
          const box = el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el
          if (box.getBoundingClientRect().top + window.scrollY <= line) current = id
        }
        setActive(current === 'lab' ? 'work' : current)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    stopScroll(open)
    document.documentElement.classList.toggle('menu-open', open)
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <span className="nav__progress" aria-hidden="true">
        <span ref={bar} />
      </span>
      <div className="nav__inner">
        <a href="#top" className="nav__brand" onClick={(e) => go(e, 'top')} aria-label="Gautham N Holla — back to top">
          <span className="nav__mark" aria-hidden="true">
            <i>›</i>_
          </span>
          <span className="nav__name">
            Gautham <em>N</em> Holla
          </span>
        </a>
        <nav aria-label="Primary" className="nav__links">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => go(e, l.id)}
              className={active === l.id ? 'is-active' : ''}
              aria-current={active === l.id ? 'true' : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav__end">
          <span className="nav__status">
            <i aria-hidden="true" /> Available
          </span>
          <a className="btn btn--small btn--ghost" href={site.resume} download>
            Resume <span aria-hidden="true">↓</span>
          </a>
          <button
            className={`nav__burger ${open ? 'is-open' : ''}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`menu ${open ? 'menu--open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              style={{ transitionDelay: `${0.05 * i + 0.1}s` }}
              onClick={(e) => {
                // Resume smooth scrolling before scrolling; the menu had paused it.
                stopScroll(false)
                document.documentElement.classList.remove('menu-open')
                setOpen(false)
                go(e, l.id)
              }}
            >
              <small>0{i + 1}</small>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.resume} download>
            Download resume ↓
          </a>
        </div>
      </div>
    </header>
  )
}
