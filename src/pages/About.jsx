import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { about, getProject } from '../content.js'
import Accordion from '../components/Accordion.jsx'
import { Reveal, Stagger, riseChild, WordReveal, CountUp, Icon, Arrow, img, icon, pad2, useBrief, useIslandSection, accentVars } from '../lib/motion.jsx'

function Section({ label, className, children }) {
  const ref = useRef(null)
  useIslandSection(ref, label)
  return <section ref={ref} className={className}>{children}</section>
}

/* Big image: the frame opens up and the photo settles as you scroll to it */
function BigImage() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const inset = useTransform(scrollYProgress, [0, 1], [8, 0])
  const clip = useTransform(inset, (v) => `inset(${v}% ${v}% ${v}% ${v}% round 12px)`)
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1])
  return (
    <motion.figure ref={ref} className="bigimg" style={reduce ? undefined : { clipPath: clip }}>
      <motion.img src={img(about.image)} alt="" style={reduce ? undefined : { scale }} loading="lazy" />
      <figcaption className="pill pill--white">{about.imageCaption}</figcaption>
    </motion.figure>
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
      <Reveal as="p" className="about-statement">{about.statement}</Reveal>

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
                <div className="service__art">
                  <img src={img(s.photo)} alt="" loading="lazy" decoding="async" />
                </div>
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
