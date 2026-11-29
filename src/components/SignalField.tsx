import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/**
 * Hero background: a dot grid that reacts to the pointer and carries a slow
 * diagonal "signal" wave — like data moving through a network. Canvas 2D,
 * paused when off-screen, static when reduced motion is requested.
 */
export default function SignalField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = prefersReducedMotion()
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 }
    let w = 0
    let h = 0
    let gap = 30
    let raf = 0
    let visible = true
    let start = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      gap = w < 640 ? 24 : 30
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduced) draw(0)
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      pointer.x += (pointer.tx - pointer.x) * 0.12
      pointer.y += (pointer.ty - pointer.y) * 0.12
      const wave = ((t / 5200) % 1) * (w + h) * 1.4 - h * 0.4
      const cols = Math.ceil(w / gap) + 1
      const rows = Math.ceil(h / gap) + 1
      const ox = (w - (cols - 1) * gap) / 2
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          let x = ox + i * gap
          let y = j * gap + 12
          // radial falloff so the grid fades toward the edges
          const fx = Math.abs(x / w - 0.5) * 2
          const fy = Math.abs(y / h - 0.45) * 2
          const edge = Math.max(0, 1 - Math.max(fx * 0.9, fy * 1.1) ** 3)
          let a = 0.07 + 0.1 * edge
          let r = 1
          let lime = 0
          const dx = x - pointer.x
          const dy = y - pointer.y
          const d = Math.hypot(dx, dy)
          if (d < 170) {
            const k = 1 - d / 170
            x += (dx / (d || 1)) * k * 10
            y += (dy / (d || 1)) * k * 10
            a += k * 0.6
            r += k * 1.1
            lime = k
          }
          if (!reduced) {
            const band = Math.abs(x + y - wave)
            if (band < 70) {
              const k = (1 - band / 70) * edge
              a += k * 0.35
              lime = Math.max(lime, k * 0.8)
            }
          }
          ctx.fillStyle =
            lime > 0.05
              ? `rgba(${200 + (236 - 200) * (1 - lime)}, ${255 - 20 * (1 - lime)}, ${62 + 170 * (1 - lime)}, ${Math.min(a, 0.95)})`
              : `rgba(236, 235, 230, ${a})`
          ctx.beginPath()
          ctx.arc(x, y, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const loop = (now: number) => {
      if (visible) draw(now - start)
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      pointer.tx = e.clientX - r.left
      pointer.ty = e.clientY - r.top
      if (pointer.x < -1000) {
        pointer.x = pointer.tx
        pointer.y = pointer.ty
      }
    }
    const onLeave = () => {
      pointer.tx = -9999
      pointer.ty = -9999
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting))
    io.observe(canvas)
    if (!reduced) {
      start = performance.now()
      raf = requestAnimationFrame(loop)
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerleave', onLeave)
    }
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className="signal" aria-hidden="true" />
}
