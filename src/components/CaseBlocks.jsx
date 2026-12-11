import { Fragment, useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Stagger, riseChild, icon, pad2, EASE } from '../lib/motion.jsx'

/* ------------------------------------------------------------------ */
/* Mind map: the core problem in the middle, research themes around it */
/* ------------------------------------------------------------------ */
const SPOTS = [
  { x: 17, y: 22 }, { x: 83, y: 22 }, { x: 17, y: 78 }, { x: 83, y: 78 },
  { x: 50, y: 10 }, { x: 50, y: 90 },
]
export function MindMap({ data }) {
  const branches = data.branches.slice(0, 6)
  return (
    <div className="mm">
      <svg className="mm__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {branches.map((_, i) => {
          const s = SPOTS[i]
          const cx = (50 + s.x) / 2
          return (
            <motion.path
              key={i}
              d={`M50 50 C ${cx} 50, ${cx} ${s.y}, ${s.x} ${s.y}`}
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 + i * 0.08 }}
            />
          )
        })}
      </svg>
      <motion.div className="mm__center" initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ type: 'spring', bounce: 0.4, duration: 0.7 }}>
        {data.center}
      </motion.div>
      {branches.map((b, i) => (
        <motion.div
          key={b.label}
          className="mm__node"
          style={{ left: `${SPOTS[i].x}%`, top: `${SPOTS[i].y}%` }}
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.55 + i * 0.08 }}
        >
          <b>{b.label}</b>
          <span>{b.items.map((it) => <i key={it}>{it}</i>)}</span>
        </motion.div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Before / after comparison                                            */
/* ------------------------------------------------------------------ */
const MARK = { yes: ['✓', 'Yes'], no: ['✕', 'No'], some: ['–', 'Partly'] }
export function Compare({ data }) {
  const last = data.options.length - 1
  return (
    <div className="cmp" role="table" style={{ '--cols': data.options.length }}>
      <div className="cmp__row cmp__row--head" role="row">
        <span role="columnheader" />
        {data.options.map((o, i) => <span key={o} role="columnheader" className={i === last ? 'is-ours' : ''}>{o}</span>)}
      </div>
      {data.rows.map(([label, ...cells], r) => (
        <motion.div key={label} className="cmp__row" role="row" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.5, ease: EASE, delay: r * 0.06 }}>
          <span role="rowheader">{label}</span>
          {cells.map((c, i) => (
            <span key={i} role="cell" className={`cmp__cell is-${c}${i === last ? ' is-ours' : ''}`}>
              <i aria-hidden="true">{MARK[c]?.[0]}</i><em className="sr-only">{MARK[c]?.[1]}</em>
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Personas                                                              */
/* ------------------------------------------------------------------ */
export function Personas({ items }) {
  return (
    <Stagger className="prs" stagger={0.12}>
      {items.map((p, i) => (
        <motion.article key={p.name} className="prs__card" variants={riseChild()}>
          <header className="prs__head">
            <span className="prs__avatar"><img src={icon(p.avatar.replace(/\.png$/, ''))} alt="" loading="lazy" /></span>
            <span>
              <small>Persona {pad2(i + 1)}</small>
              <b>{p.name}</b>
              <em>{p.role}</em>
            </span>
          </header>
          <blockquote className="prs__quote">“{p.quote}”</blockquote>
          {p.bio && <p className="prs__bio">{p.bio}</p>}
          <div className="prs__cols">
            <div>
              <p className="prs__label">Goals</p>
              <ul>{p.goals.map((g) => <li key={g}>{g}</li>)}</ul>
            </div>
            {p.needs && (
              <div>
                <p className="prs__label">Needs</p>
                <ul className="is-need">{p.needs.map((g) => <li key={g}>{g}</li>)}</ul>
              </div>
            )}
            <div>
              <p className="prs__label">Frustrations</p>
              <ul className="is-pain">{p.pains.map((g) => <li key={g}>{g}</li>)}</ul>
            </div>
          </div>
          {(p.tools || p.comfort) && (
            <footer className="prs__foot">
              {p.tools && <div><p className="prs__label">Uses today</p><span className="prs__tools">{p.tools.map((t) => <i key={t}>{t}</i>)}</span></div>}
              {p.comfort && (
                <div>
                  <p className="prs__label">Tech comfort</p>
                  <span className="prs__meter" aria-label={`${p.comfort} of 5`}>{[1, 2, 3, 4, 5].map((n) => <motion.i key={n} className={n <= p.comfort ? 'on' : ''} initial={{ scaleY: 0.2 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + n * 0.06, type: 'spring', bounce: 0.4 }} />)}</span>
                </div>
              )}
            </footer>
          )}
        </motion.article>
      ))}
    </Stagger>
  )
}

/* ------------------------------------------------------------------ */
/* Journey map with an emotion curve                                     */
/* ------------------------------------------------------------------ */
const FACE = ['', '😣', '😕', '😐', '🙂', '😄']
export function Journey({ stages }) {
  const n = stages.length
  // curve points: x at each column centre, y from feeling (1 low … 5 high)
  const pts = stages.map((s, i) => [((i + 0.5) / n) * 100, 90 - ((s.feeling - 1) / 4) * 80])
  const d = pts.map((p, i) => {
    if (i === 0) return `M${p[0]} ${p[1]}`
    const [px, py] = pts[i - 1]
    const mx = (px + p[0]) / 2
    return `C ${mx} ${py}, ${mx} ${p[1]}, ${p[0]} ${p[1]}`
  }).join(' ')
  return (
    <div className="jr" style={{ '--n': n }}>
      <div className="jr__scroll">
        <div className="jr__grid">
          <span className="jr__rowlabel">Stage</span>
          {stages.map((s, i) => <span key={s.stage} className="jr__stage"><i>{pad2(i + 1)}</i>{s.stage}</span>)}

          <span className="jr__rowlabel">Doing</span>
          {stages.map((s) => <p key={s.stage} className="jr__cell">{s.doing}</p>)}

          {stages.some((s) => s.thinking) && (
            <>
              <span className="jr__rowlabel">Thinking</span>
              {stages.map((s) => <p key={s.stage} className="jr__cell jr__cell--think">{s.thinking}</p>)}
            </>
          )}

          <span className="jr__rowlabel">Feeling</span>
          <div className="jr__curve" style={{ gridColumn: `2 / span ${n}` }}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <line x1="0" y1="50" x2="100" y2="50" vectorEffect="non-scaling-stroke" className="jr__mid" />
              <motion.path d={d} vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 1.2, ease: EASE }} />
            </svg>
            {pts.map((p, i) => (
              <motion.span key={i} className="jr__face" style={{ left: `${p[0]}%`, top: `calc(16px + (100% - 32px) * ${p[1] / 100})` }} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ type: 'spring', bounce: 0.5, delay: 0.3 + i * 0.12 }} title={`Feeling ${stages[i].feeling} of 5`}>
                {FACE[stages[i].feeling]}
              </motion.span>
            ))}
          </div>

          <span className="jr__rowlabel">Pain point</span>
          {stages.map((s) => <p key={s.stage} className="jr__cell jr__cell--pain">{s.pain}</p>)}

          <span className="jr__rowlabel">Opportunity</span>
          {stages.map((s) => <p key={s.stage} className="jr__cell jr__cell--opp">{s.opp}</p>)}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* User flow                                                             */
/* ------------------------------------------------------------------ */
export function Flow({ steps }) {
  return (
    <Stagger as="ol" className="fl" stagger={0.09}>
      {steps.map((s, i) => (
        <Fragment key={s.label + i}>
          <motion.li className={`fl__node is-${s.type}`} variants={riseChild(10)}>
            {s.type === 'decision' ? <span className="fl__diamond"><span>{s.label}</span></span> : <span>{s.label}</span>}
            {s.type === 'decision' && <em className="fl__no">No → back</em>}
          </motion.li>
          {i < steps.length - 1 && (
            <motion.li className="fl__arrow" aria-hidden="true" variants={{ hidden: { opacity: 0, scaleX: 0 }, show: { opacity: 1, scaleX: 1 } }}>
              {steps[i].type === 'decision' && <small>Yes</small>}
            </motion.li>
          )}
        </Fragment>
      ))}
    </Stagger>
  )
}

/* ------------------------------------------------------------------ */
/* Chapter bar: floating at the bottom, shows the current chapter.       */
/* Offsets are cached; scroll never forces a layout read.                */
/* ------------------------------------------------------------------ */
export function ChapterBar({ items }) {
  const [active, setActive] = useState(items[0]?.id)
  const [progress, setProgress] = useState(0)
  const [show, setShow] = useState(false)
  useEffect(() => {
    let tops = [], from = 0, to = 1, raf = 0
    const measure = () => {
      const y = window.scrollY
      tops = items.map((it) => { const el = document.getElementById(it.id); return el ? el.getBoundingClientRect().top + y : Infinity })
      const body = document.querySelector('.cs-main')
      if (body) { const r = body.getBoundingClientRect(); from = r.top + y; to = r.bottom + y }
    }
    const tick = () => {
      raf = 0
      const y = window.scrollY, vh = window.innerHeight
      const line = y + vh * 0.4
      let cur = items[0]?.id
      tops.forEach((t, i) => { if (t <= line) cur = items[i].id })
      setActive(cur)
      setShow(y + vh * 0.6 > from && y + vh * 0.5 < to)
      setProgress(Math.min(1, Math.max(0, (y + vh * 0.4 - from) / Math.max(1, to - from))))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const ro = new ResizeObserver(() => { measure(); onScroll() })
    ro.observe(document.body)
    measure(); tick()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); ro.disconnect(); cancelAnimationFrame(raf) }
  }, [items])

  // keep the active chip in view on small screens
  useEffect(() => {
    const el = document.querySelector(`.cbar a[data-id="${active}"]`)
    const box = el?.parentElement?.parentElement
    if (el && box && box.scrollWidth > box.clientWidth) box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' })
  }, [active])

  const go = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 90
    if (window.__lenis) window.__lenis.scrollTo(top)
    else window.scrollTo({ top, behavior: 'smooth' })
  }
  return (
    <motion.nav
      className="cbar"
      aria-label="Case study chapters"
      initial={false}
      animate={{ y: show ? 0 : 90, opacity: show ? 1 : 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
      style={{ x: '-50%', pointerEvents: show ? 'auto' : 'none' }}
    >
      <ol>
        {items.map((it, i) => (
          <li key={it.id}>
            <a href={`#${it.id}`} data-id={it.id} onClick={(e) => go(e, it.id)} className={active === it.id ? 'is-active' : ''}>
              {active === it.id && <motion.i layoutId="cbar-pill" className="cbar__pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className="cbar__n">{pad2(i + 1)}</span><span className="cbar__t">{it.label}</span>
            </a>
          </li>
        ))}
      </ol>
      <span className="cbar__prog"><motion.i style={{ scaleX: progress }} /></span>
    </motion.nav>
  )
}
