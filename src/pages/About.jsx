import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'motion/react'
import { about, getProject } from '../content.js'
import Accordion from '../components/Accordion.jsx'
import { Reveal, Stagger, riseChild, WordReveal, CountUp, Icon, Arrow, img, icon, pad2, EASE, useBrief, useIslandSection, accentVars, ACC } from '../lib/motion.jsx'

function Section({ label, className, children }) {
  const ref = useRef(null)
  useIslandSection(ref, label)
  return <section ref={ref} className={className}>{children}</section>
}

/* Big image: the frame opens up and the photo settles as you scroll to it */
function BigImage() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const inset = useTransform(scrollYProgress, [0, 1], [8, 0])
  const clip = useTransform(inset, (v) => `inset(${v}% ${v}% ${v}% ${v}% round 12px)`)
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1])
  return (
    <motion.figure ref={ref} className="bigimg" style={{ clipPath: clip }}>
      <motion.img src={img(about.image)} alt="" style={{ scale }} loading="lazy" />
      <figcaption className="pill pill--white">{about.imageCaption}</figcaption>
    </motion.figure>
  )
}

/* Statement: each word brightens as the paragraph scrolls through the screen */
function ScrollWord({ children, progress, range }) {
  const op = useTransform(progress, range, [0.16, 1])
  return <motion.span style={{ opacity: op }}>{children}</motion.span>
}
function Statement() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const words = about.statement.split(' ')
  return (
    <section className="statement" style={accentVars('lilac')} ref={ref}>
      <p className="statement__text">
        {words.map((w, i) => {
          const range = [i / words.length, Math.min(1, (i + 2) / words.length)]
          const m = w.match(/^\{(\d)\}(.*)$/)
          if (m) {
            return (
              <span key={i}>
                <motion.span className="inline-img" initial={{ scale: 0, rotate: -12 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true, amount: 1 }} transition={{ type: 'spring', bounce: 0.5, duration: 0.6 }}>
                  <img src={img(about.statementImages[+m[1] - 1])} alt="" />
                </motion.span>
                <ScrollWord progress={scrollYProgress} range={range}>{m[2]}</ScrollWord>{' '}
              </span>
            )
          }
          return <span key={i}><ScrollWord progress={scrollYProgress} range={range}>{w}</ScrollWord>{' '}</span>
        })}
      </p>
      <Reveal as="p" className="statement__side" delay={0.2}>{about.statementSide}</Reveal>
    </section>
  )
}

function Steps() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const inView = useInView(ref, { amount: 0.5 })
  const { openBrief } = useBrief()
  const steps = about.process
  const s = steps[active]
  useIslandSection(ref, { title: `${s.title}, ${s.duration}`, sub: `Step ${active + 1} of ${steps.length}` })

  // Walk through the steps on its own until someone picks one
  useEffect(() => {
    if (!auto || !inView) return
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 3600)
    return () => clearInterval(t)
  }, [auto, inView, steps.length])

  return (
    <div className="steps" ref={ref}>
      <Stagger className="steps__cols" stagger={0.08}>
        {steps.map((st, i) => {
          const on = i === active
          return (
            <motion.button key={st.title} className={`step${on ? ' is-active' : ''}`} style={accentVars(st.accent)} variants={riseChild()} whileHover={{ y: -3 }} onClick={() => { setActive(i); setAuto(false) }} aria-pressed={on}>
              <span className="step__top">
                <span className="step__dur">{st.duration}</span>
                <motion.img className="step__icon" src={icon(st.icon)} alt="" animate={on ? { rotate: [-8, 4, -8], scale: 1.1 } : { rotate: 0, scale: 1 }} transition={on ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }} />
                <span className="step__name"><small>{pad2(i + 1)}</small>{st.title}</span>
              </span>
              <span className="step__list">
                {st.items.map(([t, ic], j) => (
                  <span className="step__item" key={t}>
                    <Icon name={ic} size={18} />{t}
                    <motion.i className="check" animate={{ backgroundColor: on ? ACC[st.accent].ink : ACC[st.accent].soft }} transition={{ delay: on ? 0.15 + j * 0.18 : 0, duration: 0.3 }}>
                      <motion.svg viewBox="0 0 12 12" width="10" height="10"><motion.path d="M2.5 6.3 5 8.6 9.6 3.6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: on ? 1 : 0 }} transition={{ delay: on ? 0.2 + j * 0.18 : 0, duration: 0.35 }} /></motion.svg>
                    </motion.i>
                  </span>
                ))}
              </span>
              {on && auto && <motion.span className="step__progress" key={`p${active}`} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3.6, ease: 'linear' }} />}
            </motion.button>
          )
        })}
      </Stagger>
      <Reveal className="steps__bar" y={12}>
        <motion.span className="steps__num" animate={{ backgroundColor: ACC[s.accent].bg, color: ACC[s.accent].ink }}>
          <AnimatePresence mode="popLayout" initial={false}><motion.span key={active} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }}>{pad2(active + 1)}</motion.span></AnimatePresence>
        </motion.span>
        <span className="steps__copy">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              <b>{s.title}</b><span>{s.text}</span>
            </motion.span>
          </AnimatePresence>
        </span>
        <motion.button className="btn btn--white" onClick={() => openBrief()} whileHover={{ scale: 1.04 }}>{about.processCta}</motion.button>
      </Reveal>
    </div>
  )
}

export default function About() {
  const { openBrief } = useBrief()
  return (
    <>
      <section className="pagehead abouthead">
        <WordReveal as="h1" className="about__title" text={about.heroTitle} inView={false} delay={0.1} stagger={0.05} />
        <Reveal as="p" className="pagehead__intro" delay={0.5}>{about.heroIntro}</Reveal>
      </section>

      <Stagger className="stats" stagger={0.1} delay={0.4}>
        {about.stats.map((s) => (
          <motion.div key={s.label} className="stat" style={accentVars(s.accent)} variants={riseChild()} whileHover={{ y: -4 }}>
            <p className="stat__label"><Icon name={s.icon} size={20} />{s.label}</p>
            <p className="stat__value"><CountUp value={s.value} />{s.unit && <span> {s.unit}</span>}</p>
            {s.foot && <a className="stat__foot" href="#contact"><span className="stat__face"><img src={img('avatar.png')} alt="" /></span><span>{s.foot}</span><span className="round round--soft"><Arrow /></span></a>}
            {s.names && <div className="stat__foot stat__names">{s.names.map((n, i) => <motion.span key={n} initial={{ opacity: 0, x: -6 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.6 + i * 0.06 }}>{n}</motion.span>)}</div>}
            {s.tags && <div className="stat__foot stat__tags">{s.tags.map((t, i) => <motion.span className="pill" key={t} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', bounce: 0.5, delay: 0.6 + i * 0.07 }}>{t}</motion.span>)}</div>}
          </motion.div>
        ))}
      </Stagger>

      <BigImage />
      <Statement />

      <Section label={{ title: about.servicesTitle, sub: `${about.services.length} services` }} className="section">
        <header className="head">
          <h2 className="h2"><WordReveal text={about.servicesTitle} /><sup>{pad2(about.services.length)}</sup></h2>
          <Reveal as="p" className="head__note" delay={0.2}>{about.servicesNote.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}</Reveal>
        </header>
        <Stagger className="services" stagger={0.1}>
          {about.services.map((s) => {
            const p = getProject(s.project)
            return (
              <motion.article key={s.title} className="service" style={accentVars(s.accent)} variants={riseChild()}>
                <motion.div className="service__art" whileHover={{ rotate: -8, scale: 1.08 }} transition={{ type: 'spring', stiffness: 260, damping: 12 }}>
                  <motion.img className="service__icon" src={icon(s.icon)} alt="" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} />
                </motion.div>
                <div className="service__body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <div className="service__panel">
                    <ul>{s.items.map(([t, ic]) => <li key={t}><Icon name={ic} size={18} />{t}</li>)}</ul>
                    <div className="service__btns">
                      <motion.button className="pill pill--solid" onClick={() => openBrief(s.title)} whileHover={{ y: -2 }}>Ask about {s.title.toLowerCase()}</motion.button>
                      {p && <Link className="pill pill--soft" to={`/work/${p.slug}`}>See {p.title} <Arrow /></Link>}
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </Stagger>
      </Section>

      <section className="section">
        <header className="head">
          <WordReveal as="h2" className="h2" text={about.processTitle} />
          <Reveal as="p" className="head__note" delay={0.2}>{about.processNote}</Reveal>
        </header>
        <Steps />
      </section>

      <Section label={{ title: about.resultsTitle, sub: about.resultsNote }} className="section">
        <header className="head">
          <WordReveal as="h2" className="h2" text={about.resultsTitle} />
          <Reveal as="p" className="head__note" delay={0.2}>{about.resultsNote}</Reveal>
        </header>
        <Stagger as="ul" className="results" stagger={0.09}>
          {about.results.map((r) => {
            const p = getProject(r.project)
            return (
              <motion.li key={r.value + r.label} className="result" variants={riseChild()}>
                <motion.span className="result__icon" whileHover={{ rotate: 15, scale: 1.1 }}><Icon name={r.icon} size={26} /></motion.span>
                <span className="result__value"><CountUp value={r.value} /> <small>{r.label}</small></span>
                <span className="result__ctx">{r.context}</span>
                <span className="result__year">{r.year}</span>
                {p ? (
                  <Link className="result__link" to={`/work/${p.slug}`} data-cursor="hover">
                    <span className="result__thumb"><img src={img(p.image)} alt="" /></span>See {p.title}<span className="round"><Arrow /></span>
                  </Link>
                ) : <span className="result__link result__link--empty" />}
              </motion.li>
            )
          })}
        </Stagger>
      </Section>

      <section className="section">
        <header className="head"><WordReveal as="h2" className="h2" text={about.faqTitle} /></header>
        <div className="faq">
          <Reveal className="faq__intro" style={accentVars('blue')}>
            <motion.img className="faq__icon" src={icon('thinking')} alt="" animate={{ rotate: [0, -10, 0, 8, 0] }} transition={{ duration: 5, repeat: Infinity }} />
            <p>{about.faqIntro.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}</p>
            <motion.button className="pill pill--solid" onClick={() => openBrief()} whileHover={{ y: -2 }}>{about.faqCta}</motion.button>
          </Reveal>
          <Reveal delay={0.1}><Accordion items={about.faqs} island="Questions" /></Reveal>
        </div>
      </section>
    </>
  )
}
