import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { projects, getProject } from '../content.js'
import Accordion from '../components/Accordion.jsx'
import { GiantTitle } from './Work.jsx'
import NotFound from './NotFound.jsx'
import { Reveal, Stagger, riseChild, CountUp, Icon, Arrow, img, pad2, EASE, useIslandSection, accentVars, ACC } from '../lib/motion.jsx'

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

function Kpi({ s }) {
  return (
    <motion.div className="kpi" variants={riseChild()}>
      <p className="kpi__label">{s.label}</p>
      <p className="kpi__value"><CountUp value={s.value} /></p>
      <p className="kpi__note">{s.note}</p>
      {s.bar != null && (
        <span className="kpi__bar"><motion.i initial={{ scaleX: 0 }} whileInView={{ scaleX: s.bar / 100 }} viewport={{ once: true, amount: 1 }} transition={{ duration: 1.4, ease: EASE, delay: 0.2 }} /></span>
      )}
    </motion.div>
  )
}

function Palette({ colors }) {
  const [copied, setCopied] = useState('')
  const copy = async (v) => { try { await navigator.clipboard.writeText(v) } catch { /* ignore */ } setCopied(v); setTimeout(() => setCopied(''), 1400) }
  return (
    <Stagger className="palette" stagger={0.07}>
      <motion.div className="palette__head" variants={riseChild()}>
        <p><Icon name="palette" />Palette</p><b>{pad2(colors.length)}</b>
        <button className="swatch__copy" onClick={() => copy(colors.map((c) => c.hex).join(', '))}>{copied.includes(',') ? 'Copied' : 'Copy all'}</button>
      </motion.div>
      {colors.map((c) => (
        <motion.div key={c.hex} className="swatch" style={{ '--sw': c.hex }} variants={riseChild()} whileHover={{ y: -4 }}>
          <span className="swatch__color" />
          <button className="swatch__copy" onClick={() => copy(c.hex)}><b>{c.hex.toUpperCase()}</b><span>{copied === c.hex ? 'Copied' : c.name || 'Copy'}</span></button>
        </motion.div>
      ))}
    </Stagger>
  )
}

export default function Project() {
  const { slug } = useParams()
  const p = getProject(slug)
  const ref = useRef(null)
  const sideRef = useRef(null)
  useIslandSection(ref, p ? { title: p.title, sub: p.kind } : null)
  if (!p) return <NotFound />

  const pos = projects.indexOf(p)
  const next = projects[(pos + 1) % projects.length]
  const meta = [['handshake', 'Client', p.client], [p.icon, 'Kind', p.kind], ['calendar', 'Year', p.year], ['pencil', 'Role', p.role], ['laptop', 'Platform', p.platform]].filter((m) => m[2])
  const story = [
    { q: 'The brief', a: p.brief, icon: 'scroll' },
    { q: 'What I did', a: p.whatIDid, icon: 'ruler' },
    { q: 'Process', a: p.process, icon: 'map' },
    { q: 'Outcome', a: p.outcome, icon: 'sprout' },
  ].filter((s) => s.a && s.a.length)
  const gallery = p.gallery || []
  const acc = ACC[p.accent] ? p.accent : 'lilac'

  return (
    <article className="case" ref={ref} key={p.slug}>
      <header className="pagehead casehead">
        <motion.p className="casehead__nav" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: EASE }}>
          <Link className="pill" to="/work">← All work</Link> <span>{pad2(pos + 1)}<i>/{pad2(projects.length)}</i></span>
        </motion.p>
        <div className="casehead__title">
          <GiantTitle text={p.title} className="giant giant--case" />
          {p.badge && (
            <motion.span className="pill pill--badge" style={accentVars(acc)} initial={{ opacity: 0, scale: 0.5, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: 'spring', bounce: 0.5, delay: 0.7 }}>
              <Icon name={p.badgeIcon} size={16} />{p.badge}
            </motion.span>
          )}
        </div>
        <Reveal as="p" className="pagehead__intro" delay={0.5}>{p.summary}</Reveal>
      </header>

      <Parallax src={p.hero} className="bigimg bigimg--case" alt={p.title} eager />

      <section className="caseintro">
        <motion.div className="caseintro__panel" style={accentVars(acc)} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, ease: EASE }}>
          <Reveal as="p" className="caseintro__statement" delay={0.15}>{p.statement}</Reveal>
          <Stagger as="dl" className="meta" stagger={0.06} delay={0.2}>
            {meta.map(([ic, k, v]) => <motion.div key={k} variants={riseChild(10)}><dt><Icon name={ic} size={20} />{k}</dt><dd>{v}</dd></motion.div>)}
          </Stagger>
        </motion.div>
        <motion.div className="caseintro__card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}>
          <motion.div className="caseintro__frame" initial={{ rotate: -6, y: 40 }} whileInView={{ rotate: -1.5, y: 0 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 90, damping: 14, delay: 0.25 }} whileHover={{ rotate: 0, scale: 1.03 }}>
            <img src={img(p.card)} alt="" loading="lazy" />
          </motion.div>
        </motion.div>
      </section>

      <section className="casebody">
        <aside className="casebody__side" ref={sideRef}>
          <p className="casebody__who"><Icon name={p.icon} size={26} /><span><b>{p.title}</b><small>{p.client}</small></span></p>
          <Accordion items={story} accent={acc} island={p.title} />
        </aside>
        <div className="gallery">
          {gallery.map((g, i) => (
            <Parallax key={g + i} src={g} className={`gallery__item${(i === 1 || i === 2) && gallery.length > 2 ? ' is-half' : ''}`} strength={0.08} />
          ))}
        </div>
      </section>

      {p.palette && p.palette.length > 0 && <Palette colors={p.palette} />}

      {(p.stats?.length > 0 || p.quote) && (
        <section className="section changed">
          <header className="head">
            <Reveal as="h2" className="h2">What changed</Reveal>
            <Reveal as="p" className="head__note" delay={0.2}>The numbers that followed.</Reveal>
          </header>
          <div className="changed__panel" style={accentVars(acc)}>
            {p.quote && (
              <div className="changed__quote">
                <p className="changed__who"><b>{p.quote.name}</b><small>{p.quote.role}</small></p>
                <Reveal as="blockquote">“{p.quote.text}”</Reveal>
              </div>
            )}
            <Stagger className="changed__stats" stagger={0.12} style={{ '--n': p.stats.length }}>
              {p.stats.map((s) => <Kpi key={s.label} s={s} />)}
            </Stagger>
          </div>
        </section>
      )}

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
