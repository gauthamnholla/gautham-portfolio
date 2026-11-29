import { useEffect, useState } from 'react'
import { stopScroll } from '../lib/motion'

const LINES: { cmd?: string; out: string; tone?: 'ok' | 'dim' }[] = [
  { cmd: 'whoami', out: 'gautham-n-holla · riyadh, ksa' },
  { cmd: 'roles --list', out: 'it-specialist  vibe-coder  ai-builder  web-dev', tone: 'dim' },
  { cmd: 'build portfolio --env=production', out: '✓ compiled 4 projects · 4 roles · 0 errors', tone: 'ok' },
]

/** First-visit terminal intro. Skippable with any key or click; never shown with reduced motion. */
export default function BootSequence({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    stopScroll(true)
    const timers = LINES.map((_, i) => window.setTimeout(() => setStep(i + 1), 380 + i * 520))
    const exit = window.setTimeout(() => setLeaving(true), 380 + LINES.length * 520 + 350)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(exit)
    }
  }, [])

  useEffect(() => {
    const skip = () => setLeaving(true)
    window.addEventListener('keydown', skip)
    window.addEventListener('pointerdown', skip)
    return () => {
      window.removeEventListener('keydown', skip)
      window.removeEventListener('pointerdown', skip)
    }
  }, [])

  useEffect(() => {
    if (!leaving) return
    const t = window.setTimeout(() => {
      stopScroll(false)
      onDone()
    }, 750)
    return () => clearTimeout(t)
  }, [leaving, onDone])

  return (
    <div className={`boot ${leaving ? 'boot--out' : ''}`} role="status" aria-label="Loading portfolio">
      <div className="boot__win">
        <div className="boot__bar">
          <span /> <span /> <span />
          <em>gnh@riyadh: ~/portfolio</em>
        </div>
        <div className="boot__body">
          {LINES.slice(0, step).map((l, i) => (
            <div key={i} className="boot__line">
              <div>
                <b>$</b> {l.cmd}
              </div>
              <div className={`boot__out boot__out--${l.tone ?? 'base'}`}>{l.out}</div>
            </div>
          ))}
          {step < LINES.length && (
            <div className="boot__line">
              <b>$</b> <i className="caret" />
            </div>
          )}
        </div>
      </div>
      <div className="boot__meter">
        <span style={{ transform: `scaleX(${step / LINES.length})` }} />
      </div>
      <p className="boot__skip">press any key to skip</p>
    </div>
  )
}
