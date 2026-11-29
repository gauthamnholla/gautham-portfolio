import { useEffect, useRef, useState, type ReactNode } from 'react'
import { projects, site, skillGroups } from '../data/content'
import { scrollToTarget } from '../lib/motion'

type Entry = { cmd: string; out: ReactNode }

const HELP = (
  <>
    <span className="t-dim">available commands</span>
    {'\n'}
    {[
      ['about', 'who is this'],
      ['projects', 'list shipped builds'],
      ['stack', 'tools of the trade'],
      ['contact', 'ways to reach me'],
      ['resume', 'download the CV'],
      ['clear', 'clear the screen'],
    ].map(([c, d]) => (
      <span key={c}>
        {'  '}
        <b className="t-k">{c.padEnd(10)}</b>
        <span className="t-dim">{d}</span>
        {'\n'}
      </span>
    ))}
  </>
)

function run(raw: string): ReactNode | 'clear' {
  const cmd = raw.trim().toLowerCase()
  switch (cmd) {
    case '':
      return ''
    case 'help':
    case '?':
      return HELP
    case 'about':
    case 'whoami':
      return `${site.name} — ${site.title}\n${site.location}\n${site.roles.join(' · ')}`
    case 'projects':
    case 'ls':
      return (
        <>
          {projects.map((p) => (
            <span key={p.id}>
              <b className="t-k">{p.index}</b> {p.title} <span className="t-dim">[{p.status.label}]</span>
              {'\n'}
            </span>
          ))}
          <span className="t-dim">→ scrolling to the work…</span>
        </>
      )
    case 'stack':
      return skillGroups.map((g) => `${g.name}: ${g.skills.map((s) => s.name).join(', ')}`).join('\n')
    case 'contact':
      return `email     ${site.email}\nphone     ${site.phone}\nlinkedin  ${site.linkedin.replace('https://', '')}\ngithub    ${site.github.replace('https://', '')}`
    case 'resume':
      return 'downloading Gautham_N_Holla_CV.pdf …'
    case 'clear':
    case 'cls':
      return 'clear'
    case 'sudo hire-me':
    case 'sudo hire me':
    case 'hire-me':
      return <span className="t-ok">✓ permission granted. Opening contact section…</span>
    default:
      return <span className="t-err">command not found: {cmd}. Try “help”.</span>
  }
}

export default function Terminal() {
  const [history, setHistory] = useState<Entry[]>([
    { cmd: 'help', out: HELP },
  ])
  const [value, setValue] = useState('')
  const [recall, setRecall] = useState<string[]>([])
  const [ri, setRi] = useState(-1)
  const body = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight })
  }, [history])

  const submit = (cmd: string) => {
    const out = run(cmd)
    setRecall((r) => [cmd, ...r].slice(0, 20))
    setRi(-1)
    if (out === 'clear') return setHistory([])
    setHistory((h) => [...h, { cmd, out }])
    const c = cmd.trim().toLowerCase()
    if (c === 'resume') {
      const a = document.createElement('a')
      a.href = site.resume
      a.download = ''
      a.click()
    }
    if (c === 'projects' || c === 'ls') window.setTimeout(() => scrollToTarget('#work'), 900)
    if (c.includes('hire')) window.setTimeout(() => scrollToTarget('#contact'), 900)
  }

  return (
    <div className="term glass" onClick={() => input.current?.focus()} data-cursor="Type">
      <div className="term__bar">
        <span /> <span /> <span />
        <em>~/gautham — zsh</em>
      </div>
      <div className="term__body mono" ref={body}>
        {history.map((e, i) => (
          <div key={i} className="term__entry">
            <div>
              <b className="t-prompt">gnh@riyadh ~ %</b> {e.cmd}
            </div>
            {e.out && <pre>{e.out}</pre>}
          </div>
        ))}
        <form
          className="term__input"
          onSubmit={(e) => {
            e.preventDefault()
            submit(value)
            setValue('')
          }}
        >
          <label htmlFor="term-in" className="t-prompt">
            gnh@riyadh ~ %
          </label>
          <input
            id="term-in"
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowUp' && recall.length) {
                e.preventDefault()
                const n = Math.min(ri + 1, recall.length - 1)
                setRi(n)
                setValue(recall[n])
              } else if (e.key === 'ArrowDown') {
                e.preventDefault()
                const n = Math.max(ri - 1, -1)
                setRi(n)
                setValue(n === -1 ? '' : recall[n])
              }
            }}
            autoComplete="off"
            spellCheck={false}
            aria-label="Terminal command. Type help for a list of commands."
            placeholder="type a command…"
          />
        </form>
      </div>
      <div className="term__chips">
        {['about', 'projects', 'stack', 'contact', 'sudo hire-me'].map((c) => (
          <button
            key={c}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              submit(c)
            }}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
