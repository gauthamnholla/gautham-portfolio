import { site } from '../data/content'
import { go } from './Nav'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p className="footer__big" aria-hidden="true">
          Gautham<span>.</span>
        </p>
        <div className="footer__row">
          <p>
            © {new Date().getFullYear()} {site.name} · Designed and built in Riyadh, one commit at a time.
            <span className="footer__exit mono">
              <b>$</b> exit 0 <i>— thanks for scrolling all the way down</i>
            </span>
          </p>
          <nav aria-label="Footer" className="footer__links">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={`mailto:${site.email}`}>Email</a>
            <a href="#top" onClick={(e) => go(e, 'top')}>
              Back to top ↑
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
