import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'motion/react'
import { site } from '../content.js'
import { Reveal, WordReveal, RollingNumber, Icon, Arrow, img, useBrief, useIslandSection, EASE, Stagger, riseChild } from '../lib/motion.jsx'

function Clock() {
  const fmt = () => {
    try { return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: site.timezone }).format(new Date()) }
    catch { return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' }).format(new Date()) }
  }
  const [t, setT] = useState(fmt)
  useEffect(() => { const i = setInterval(() => setT(fmt()), 15000); return () => clearInterval(i) }, []) // eslint-disable-line
  return <span>{t}</span>
}


/* Profile card: the head pops out of its circle and tilts towards the pointer */
function Profile() {
  const [on, setOn] = useState(false)
  const [tilt, setTilt] = useState(0)
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setTilt(((e.clientX - r.left) / r.width - 0.5) * -16)
  }
  return (
    <Link className={`profile${on ? ' is-on' : ''}`} to="/about" data-cursor="hover" onMouseEnter={() => setOn(true)} onMouseLeave={() => { setOn(false); setTilt(0) }} onMouseMove={move}>
      <span className="profile__avatar">
        <motion.img src={img('avatar-large.png')} alt="" animate={on ? { scale: 1.16, y: '-12%', rotate: tilt } : { scale: 1, y: '0%', rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }} />
      </span>
      <span className="profile__text">
        <span className="profile__swap">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.b key={on ? 'h' : 'n'} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.25, ease: EASE }}>{on ? 'Say hello' : site.fullName}</motion.b>
          </AnimatePresence>
        </span>
        <small>{site.role}</small>
      </span>
      <motion.span className="round" animate={on ? { backgroundColor: '#3B5BFF', color: '#ffffff', rotate: 45 } : { backgroundColor: '#ffffff', color: '#0e0e0e', rotate: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}><Arrow /></motion.span>
    </Link>
  )
}

export function Contact() {
  const { openBrief } = useBrief()
  const ref = useRef(null)
  const callRef = useRef(null)
  const opts = site.callMinutes
  const [idx, setIdx] = useState(0)
  const seen = useInView(callRef, { once: true, amount: 0.6 })
  const [copied, setCopied] = useState(false)
  useIslandSection(ref, { title: 'Contact', sub: `${site.city}, UK` })

  // Rolls from the shortest call up to the default when it scrolls into view
  useEffect(() => {
    if (!seen) return
    const target = Math.max(0, opts.indexOf(site.callDefault))
    const t = setTimeout(() => setIdx(target), 450)
    return () => clearTimeout(t)
  }, [seen]) // eslint-disable-line

  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email) } catch { /* ignore */ }
    setCopied(true); setTimeout(() => setCopied(false), 1600)
  }

  const Book = site.bookingUrl ? motion.a : motion.button
  const bookProps = site.bookingUrl ? { href: site.bookingUrl, target: '_blank', rel: 'noopener' } : { type: 'button', onClick: () => openBrief() }

  return (
    <section className="contact" id="contact" ref={ref} aria-labelledby="contact-title">
      <div className="contact__left">
        <WordReveal as="h2" className="contact__title" text={site.contactTitle} />
        <Reveal delay={0.25}>
          <motion.button className="copy" onClick={copy} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
            <Icon name="envelope" className="copy__icon" size={34} />
            <span>
              <small>{copied ? 'Copied' : 'Copy email'}</small>
              <b>{site.email}</b>
            </span>
          </motion.button>
        </Reveal>
      </div>

      <Stagger className="contact__grid" stagger={0.1}>
        <motion.div className="call" ref={callRef} variants={riseChild()}>
          <span className="call__label"><Icon name="speech" />Intro call</span>
          <div className="call__row">
            <p className="call__time"><b><RollingNumber value={opts[idx]} /></b> <span>min</span></p>
            <span className="call__step">
              <motion.button whileTap={{ scale: 0.85 }} disabled={idx >= opts.length - 1} onClick={() => setIdx((i) => Math.min(opts.length - 1, i + 1))} aria-label="Longer call">
                <svg viewBox="0 0 16 16" width="12" height="12"><path d="m4 10 4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </motion.button>
              <motion.button whileTap={{ scale: 0.85 }} disabled={idx <= 0} onClick={() => setIdx((i) => Math.max(0, i - 1))} aria-label="Shorter call">
                <svg viewBox="0 0 16 16" width="12" height="12"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </motion.button>
            </span>
            <Book className="btn btn--white" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} {...bookProps}>Book a call</Book>
          </div>
          <span className="call__bars" aria-hidden="true">
            {opts.map((_, i) => <motion.i key={i} animate={{ backgroundColor: i <= idx ? '#3B5BFF' : '#3a3a3a', scaleX: i <= idx ? 1 : 0.85 }} transition={{ duration: 0.35, ease: EASE }} />)}
          </span>
        </motion.div>

        <motion.div className="profile-wrap" variants={riseChild()}>
          <Profile />
        </motion.div>

        <motion.button className="note" onClick={() => openBrief()} variants={riseChild()} whileHover={{ y: -3 }}>
          <span className="note__time"><Icon name="sun" size={20} /><Clock />&nbsp;in {site.city}</span>
          <span className="note__text">{site.contactText}</span>
        </motion.button>
      </Stagger>
    </section>
  )
}

export function Footer() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  // The big word fills in from faint to solid as the footer arrives
  const op = useTransform(scrollYProgress, [0, 0.85], [0.12, 1])
  const y = useTransform(scrollYProgress, [0, 1], [60, 0])
  return (
    <footer className="footer" ref={ref}>
      <div className="footer__inner">
        <motion.div style={{ opacity: op, y }}>
          <Link to="/" className="footer__word" aria-label="Home">
            {site.wordmark.split('').map((l, i) => (
              <motion.span key={i} whileHover={{ y: -14 }} transition={{ type: 'spring', stiffness: 400, damping: 14 }}>{l}</motion.span>
            ))}
          </Link>
        </motion.div>
        <div className="footer__cards">
          <nav className="footer__card" aria-label="Footer">
            <Link to="/">Home</Link><Link to="/work">Works</Link><Link to="/about">About</Link>
          </nav>
          <div className="footer__card">
            {site.socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noopener">{s.label} <Arrow /></a>)}
          </div>
        </div>
      </div>
      <div className="footer__base">
        <span>© {new Date().getFullYear()} {site.fullName}</span>
        <button onClick={() => (window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0, behavior: 'smooth' }))}>Back to top ↑</button>
      </div>
    </footer>
  )
}
