import { useMemo, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from 'motion/react'
import { projects, work } from '../content.js'
import { Reveal, Icon, Arrow, img, pad2, EASE, useIslandHover, accentVars, SPRING_SOFT } from '../lib/motion.jsx'

export function GiantTitle({ text, sup, className = 'giant' }) {
  const reduce = useReducedMotion()
  return (
    <h1 className={className} aria-label={text}>
      {text.split(' ').map((word, index) => (
        <span key={index} className="giant__word" aria-hidden="true">
          {word.split('').map((letter, i) => (
            <span key={i} className="giant__mask">
              <motion.span
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.48, ease: EASE, delay: Math.min(index * 0.08 + i * 0.02, 0.18) }}
              >
                {letter}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
      {sup && <motion.sup initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }}>{sup}</motion.sup>}
    </h1>
  )
}

function Card({ p, list }) {
  const hover = useIslandHover({ title: p.title, sub: `${p.client} · ${p.kind}` })
  return (
    <motion.div
      layout
      className="card-wrap"
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, filter: 'blur(6px)' }}
      transition={{ layout: SPRING_SOFT, duration: 0.5, ease: EASE }}
    >
      <Link to={`/work/${p.slug}`} className="card" data-cursor="view" data-cursor-label="View case" {...hover}>
        <motion.span layout className="card__media"><img src={img(p.image)} alt="" loading="lazy" decoding="async" /></motion.span>
        <motion.span layout="position" className="card__tags">
          <span className="pill pill--white card__name"><b>{p.title}</b> <span>{p.client}</span></span>
          <span className="card__right">
            {p.badge && <span className="pill pill--badge" style={accentVars(p.accent)}><Icon name={p.badgeIcon} size={16} />{p.badge}</span>}
            <span className="pill pill--white card__kind">{p.kind}, {p.year}</span>
            {list && <span className="round card__go"><Arrow /></span>}
          </span>
        </motion.span>
      </Link>
    </motion.div>
  )
}

export default function Work() {
  const types = useMemo(() => {
    const m = new Map()
    projects.forEach((p) => m.set(p.kind, (m.get(p.kind) || 0) + 1))
    return [...m.entries()]
  }, [])
  const [filter, setFilter] = useState('*')
  const [view, setView] = useState(() => { try { return localStorage.getItem('fr-view') || 'grid' } catch { return 'grid' } })
  const shown = projects.filter((p) => filter === '*' || p.kind === filter)
  const setV = (v) => { setView(v); try { localStorage.setItem('fr-view', v) } catch { /* ignore */ } }

  return (
    <>
      <section className="pagehead">
        <GiantTitle text={work.title} sup={pad2(projects.length)} />
        <Reveal as="p" className="pagehead__intro" delay={0.4}>{work.intro}</Reveal>
      </section>

      <section className="section work">
        <Reveal className="work__bar" delay={0.5} y={12}>
          <LayoutGroup id="filters">
            <div className="filters" role="group" aria-label="Filter projects">
              {[['*', 'All', projects.length], ...types.map(([k, n]) => [k, k, n])].map(([k, label, n]) => (
                <button key={k} className={`filter${filter === k ? ' is-active' : ''}`} onClick={() => setFilter(k)} aria-pressed={filter === k}>
                  {filter === k && <motion.span layoutId="filter-bg" className="filter__bg" transition={SPRING_SOFT} />}
                  <span className="filter__label">{label}</span> <i>{pad2(n)}</i>
                </button>
              ))}
            </div>
          </LayoutGroup>
          <div className="toggle" role="group" aria-label="Layout">
            {['grid', 'list'].map((v) => (
              <button key={v} className={view === v ? 'is-active' : ''} onClick={() => setV(v)} aria-pressed={view === v}>
                {view === v && <motion.span layoutId="toggle-bg" className="toggle__bg" transition={SPRING_SOFT} />}
                <span>{v === 'grid' ? 'Grid' : 'List'}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <LayoutGroup id="cards">
          <motion.div layout className={`cards${view === 'list' ? ' is-list' : ''}`}>
            <AnimatePresence mode="popLayout">
              {shown.map((p) => <Card key={p.slug} p={p} list={view === 'list'} />)}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </section>
    </>
  )
}
