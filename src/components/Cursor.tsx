import { useEffect, useRef, useState } from 'react'
import { gsap, hasFinePointer, prefersReducedMotion } from '../lib/motion'

/**
 * Two-part cursor: a precise dot plus a trailing ring. Elements with
 * `data-cursor="Label"` grow the ring and show the label. Only on fine pointers.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [enabled] = useState(() => hasFinePointer() && !prefersReducedMotion())

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return
    document.documentElement.classList.add('has-cursor')
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08, ease: 'power3' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.08, ease: 'power3' })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' })

    const move = (e: PointerEvent) => {
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor], a, button, input, [role="tab"]')
      const root = document.documentElement
      if (!target) {
        root.dataset.cursorState = ''
        setLabel('')
      } else if (target.dataset.cursor) {
        root.dataset.cursorState = 'label'
        setLabel(target.dataset.cursor)
      } else if (target.tagName === 'INPUT') {
        root.dataset.cursorState = 'text'
        setLabel('')
      } else {
        root.dataset.cursorState = 'link'
        setLabel('')
      }
    }
    const leave = () => (document.documentElement.dataset.cursorState = 'hidden')
    const down = () => document.documentElement.classList.add('cursor-down')
    const up = () => document.documentElement.classList.remove('cursor-down')
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <span>{label}</span>
      </div>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
