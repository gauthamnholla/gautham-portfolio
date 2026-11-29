import { useEffect, useLayoutEffect, useState } from 'react'
import { gsap, initSmoothScroll, prefersReducedMotion, ScrollTrigger } from './lib/motion'
import BootSequence from './components/BootSequence'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Lab from './components/Lab'
import Stack from './components/Stack'
import Experience from './components/Experience'
import Workbench from './components/Workbench'
import Contact from './components/Contact'
import Footer from './components/Footer'

const BOOT_KEY = 'gnh-booted'

export default function App() {
  const [booted, setBooted] = useState(() => {
    if (typeof window === 'undefined') return true
    return prefersReducedMotion() || sessionStorage.getItem(BOOT_KEY) === '1'
  })

  useEffect(() => initSmoothScroll(), [])

  useEffect(() => {
    if (!booted) return
    sessionStorage.setItem(BOOT_KEY, '1')
    document.documentElement.classList.add('is-ready')
  }, [booted])

  // Generic scroll reveals + parallax, shared by every section.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.set('[data-reveal]', { autoAlpha: 0, y: 36 })
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%',
        once: true,
        onEnter: (els) =>
          gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }),
      })

      gsap.utils.toArray<HTMLElement>('[data-speed]').forEach((el) => {
        const speed = parseFloat(el.dataset.speed || '0')
        gsap.to(el, {
          yPercent: speed * -100,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    })
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => ctx.revert()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      {!booted && <BootSequence onDone={() => setBooted(true)} />}
      <Cursor />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Lab />
        <Stack />
        <Experience />
        <Workbench />
        <Contact />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
