import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, LayoutGroup, useReducedMotion } from 'motion/react'
import { projects, work } from '../content.js'
import { Reveal, Arrow, img, pad2, EASE, useIslandHover, SPRING_SOFT } from '../lib/motion.jsx'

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

const categories = [...new Set(projects.map(p => p.category))]
const filters = ['All work', ...categories].map(label => ({
  label,
  items: label === 'All work' ? projects : projects.filter(p => p.category === label),
}))

function Card({ p }) {
  const hover = useIslandHover({ title: p.title, sub: `${p.client} · ${p.kind}` })
  return (
    <Link to={`/work/${p.slug}`} className="card" data-cursor="view" data-cursor-label="View case" {...hover}>
      <span className="card__media"><img src={img(p.image)} alt="" loading="lazy" decoding="async" /></span>
      <div className="card__details">
        <div>
          <p className="card__kind">{p.kind} · {p.year}</p>
          <h2>{p.title}</h2>
          <p className="card__role">{p.role} · {p.client}</p>
        </div>
        <p className="card__scope">{p.scope}</p>
        <span className="case-link">View case study <Arrow size={18} /></span>
      </div>
    </Link>
  )
}

export default function Work() {
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState(filters[0])
  const [view, setView] = useState(() => { try { return localStorage.getItem('fr-view') || 'grid' } catch { return 'grid' } })
  const setV = (v) => { setView(v); try { localStorage.setItem('fr-view', v) } catch { /* ignore */ } }

  return (
    <>
      <section className="pagehead work-head">
        <GiantTitle text={work.title} sup={pad2(projects.length)} />
        <Reveal as="p" className="pagehead__intro" delay={0.4}>{work.intro}</Reveal>
      </section>

      <section className="section work">
        <Reveal className="work__bar" delay={0.5} y={12}>
          <LayoutGroup id="filters">
            <div className="filters" role="group" aria-label="Filter projects">
              {filters.map(option => (
                <button key={option.label} className={`filter${filter === option ? ' is-active' : ''}`} onClick={() => setFilter(option)} aria-pressed={filter === option}>
                  {filter === option && <motion.span layoutId="filter-bg" className="filter__bg" transition={SPRING_SOFT} />}
                  <span className="filter__label">{option.label}</span> <i>{pad2(option.items.length)}</i>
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

        <motion.div
          key={view + filter.label}
          className={`cards${view === 'list' ? ' is-list' : ''}`}
          initial={reduce ? false : { opacity: 0.78, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EASE }}
        >
          {filter.items.map(p => <Card key={p.slug} p={p} />)}
        </motion.div>
      </section>
    </>
  )
}
