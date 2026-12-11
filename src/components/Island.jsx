import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { site } from '../content.js'
import { useIsland, useBrief, img, Arrow, SPRING_SOFT } from '../lib/motion.jsx'

const NAV = [
  { to: '/', label: 'Home', color: '#cdbbff' },
  { to: '/work', label: 'Works', color: '#ffe36e' },
  { to: '/about', label: 'About', color: '#ffb3d1' },
]

const swap = {
  initial: { y: 14, opacity: 0, filter: 'blur(4px)' },
  animate: { y: 0, opacity: 1, filter: 'blur(0px)' },
  exit: { y: -14, opacity: 0, filter: 'blur(4px)' },
  transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
}

export default function Island({ ready }) {
  const { section, hover, status, setStatus } = useIsland()
  const { openBrief } = useBrief()
  const [open, setOpen] = useState(false)
  const [hot, setHot] = useState(false)
  const [links, setLinks] = useState(false) // dots expanded into links
  const [hovLink, setHovLink] = useState(null)
  const ref = useRef(null)
  const loc = useLocation()

  // "Updated" status for a moment after the page appears, then the name
  useEffect(() => {
    if (!ready) return
    // name first (the loader lands on it), then a short "Updated" status, then the name again
    const t1 = setTimeout(() => setStatus('updated'), 1400)
    const t2 = setTimeout(() => setStatus(null), 3800)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [ready]) // eslint-disable-line

  useEffect(() => setOpen(false), [loc.pathname])
  useEffect(() => {
    const key = (e) => e.key === 'Escape' && setOpen(false)
    const click = (e) => open && ref.current && !ref.current.contains(e.target) && setOpen(false)
    window.addEventListener('keydown', key)
    window.addEventListener('pointerdown', click)
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('pointerdown', click) }
  }, [open])

  const ctx = hover || section
  let label
  if (open) label = { key: 'name', node: <b className="isl__name">{site.shortName}</b> }
  else if (ctx) label = { key: 'c' + ctx.title + ctx.sub, node: <span className="isl__ctx"><b>{ctx.title}</b>{ctx.sub && <em>{ctx.sub}</em>}</span> }
  else if (status === 'updated') label = { key: 'upd', node: <span className="isl__upd"><i className="isl__check">✓</i>{site.updated}</span> }
  else label = { key: 'name', node: <b className="isl__name">{site.shortName}</b> }

  return (
    <motion.header
      ref={ref}
      className={`isl${open ? ' is-open' : ''}`}
      style={{ x: '-50%' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      onMouseEnter={() => setHot(true)}
      onMouseLeave={() => { setHot(false); setLinks(false); setHovLink(null) }}
    >
      <motion.div layout className="isl__shell" transition={SPRING_SOFT} style={{ borderRadius: open ? 24 : 16 }}>
        <motion.div layout="position" className={`isl__bar${ready ? ' is-ready' : ''}`}>
          <button className="isl__id" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="isl-menu" data-cursor="hover">
            <motion.span
              className="isl__avatar"
              animate={{ backgroundColor: hovLink ? NAV.find((l) => l.to === hovLink).color : '#cdbbff' }}
              whileHover={{ scale: 1.2, rotate: -12 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            ><img src={img('avatar.png')} alt="" /></motion.span>
            <span className="isl__label">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={label.key} className="isl__label-in" {...swap}>{label.node}</motion.span>
              </AnimatePresence>
            </span>
          </button>
          <motion.nav layout className={`isl__links${links ? ' is-open' : ''}`} aria-label="Quick links" onMouseEnter={() => setLinks(true)} onFocus={() => setLinks(true)} transition={SPRING_SOFT}>
            {NAV.map((l, i) => (
              <motion.div layout key={l.to} className="isl__link-wrap" transition={SPRING_SOFT}>
                <Link
                  to={l.to}
                  className={`isl__link${loc.pathname === l.to ? ' is-current' : ''}`}
                  onMouseEnter={() => setHovLink(l.to)}
                  tabIndex={links ? 0 : -1}
                  aria-label={l.label}
                >
                  {links && hovLink === l.to && <motion.span layoutId="isl-pill" className="isl__pill" transition={SPRING_SOFT} />}
                  <AnimatePresence mode="popLayout" initial={false}>
                    {links ? (
                      <motion.span key="t" className="isl__link-text" initial={{ opacity: 0, scale: 0.6, filter: 'blur(4px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 0.6, filter: 'blur(4px)' }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1], delay: i * 0.03 }}>{l.label}</motion.span>
                    ) : (
                      <motion.i key="d" className="isl__dot" style={{ background: l.color }} initial={{ scale: 0 }} animate={{ scale: 1, y: hot ? [0, -4, 0] : 0 }} exit={{ scale: 0 }} transition={{ scale: { type: 'spring', stiffness: 500, damping: 25 }, y: { duration: 0.5, delay: i * 0.07 } }} />
                    )}
                  </AnimatePresence>
                </Link>
              </motion.div>
            ))}
          </motion.nav>
          <motion.button className="isl__talk" onClick={() => openBrief()} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} data-cursor="hover">
            <i className="live" />Let’s talk
          </motion.button>
          <button className="isl__menu-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="isl-menu">
            Menu<span className="burger" aria-hidden="true"><i /><i /></span>
          </button>
        </motion.div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="isl-menu"
              data-lenis-prevent
              className="isl__panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <nav className="isl__nav" aria-label="Main">
                {[['/', 'Home'], ['/work', 'Works'], ['/about', 'About']].map(([to, t], i) => (
                  <motion.div key={to} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                    <NavLink to={to} end className={({ isActive }) => (isActive ? 'is-current' : '')}>{t}</NavLink>
                  </motion.div>
                ))}
              </nav>
              <motion.div className="isl__meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.22 }}>
                <span className="pill pill--status"><i className="live" />{site.available}</span>
                <span>{site.city}</span>
                <span className="isl__socials">{site.socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noopener">{s.label}</a>)}</span>
              </motion.div>
              <motion.button className="isl__start" onClick={() => { setOpen(false); openBrief() }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26, duration: 0.5, ease: [0.22, 1, 0.36, 1] }} whileHover={{ scale: 1.015 }}>
                <span>Start a project</span><small>I’ll respond within 48 hours.</small><Arrow size={18} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      <Link to="/" className="sr-only">Home</Link>
    </motion.header>
  )
}
