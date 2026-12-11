import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { projects, getProject } from '../content.js'
import { getCase } from '../cases.js'
import { GiantTitle } from './Work.jsx'
import NotFound from './NotFound.jsx'
import { Reveal, WordReveal, Stagger, riseChild, CountUp, Icon, Arrow, img, pad2, EASE, useIslandSection, accentVars, ACC } from '../lib/motion.jsx'

function Parallax({ src, className, alt = '', strength = 0.12, eager }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength * 50}%`, `${strength * 50}%`])
  return (
    <motion.figure
      ref={ref}
      className={className}
      initial={{ clipPath: 'inset(12% 12% 12% 12% round 12px)', opacity: 0 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 12px)', opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, ease: EASE }}
    >
      <motion.img src={img(src)} alt={alt} style={{ y, scale: 1 + strength }} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </motion.figure>
  )
}

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'research', label: 'Research & discovery' },
  { id: 'process', label: 'Design process' },
  { id: 'testing', label: 'Testing & review' },
  { id: 'outcome', label: 'Outcome' },
  { id: 'reflection', label: 'Reflection' },
]

// One numbered chapter of the case study. Registers with the nav island so it
// shows "Project · Chapter" while you read.
function Chapter({ id, n, title, project, children }) {
  const ref = useRef(null)
  useIslandSection(ref, { title: project, sub: title })
  return (
    <section ref={ref} id={id} className="cs-ch" data-ch={id}>
      <header className="cs-ch__head">
        <Reveal as="span" className="cs-ch__n">{n}</Reveal>
        <WordReveal as="h2" className="cs-ch__title" text={title} />
      </header>
      {children}
    </section>
  )
}

function Figure({ src, caption }) {
  if (!src) return null
  return (
    <figure className="cs-fig">
      <Parallax src={src} className="cs-fig__img" strength={0.06} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

// Sticky contents list. Offsets are cached and only re-measured on resize,
// so scrolling never forces a layout read.
function Toc({ items, accent }) {
  const [active, setActive] = useState(items[0]?.id)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let tops = [], start = 0, end = 1, raf = 0
    const measure = () => {
      const y = window.scrollY
      tops = items.map((it) => { const el = document.getElementById(it.id); return el ? el.getBoundingClientRect().top + y : Infinity })
      const body = document.querySelector('.cs-main')
      if (body) { const r = body.getBoundingClientRect(); start = r.top + y - window.innerHeight * 0.3; end = r.bottom + y - window.innerHeight * 0.7 }
    }
    const tick = () => {
      raf = 0
      const line = window.scrollY + window.innerHeight * 0.35
      let cur = items[0]?.id
      tops.forEach((t, i) => { if (t <= line) cur = items[i].id })
      setActive(cur)
      setProgress(Math.min(1, Math.max(0, (window.scrollY - start) / Math.max(1, end - start))))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const ro = new ResizeObserver(() => { measure(); onScroll() })
    ro.observe(document.body)
    measure(); tick()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); ro.disconnect(); cancelAnimationFrame(raf) }
  }, [items])
  const go = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 110
    if (window.__lenis) window.__lenis.scrollTo(top)
    else el.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <nav className="cs-toc" style={accentVars(accent)} aria-label="Case study sections">
      <p className="cs-toc__label">Contents</p>
      <ol>
        {items.map((it, i) => (
          <li key={it.id}>
            <a href={`#${it.id}`} onClick={(e) => go(e, it.id)} className={active === it.id ? 'is-active' : ''}>
              <span>{pad2(i + 1)}</span>{it.label}
              {active === it.id && <motion.i layoutId="toc-dot" className="cs-toc__dot" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            </a>
          </li>
        ))}
      </ol>
      <span className="cs-toc__bar"><motion.i style={{ scaleY: progress }} /></span>
    </nav>
  )
}

export default function Project() {
  const { slug } = useParams()
  const p = getProject(slug)
  const c = getCase(slug) || {}
  const ref = useRef(null)
  useIslandSection(ref, p ? { title: p.title, sub: p.kind } : null)
  if (!p) return <NotFound />

  const pos = projects.indexOf(p)
  const next = projects[(pos + 1) % projects.length]
  const acc = ACC[p.accent] ? p.accent : 'lilac'
  const gallery = p.gallery || []
  const meta = [
    ['Client', p.client], ['Role', p.role], ['Duration', c.duration || p.year], ['Platform', p.platform], ['Category', c.category || p.kind],
  ].filter((m) => m[1])

  const has = {
    overview: !!(c.overview || p.statement),
    research: !!c.research,
    process: !!c.process,
    testing: !!c.testing,
    outcome: !!(c.outcome || p.outcome),
    reflection: !!c.reflection,
  }
  const items = SECTIONS.filter((s) => has[s.id])
  const num = (id) => pad2(items.findIndex((s) => s.id === id) + 1)

  return (
    <article className="case cs" ref={ref} key={p.slug} style={accentVars(acc)}>
      <header className="pagehead casehead">
        <motion.p className="casehead__nav" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: EASE }}>
          <Link className="pill" to="/work">← All work</Link> <span>{pad2(pos + 1)}<i>/{pad2(projects.length)}</i></span>
        </motion.p>
        <div className="casehead__title">
          <GiantTitle text={p.title} className="giant giant--case" />
          {p.badge && (
            <motion.span className="pill pill--badge" initial={{ opacity: 0, scale: 0.5, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: 'spring', bounce: 0.5, delay: 0.7 }}>
              <Icon name={p.badgeIcon} size={16} />{p.badge}
            </motion.span>
          )}
        </div>
        <Reveal as="p" className="pagehead__intro" delay={0.5}>{p.summary}</Reveal>
      </header>

      <Stagger as="dl" className="cs-meta" stagger={0.06} delay={0.55}>
        {meta.map(([k, v]) => <motion.div key={k} variants={riseChild(10)}><dt>{k}</dt><dd>{v}</dd></motion.div>)}
      </Stagger>

      <Parallax src={p.hero} className="bigimg cs-hero" alt={p.title} eager />

      <div className="cs-body">
        <aside className="cs-side"><Toc items={items} accent={acc} /></aside>

        <div className="cs-main">
          {has.overview && (
            <Chapter id="overview" n={num('overview')} title="Overview" project={p.title}>
              <Reveal as="p" className="cs-lead">{p.statement}</Reveal>
              {c.overview && <Reveal as="p" className="cs-text">{c.overview}</Reveal>}
              {c.features?.length > 0 && (
                <Stagger as="ul" className="cs-chips" stagger={0.04}>
                  {c.features.map((f) => <motion.li key={f} variants={riseChild(8)}>{f}</motion.li>)}
                </Stagger>
              )}
            </Chapter>
          )}

          {has.research && (
            <Chapter id="research" n={num('research')} title="Research & discovery" project={p.title}>
              <Reveal as="p" className="cs-text">{c.research.text}</Reveal>
              {c.research.stats?.length > 0 && (
                <Stagger className="cs-stats" stagger={0.1} style={{ '--n': c.research.stats.length }}>
                  {c.research.stats.map((s) => (
                    <motion.div key={s.label} className="cs-stat" variants={riseChild()}>
                      <b className="cs-stat__v"><CountUp value={s.value} /></b>
                      <span className="cs-stat__l">{s.label}</span>
                      {s.note && <small>{s.note}</small>}
                    </motion.div>
                  ))}
                </Stagger>
              )}
              {c.research.findings?.length > 0 && (
                <>
                  <p className="cs-sub">What I found</p>
                  <Stagger as="ol" className="cs-findings" stagger={0.08}>
                    {c.research.findings.map((f, i) => (
                      <motion.li key={f.title} variants={riseChild()}>
                        <span className="cs-findings__n">{pad2(i + 1)}</span>
                        <div><h3>{f.title}</h3><p>{f.text}</p></div>
                      </motion.li>
                    ))}
                  </Stagger>
                </>
              )}
            </Chapter>
          )}

          {has.process && (
            <Chapter id="process" n={num('process')} title="Design process" project={p.title}>
              {c.process.intro && <Reveal as="p" className="cs-text">{c.process.intro}</Reveal>}
              <Stagger as="ol" className="cs-steps" stagger={0.1}>
                {c.process.steps.map((s, i) => (
                  <motion.li key={s.title} variants={riseChild()}>
                    <span className="cs-steps__n">{i + 1}</span>
                    <div><h3>{s.title}</h3><p>{s.text}</p></div>
                  </motion.li>
                ))}
              </Stagger>
              <Figure src={gallery[0]} caption={c.process.figureCaption} />
            </Chapter>
          )}

          {has.testing && (
            <Chapter id="testing" n={num('testing')} title="Testing & review" project={p.title}>
              <Reveal as="p" className="cs-text">{c.testing.text}</Reveal>
              {c.testing.who?.length > 0 && (
                <p className="cs-who"><span>With</span>{c.testing.who.map((w) => <i key={w}>{w}</i>)}</p>
              )}
              {c.testing.changes?.length > 0 && (
                <Stagger className="cs-changes" stagger={0.08}>
                  <div className="cs-changes__head" aria-hidden="true"><span>What we found</span><span>What changed</span></div>
                  {c.testing.changes.map((ch) => (
                    <motion.div key={ch.found} className="cs-change" variants={riseChild()}>
                      <p className="cs-change__found">{ch.found}</p>
                      <span className="cs-change__arrow" aria-hidden="true"><Arrow /></span>
                      <p className="cs-change__fix">{ch.changed}</p>
                    </motion.div>
                  ))}
                </Stagger>
              )}
            </Chapter>
          )}

          {has.outcome && (
            <Chapter id="outcome" n={num('outcome')} title="Outcome" project={p.title}>
              <Reveal as="p" className="cs-lead">{c.outcome?.text || p.outcome}</Reveal>
              {c.outcome?.results?.length > 0 && (
                <Stagger as="ul" className="cs-results" stagger={0.08}>
                  {c.outcome.results.map((r) => (
                    <motion.li key={r} variants={riseChild()}><span className="cs-check" aria-hidden="true">✓</span>{r}</motion.li>
                  ))}
                </Stagger>
              )}
              <Figure src={gallery[1]} caption={p.title + ', final screens'} />
            </Chapter>
          )}

          {has.reflection && (
            <Chapter id="reflection" n={num('reflection')} title="Reflection" project={p.title}>
              <Stagger className="cs-reflect" stagger={0.1}>
                {c.reflection.challenge && (
                  <motion.div className="cs-reflect__card" variants={riseChild()}>
                    <p className="cs-reflect__label"><Icon name="thinking" size={20} />Hardest part</p>
                    <p>{c.reflection.challenge}</p>
                  </motion.div>
                )}
                {c.reflection.next && (
                  <motion.div className="cs-reflect__card is-accent" variants={riseChild()}>
                    <p className="cs-reflect__label"><Icon name="sprout" size={20} />What I’d do next</p>
                    <p>{c.reflection.next}</p>
                  </motion.div>
                )}
              </Stagger>
            </Chapter>
          )}
        </div>
      </div>

      <section className="next" style={accentVars(next.accent)}>
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9, ease: EASE }}>
          <Link to={`/work/${next.slug}`} className="next__card" data-cursor="view" data-cursor-label="Next">
            <motion.span className="next__text" initial="rest" whileHover="hover" animate="rest">
              <span className="next__top"><span>Next project</span><span className="pill pill--white">{pad2(((pos + 1) % projects.length) + 1)}<i>/{pad2(projects.length)}</i></span></span>
              {next.badge && <span className="pill pill--white next__badge"><Icon name={next.badgeIcon} size={16} />{next.badge}</span>}
              <span className="next__statement">{next.statement}</span>
              <motion.span className="next__title" variants={{ rest: { x: 0 }, hover: { x: 10 } }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>{next.title}</motion.span>
              <span className="next__meta"><b>{next.client}</b> {next.kind}, {next.year}<motion.span className="round round--white" variants={{ rest: { rotate: 0 }, hover: { rotate: 45 } }}><Arrow /></motion.span></span>
            </motion.span>
            <span className="next__media"><img src={img(next.image)} alt="" loading="lazy" /></span>
          </Link>
        </motion.div>
      </section>
    </article>
  )
}
