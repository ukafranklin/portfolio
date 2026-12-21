import { createContext, Fragment, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { motion, animate, useInView, useReducedMotion, AnimatePresence } from 'motion/react'

// Easings measured from the Framer site
export const EASE = [0.22, 1, 0.36, 1] // soft expo-out used for reveals
export const EASE_FRAMER = [0.12, 0.23, 0.5, 1] // Framer appear rows
export const SPRING = { type: 'spring', bounce: 0.375, duration: 0.5 } // rolling digits
export const SPRING_SOFT = { type: 'spring', stiffness: 260, damping: 28 }

const BASE = import.meta.env.BASE_URL
export const img = (f) => `${BASE}img/${f}`
export const icon = (f) => `${BASE}icons/${f}.png`

/* ------------------------------------------------------------------ */
/* Reveal: fade + rise as an element enters the viewport        */
/* ------------------------------------------------------------------ */
export function Reveal({ as = 'div', delay = 0, y = 12, amount = 0.25, once = true, className, children, ...rest }) {
  const reduce = useReducedMotion()
  const M = motion[as] || motion.div
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0.68, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: Math.min(amount, 0.05), margin: '120px 0px' }}
      transition={{ duration: 0.36, ease: EASE, delay: Math.min(delay, 0.06) }}
      {...rest}
    >
      {children}
    </M>
  )
}

/* Stagger list helpers */
export const staggerParent = (stagger = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
})
export const riseChild = (y = 14) => ({
  hidden: { opacity: 0.7, y },
  show: { opacity: 1, y: 0, transition: { duration: 0.36, ease: EASE_FRAMER } },
})

export function Stagger({ as = 'div', stagger = 0.08, delay = 0, amount = 0.15, className, children, ...rest }) {
  const reduce = useReducedMotion()
  const M = motion[as] || motion.div
  return (
    <M
      className={className}
      variants={staggerParent(Math.min(stagger, 0.035), Math.min(delay, 0.06))}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: Math.min(amount, 0.05), margin: '120px 0px' }}
      {...rest}
    >
      {children}
    </M>
  )
}

/* ------------------------------------------------------------------ */
/* WordReveal: words rise out of a mask, one after another             */
/* ------------------------------------------------------------------ */
export function WordReveal({ text, as = 'span', className, delay = 0, stagger = 0.035, inView = true, start = true, render }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '140px 0px' })
  const go = start && (inView ? seen : true)
  const M = motion[as] || motion.span
  const words = String(text).split(' ')
  return (
    <M ref={ref} className={className} aria-label={String(text).replace(/\[\[|\]\]|\{|\}/g, '')}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="wr-mask" aria-hidden="true">
            <motion.span
              className="wr-word"
              initial={reduce ? false : { y: '135%', rotate: 4 }}
              animate={go ? { y: '0%', rotate: 0 } : undefined}
              transition={{ duration: 0.4, ease: EASE, delay: Math.min(0.16, delay + i * stagger) }}
            >
              {render ? render(w, i) : w}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </M>
  )
}

/* ------------------------------------------------------------------ */
/* CountUp: animates the number inside a string ("620K", "$16M", "24+") */
/* ------------------------------------------------------------------ */
export function CountUp({ value, duration = 1.4, className }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const m = String(value).match(/^([^\d]*)([\d.,]+)(.*)$/)
  const [shown, setShown] = useState(reduce || !m ? value : m[1] + '0' + m[3])
  useEffect(() => {
    if (!seen || reduce || !m) return
    const target = parseFloat(m[2].replace(/,/g, ''))
    const dec = (m[2].split('.')[1] || '').length
    const c = animate(0, target, {
      duration, ease: EASE,
      onUpdate: (v) => setShown(m[1] + v.toFixed(dec) + m[3]),
      onComplete: () => setShown(value),
    })
    return () => c.stop()
  }, [seen]) // eslint-disable-line
  return <span ref={ref} className={className}>{shown}</span>
}

/* ------------------------------------------------------------------ */
/* RollingNumber: each change slides the digits like an odometer       */
/* ------------------------------------------------------------------ */
export function RollingNumber({ value, className }) {
  const prev = useRef(value)
  const dir = value >= prev.current ? 1 : -1
  useEffect(() => { prev.current = value }, [value])
  return (
    <span className={`roll ${className || ''}`}>
      <AnimatePresence initial={false} mode="popLayout" custom={dir}>
        <motion.span
          key={value}
          custom={dir}
          variants={{
            enter: (d) => ({ y: d > 0 ? 22 : -22, opacity: 0.001 }),
            center: { y: 0, opacity: 1 },
            exit: (d) => ({ y: d > 0 ? -22 : 22, opacity: 0 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={SPRING}
          style={{ display: 'inline-block' }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Island context: what the floating top bar is showing                */
/* ------------------------------------------------------------------ */
// Values (change often) and actions (stable) live in separate contexts so that
// sections registering themselves never re-render when the label changes.
const IslandValue = createContext(null)
const IslandActions = createContext(null)

export function IslandProvider({ children }) {
  const [section, setSection] = useState(null) // the section crossing the middle of the screen
  const [hover, setHover] = useState(null) // from hovering / interacting
  const [status, setStatus] = useState(null) // 'updated' briefly after load
  const reg = useRef(new Map()) // id -> { el, label }
  const pointerX = useRef(-1)
  const current = useRef('')
  const raf = useRef(0)

  // Section boxes are cached in page coordinates and only re-measured when the
  // page resizes, so scrolling never forces a layout read (that was causing jank).
  const boxes = useRef(null)
  const remeasure = useCallback(() => {
    const y = window.scrollY, list = []
    reg.current.forEach((v) => {
      if (!v.el || !v.label) return
      const r = v.el.getBoundingClientRect()
      if (r.width > 0) list.push({ top: r.top + y, bottom: r.bottom + y, left: r.left, right: r.right, label: v.label })
    })
    boxes.current = list
  }, [])

  const measure = useCallback(() => {
    raf.current = 0
    if (!boxes.current) remeasure()
    const mid = window.scrollY + window.innerHeight / 2
    const hits = boxes.current.filter((b) => b.top <= mid && b.bottom >= mid)
    let pick = null
    if (hits.length === 1) pick = hits[0]
    else if (hits.length > 1) {
      // nested sections (a chapter inside a case study): the innermost wins.
      // side-by-side tiles of the same size: the one under the pointer, otherwise the left-most.
      const area = (h) => (h.right - h.left) * (h.bottom - h.top)
      const min = Math.min(...hits.map(area))
      const inner = hits.filter((h) => area(h) <= min * 1.15)
      pick = inner.find((h) => pointerX.current >= h.left && pointerX.current <= h.right) ||
        inner.sort((a, b) => a.left - b.left)[0]
    }
    const key = pick ? pick.label.title + '|' + (pick.label.sub || '') : ''
    if (key !== current.current) {
      current.current = key
      setSection(pick ? { ...pick.label, key } : null)
    }
  }, [remeasure])

  const schedule = useCallback(() => { if (!raf.current) raf.current = requestAnimationFrame(measure) }, [measure])

  useEffect(() => {
    const onMove = (e) => { pointerX.current = e.clientX; schedule() }
    const dirty = () => { boxes.current = null; schedule() }
    // page height changes (images loading, accordions, route changes) → re-measure once
    const ro = new ResizeObserver(dirty)
    ro.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', dirty)
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', dirty)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf.current)
    }
  }, [schedule])

  const actions = useMemo(() => ({
    setHover,
    setStatus,
    register: (id, el, label) => { reg.current.set(id, { el, label }); boxes.current = null; schedule() },
    unregister: (id) => { reg.current.delete(id); boxes.current = null; schedule() },
    reset: () => { setHover(null); current.current = ''; setSection(null); schedule() },
  }), [schedule])

  const value = useMemo(() => ({ section, hover, status }), [section, hover, status])
  return (
    <IslandActions.Provider value={actions}>
      <IslandValue.Provider value={value}>{children}</IslandValue.Provider>
    </IslandActions.Provider>
  )
}
export const useIsland = () => ({ ...useContext(IslandValue), ...useContext(IslandActions) })
export const useIslandActions = () => useContext(IslandActions)

let sectionId = 0
// Register a section: while it crosses the middle of the screen the island shows its label.
export function useIslandSection(ref, label) {
  const { register, unregister } = useContext(IslandActions)
  const id = useRef(0)
  if (!id.current) id.current = ++sectionId
  const key = label ? label.title + '|' + (label.sub || '') : ''
  useEffect(() => {
    if (!label) return
    register(id.current, ref.current, label)
    return () => unregister(id.current)
  }, [key]) // eslint-disable-line
}

// Hover helpers: spread onto any element
export function useIslandHover(label) {
  const { setHover } = useContext(IslandActions)
  return useMemo(() => ({
    onMouseEnter: () => setHover(label),
    onMouseLeave: () => setHover(null),
    onFocus: () => setHover(label),
    onBlur: () => setHover(null),
  }), [label?.title, label?.sub]) // eslint-disable-line
}

/* ------------------------------------------------------------------ */
/* Brief form context                                                  */
/* ------------------------------------------------------------------ */
const BriefCtx = createContext({ open: () => {} })
export function BriefProvider({ children }) {
  const [state, setState] = useState({ open: false, need: '' })
  const open = useCallback((need = '') => setState({ open: true, need }), [])
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), [])
  return <BriefCtx.Provider value={{ ...state, openBrief: open, closeBrief: close }}>{children}</BriefCtx.Provider>
}
export const useBrief = () => useContext(BriefCtx)

/* Small shared bits */
export const Arrow = ({ size = 12 }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true" className="arrow">
    <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
export const Icon = ({ name, className = 'ico', size }) =>
  name ? <img className={className} src={icon(name)} alt="" width={size || 22} height={size || 22} loading="lazy" decoding="async" /> : null
export const pad2 = (n) => String(n).padStart(2, '0')

/* Accent colours (hex so Motion can animate between them) */
export const ACC = {
  lilac: { bg: '#cdbbff', ink: '#3e2b8f', soft: '#e4daff' },
  yellow: { bg: '#ffe36e', ink: '#4d3b00', soft: '#fff0af' },
  pink: { bg: '#ffb3d1', ink: '#6e1d47', soft: '#ffd5e6' },
  blue: { bg: '#a9d8fd', ink: '#0b3a5e', soft: '#d6ecfe' },
  green: { bg: '#b9ecc7', ink: '#0f4d22', soft: '#dff7e4' },
}
export const accentVars = (a) => { const c = ACC[a] || ACC.lilac; return { '--a': c.bg, '--a-ink': c.ink, '--a-soft': c.soft } }
