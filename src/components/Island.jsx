import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, animate, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { site } from '../content.js'
import { useIsland, useBrief, img, Arrow, SPRING_SOFT } from '../lib/motion.jsx'

const NAV = [
  { to: '/', label: 'Home', color: '#cdbbff', width: 74 },
  { to: '/work', label: 'Works', color: '#ffe36e', width: 82 },
  { to: '/about', label: 'About', color: '#ffb3d1', width: 78 },
]

const swap = {
  initial: { y: 14, opacity: 0, filter: 'blur(4px)' },
  animate: { y: 0, opacity: 1, filter: 'blur(0px)' },
  exit: { y: -14, opacity: 0, filter: 'blur(4px)' },
  transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
}

// Keep both layers mounted. One spring drives width, dot shrink and label reveal.
function QuickLink({ item, current, expanded, delay, highlighted, onHighlight }) {
  const label = useRef(null)
  const progress = useMotionValue(0)
  const measured = useMotionValue(0)
  const reduce = useReducedMotion()
  const compact = current ? 21 : 17
  const width = useTransform(() => compact + (measured.get() - compact) * progress.get())
  const dot = useTransform(progress, [0, 1 / 2.6], [1, 0])
  const scale = useTransform(dot, v => v * (current ? 11 / 7 : 1))
  const opacity = useTransform(progress, [0.28, 0.78], [0, 1])
  const textScale = useTransform(progress, [0, 1], [0.86, 1])

  useEffect(() => {
    const measure = () => measured.set(label.current.offsetWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(label.current)
    return () => observer.disconnect()
  }, [measured])

  useEffect(() => {
    const target = expanded ? 1 : 0
    if (reduce) {
      progress.jump(target)
      return
    }
    const animation = animate(progress, target, {
      type: 'spring', stiffness: 240, damping: 15, delay, restDelta: 0.001,
    })
    return () => animation.stop()
  }, [expanded, delay, progress, reduce])

  return (
    <motion.div className="isl__link-wrap" style={{ width }}>
      <Link to={item.to} className="isl__link" aria-current={current ? 'page' : undefined}
        aria-label={item.label} onPointerEnter={onHighlight} onFocus={onHighlight}>
        {expanded && highlighted && <motion.span layoutId="isl-pill" className="isl__pill"
          transition={{ type: 'spring', stiffness: 400, damping: 25 }} />}
        <motion.i aria-hidden="true" className="isl__dot" style={{ background: item.color, opacity: dot, scale }} />
        <motion.span ref={label} className="isl__link-text" style={{ minWidth: item.width, opacity, scale: textScale }}>
          {item.label}
        </motion.span>
      </Link>
    </motion.div>
  )
}

export default function Island({ ready }) {
  const { section, hover, status, setStatus } = useIsland()
  const { openBrief } = useBrief()
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [reverse, setReverse] = useState(false)
  const [hovLink, setHovLink] = useState(null)
  const timer = useRef(null)
  const sample = useRef(null)
  const ref = useRef(null)
  const loc = useLocation()
  const active = loc.pathname.startsWith('/work/') ? '/work' : loc.pathname

  function cancelDelay() {
    clearTimeout(timer.current)
    timer.current = null
  }

  function collapse() {
    cancelDelay()
    setExpanded(false)
    setReverse(false)
    setHovLink(null)
  }

  function watchDots(e) {
    if (expanded || e.pointerType !== 'mouse') return
    const last = sample.current
    sample.current = { x: e.clientX, time: e.timeStamp }
    // A quick pass across the island should not open the links.
    if (last && Math.abs(e.clientX - last.x) / Math.max(1, e.timeStamp - last.time) > 0.35) cancelDelay()
    if (timer.current !== null) return
    const rect = ref.current.getBoundingClientRect()
    const fromRight = e.clientX > rect.left + rect.width / 2
    timer.current = setTimeout(() => {
      timer.current = null
      setReverse(fromRight)
      setExpanded(true)
    }, 110)
  }

  function leaveIsland() {
    cancelDelay()
    timer.current = setTimeout(() => {
      timer.current = null
      if (!ref.current?.querySelector('.isl__link:focus-visible')) collapse()
    }, 110)
  }

  useEffect(() => {
    collapse()
    return cancelDelay
  }, [loc.pathname])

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
  const menuToggle = {
    onClick: () => setOpen((o) => !o),
    'aria-expanded': open,
    'aria-controls': 'isl-menu',
  }
  let label
  if (open) label = { key: 'name', node: <b className="isl__name">{site.shortName}</b> }
  else if (ctx) label = { key: 'c' + ctx.title + ctx.sub, node: <span className="isl__ctx" title={[ctx.title, ctx.sub].filter(Boolean).join(' · ')}><b>{ctx.title}</b>{ctx.sub && <em>{ctx.sub}</em>}</span> }
  else if (status === 'updated') label = { key: 'upd', node: <span className="isl__upd"><i className="isl__check">✓</i>{site.updated}</span> }
  else label = { key: 'name', node: <b className="isl__name">{site.shortName}</b> }

  return (
    <motion.header
      ref={ref}
      data-work={active === '/work' || undefined}
      data-case={loc.pathname.startsWith('/work/') || undefined}
      data-expanded={expanded || undefined}
      className={`isl${open ? ' is-open' : ''}`}
      style={{ x: '-50%' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      onPointerEnter={cancelDelay}
      onPointerLeave={leaveIsland}
    >
      <motion.div layout className="isl__shell" transition={SPRING_SOFT} style={{ borderRadius: open ? 24 : 16 }}>
        <motion.div layout="position" className={`isl__bar${ready ? ' is-ready' : ''}`}>
          <div className="isl__id" data-cursor="hover">
            <motion.button
              className="isl__avatar"
              aria-label={open ? 'Close menu' : 'Open menu'}
              {...menuToggle}
              animate={{ backgroundColor: expanded && hovLink ? NAV.find((l) => l.to === hovLink).color : '#cdbbff' }}
              whileHover={{ scale: 1.2, rotate: -12 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            ><img src={img('avatar.png')} alt="" /></motion.button>
            <span className="isl__label">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={label.key} className="isl__label-in" {...swap}>
                  {label.key === 'name' ? (
                    <Link to="/" aria-label={`${site.shortName} — Home`} onClick={() => setOpen(false)}>{label.node}</Link>
                  ) : (
                    <button {...menuToggle}>{label.node}</button>
                  )}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
          <nav className="isl__links" aria-label="Quick links"
            onPointerEnter={watchDots} onPointerMove={watchDots}
            onPointerLeave={() => { cancelDelay(); sample.current = null; setHovLink(null) }}
            onFocus={e => {
              if (e.target.matches(':focus-visible')) {
                cancelDelay()
                setExpanded(true)
              }
            }}
            onBlur={e => {
              if (!e.currentTarget.contains(e.relatedTarget) && !ref.current.matches(':hover')) collapse()
            }}>
            {NAV.map((item, i) => (
              <QuickLink key={item.to} item={item} current={active === item.to}
                expanded={expanded} highlighted={(hovLink || active) === item.to}
                delay={(reverse ? NAV.length - i - 1 : i) * 0.018}
                onHighlight={() => setHovLink(item.to)} />
            ))}
          </nav>
          <motion.button className="isl__talk" onClick={() => openBrief()} whileTap={{ scale: 0.96 }} data-cursor="hover">
            <i className="live" />
            <span className="isl__roll"><span>Let’s talk</span><span aria-hidden="true">Let’s talk</span></span>
          </motion.button>
          <button className="isl__menu-btn" aria-label={open ? 'Close' : 'Menu'} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="isl-menu">
            <span className="isl__roll" aria-hidden="true"><span>Menu</span><span>Close</span></span>
            <span className="burger" aria-hidden="true"><i /><i /></span>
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
                    <NavLink to={to} end={to !== '/work'} className={({ isActive }) => (isActive ? 'is-current' : '')}>{t}</NavLink>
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
