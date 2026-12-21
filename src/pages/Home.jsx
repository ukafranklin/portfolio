import { projectTheme } from '../lib/projectTheme.js'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { home, projects, experience, clients, getProject } from '../content.js'
import { ZoomStrip, HeroTitle } from '../components/Hero.jsx'
import StatementCursors from '../components/Cursors.jsx'
import { Stagger, riseChild, Reveal, WordReveal, Icon, Arrow, img, pad2, useIsland, useIslandActions, useIslandSection, EASE } from '../lib/motion.jsx'

function Tile({ p, wide }) {
  const ref = useRef(null)
  useIslandSection(ref, { title: p.title, sub: p.kind })
  return (
    <Link ref={ref} style={projectTheme(p)} to={`/work/${p.slug}`} className={`tile${wide ? ' tile--wide' : ''}`} data-cursor="view" data-cursor-label="View case study">
      <img src={img(p.image)} alt="" loading="lazy" decoding="async" />
      <div className="tile__cap">
        <div className="tile__sticky">
          <h2 className="tile__title">{p.title}</h2>
          <span className="case-link">View case study <Arrow size={18} /></span>
        </div>
      </div>
    </Link>
  )
}

function Section({ label, className, id, children }) {
  const ref = useRef(null)
  useIslandSection(ref, label)
  return <section ref={ref} className={className} id={id}>{children}</section>
}

function Clients() {
  const [active, setActive] = useState(0)
  const [previewing, setPreviewing] = useState(false)
  const { setHover } = useIslandActions()
  const c = clients[active]
  const proj = c.project ? getProject(c.project) : null
  const theme = projectTheme(c)
  const pick = (i) => {
    setPreviewing(true)
    setActive(i)
    const x = clients[i]
    setHover({ title: x.name, sub: [x.kind, x.year].filter(Boolean).join(' · ') })
  }
  return (
    <Section label={{ title: home.clientsTitle, sub: home.clientsNote }} className="section clients" id="clients">
      <header className="head">
        <WordReveal as="h2" className="h2" text={home.clientsTitle} />
        <Reveal as="p" className="head__note" delay={0.2}>{home.clientsNote}</Reveal>
      </header>
      <Stagger className="clients__grid" stagger={0.045} onMouseLeave={() => setHover(null)}>
        <motion.div className="ccard" variants={riseChild()} animate={{ backgroundColor: theme['--a'], color: theme['--a-ink'] }} transition={{ duration: 0.45, ease: EASE }} aria-live="polite">
          <p className="ccard__title">{home.clientsCardTitle}</p>
          <div className="ccard__logo">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={active} className="ccard__word" initial={{ opacity: 0, y: 26, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -26, scale: 0.92 }} transition={{ duration: 0.45, ease: EASE }}>
                {c.logo ? <span className="ccard__mark" role="img" aria-label={c.name} style={{ WebkitMaskImage: `url(${img(c.logo)})`, maskImage: `url(${img(c.logo)})` }} /> : c.name}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="ccard__info">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, ease: EASE }}>
                <div className="ccard__row"><b>{c.name}</b><Icon name={c.icon} size={26} /></div>
                <div className="ccard__row">
                  <span>{[c.kind, c.year].filter(Boolean).join(', ')}</span>
                  {proj && <Link className="pill pill--accent" to={`/work/${proj.slug}`} style={theme}>See {c.label || proj.title} <Arrow /></Link>}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
        {clients.map((x, i) => {
          const on = i === active
          const xp = x.project ? getProject(x.project) : null
          const Tag = xp ? Link : 'button'
          return (
            <motion.div key={i} className="logo-wrap" variants={riseChild()}>
              <Tag
                {...(xp ? { to: `/work/${xp.slug}` } : { type: 'button' })}
                className={`logo${on ? ' is-active' : ''}`}
                onMouseLeave={() => setPreviewing(false)}
                onBlur={() => setPreviewing(false)}
                style={projectTheme(x)}
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                onClick={xp ? undefined : () => pick(i)}
                aria-pressed={xp ? undefined : on}
              >
                <AnimatePresence>
                  {previewing && on && xp && (
                    <motion.span className="logo__view" initial={{ opacity: 0, scale: 0.6, y: 6 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ type: 'spring', bounce: 0.45, duration: 0.45 }}>View case</motion.span>
                  )}
                </AnimatePresence>
                <motion.span className="logo__word" animate={{ y: previewing && on && xp ? 10 : 0, opacity: previewing && on && xp ? 0.75 : 1 }} transition={{ duration: 0.3, ease: EASE }}>
                  {x.logo ? <img className="logo__img" src={img(x.logo)} alt={x.name} loading="lazy" /> : x.name}
                </motion.span>
              </Tag>
            </motion.div>
          )
        })}
      </Stagger>
    </Section>
  )
}


/* "View all projects": a flipbook of project photos plays behind the words while hovered */
function ViewAll() {
  const imgs = home.viewAllImages
  const [on, setOn] = useState(false)
  const [idx, setIdx] = useState(0)
  const loaded = useRef(false)
  useEffect(() => {
    if (!on) return
    if (!loaded.current) { imgs.forEach((f) => { const i = new Image(); i.src = img(f) }); loaded.current = true }
    const t = setInterval(() => setIdx((i) => (i + 1) % imgs.length), 110)
    return () => clearInterval(t)
  }, [on]) // eslint-disable-line
  return (
    <Link
      to="/work"
      className="viewall"
      data-cursor="hover"
      onMouseEnter={() => setOn(true)}
      onMouseLeave={() => setOn(false)}
      onFocus={() => setOn(true)}
      onBlur={() => setOn(false)}
    >
      <motion.span className="viewall__img" initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.25 }}>
        <img src={img(imgs[idx])} alt="" decoding="sync" />
      </motion.span>
      <motion.span className="viewall__text" initial="rest" animate={on ? 'hover' : 'rest'}>
        <span>{home.projectsCta}</span>
        <sup>{pad2(projects.length)}</sup>
        <motion.span className="round round--light" variants={{ rest: { rotate: 0, scale: 1 }, hover: { rotate: 45, scale: 1.1 } }}><Arrow /></motion.span>
      </motion.span>
    </Link>
  )
}

/* Experience rows: a dark photo panel follows the pointer from row to row */
function ExpRows() {
  // one-column layout on narrow screens: nudge the description right like the other lines, not left off the edge
  const [stacked, setStacked] = useState(() => window.matchMedia('(max-width: 860px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)'), on = () => setStacked(mq.matches)
    mq.addEventListener('change', on); return () => mq.removeEventListener('change', on)
  }, [])
  const [hov, setHov] = useState(-1)
  return (
    <Stagger as="ol" className="exp__list" stagger={0.1} amount={0.1} onMouseLeave={() => setHov(-1)}>
      {experience.map((e, i) => {
        const on = hov === i
        return (
          <motion.li key={e.company} className={`exp__row${on ? ' is-on' : ''}`} variants={riseChild(24)} onMouseEnter={() => setHov(i)}>
            <AnimatePresence>
              {on && (
                <motion.span layoutId="exp-hl" className="exp__hl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ layout: { type: 'spring', stiffness: 380, damping: 34 }, opacity: { duration: 0.25 } }}>
                  <AnimatePresence initial={false}>
                    <motion.img key={e.image} src={img(e.image)} alt="" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE }} />
                  </AnimatePresence>
                </motion.span>
              )}
            </AnimatePresence>
            <motion.div className="exp__role" animate={{ x: on ? 16 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 26 }}><b>{e.role}</b><span>{e.dates}</span></motion.div>
            <motion.h3 className="exp__company" animate={{ x: on ? 12 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 26 }}>{e.company}</motion.h3>
            <motion.p className="exp__desc" animate={{ x: on ? (stacked ? 16 : -8) : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 26 }}>{e.text}</motion.p>
          </motion.li>
        )
      })}
    </Stagger>
  )
}

export default function Home({ ready }) {
  const featured = useMemo(() => projects.filter(p => home.featured.includes(p.slug)), [])
  return (
    <>
      <section className="hero" aria-label="Introduction">
        <ZoomStrip images={home.heroImages} start={ready} />
        <HeroTitle lines={home.heroTitle} start={ready} />
      </section>

      <section className="tiles" aria-label="Selected work">
        {featured.map((p, i) => <Tile key={p.slug} p={p} wide={i === 0} />)}
        <ViewAll />
      </section>

      <Section label={{ title: home.experienceTitle, sub: experience[0].company }} className="section exp" id="experience">
        <header className="head">
          <WordReveal as="h2" className="h2" text={home.experienceTitle} />
          <Reveal as="p" className="head__note" delay={0.2}>{home.experienceNote}</Reveal>
        </header>
        <StatementCursors text={home.experienceIntro} cursors={home.cursors} />
        <ExpRows />
      </Section>

      <Clients />
    </>
  )
}
