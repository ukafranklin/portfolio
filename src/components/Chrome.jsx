import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useReducedMotion } from 'motion/react'
import { site } from '../content.js'
import { EASE } from '../lib/motion.jsx'

/* ------------------------------------------------------------------ */
/* Loader: a giant version of the nav island. The wordmark rises in,  */
/* the island shrinks up off the page, then docks into the real nav   */
/* while "Franklin" scales down into the nav's name.                   */
/* ------------------------------------------------------------------ */
const LOADER_EASE = [0.76, 0, 0.24, 1]
const HOLD = 560 // wordmark has finished rising
const MOVE = 0.6 // one continuous shrink from full screen into the nav
export function Loader({ onReveal, onDone }) {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState('in') // in → go → fade → gone
  const [vp] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }))
  const [dock, setDock] = useState({ w: 322, h: 52, dx: -62, scale: 0.18 })
  const word = useRef(null)

  useEffect(() => {
    if (reduce) { onReveal(); onDone?.(); setPhase('gone'); return }
    const timers = [
      setTimeout(() => {
        // measure the (still hidden) nav so the loader lands exactly on it
        const shell = document.querySelector('.isl__shell')
        const name = document.querySelector('.isl__name')
        const wordPx = word.current ? parseFloat(getComputedStyle(word.current).fontSize) : 132
        if (shell && name) {
          const sr = shell.getBoundingClientRect(), n = name.getBoundingClientRect()
          setDock({ w: sr.width, h: sr.height, dx: n.left + n.width / 2 - (sr.left + sr.width / 2), scale: parseFloat(getComputedStyle(name).fontSize) / wordPx })
        }
        setPhase('go'); onReveal()
      }, HOLD),
      setTimeout(() => onDone?.(), HOLD + MOVE * 800),
      setTimeout(() => setPhase('fade'), HOLD + MOVE * 1000),
      setTimeout(() => setPhase('gone'), HOLD + MOVE * 1000 + 300),
    ]
    return () => timers.forEach(clearTimeout)
  }, []) // eslint-disable-line
  if (phase === 'gone') return null

  const docked = phase !== 'in'
  const big = Math.min(vp.w * 0.12, 190)
  // height runs the whole time; width joins in partway, so the shape never stops
  const tH = { duration: MOVE, ease: [0.7, 0, 0.2, 1] }
  const tW = { duration: MOVE * 0.6, delay: MOVE * 0.4, ease: [0.55, 0, 0.2, 1] }
  const tR = { duration: MOVE, times: [0, 0.35, 1], ease: 'easeInOut' }

  return (
    <motion.div
      className={`loader${docked ? ' is-docked' : ''}`}
      style={{ x: '-50%' }}
      initial={false}
      animate={{ width: docked ? dock.w : vp.w, height: docked ? dock.h : vp.h, opacity: phase === 'fade' ? 0 : 1 }}
      transition={{ height: tH, width: tW, opacity: { duration: 0.28 } }}
      aria-hidden="true"
    >
      <motion.div
        className="loader__shape"
        initial={false}
        animate={docked ? { borderBottomLeftRadius: [0, big, 16], borderBottomRightRadius: [0, big, 16] } : { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}
        transition={tR}
      >
        <motion.div
          ref={word}
          className="loader__word"
          initial={false}
          animate={docked ? { scale: dock.scale, x: dock.dx, opacity: 0 } : { scale: 1, x: 0, opacity: 1 }}
          transition={{ scale: tH, x: tW, opacity: { duration: MOVE * 0.4, delay: MOVE * 0.45, ease: 'easeOut' } }}
        >
          {site.shortName.split('').map((l, i) => (
            <span className="loader__mask" key={i}>
              <motion.span initial={{ y: '115%' }} animate={{ y: '0%' }} transition={{ duration: 0.38, ease: EASE, delay: 0.04 + i * 0.022 }}>{l}</motion.span>
            </span>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/* Route curtain: sweeps up over the old page, then off the top        */
/* ------------------------------------------------------------------ */
export function Curtain({ trigger }) {
  const reduce = useReducedMotion()
  if (reduce) return null
  return (
    <AnimatePresence>
      {trigger && (
        <motion.div
          key={trigger}
          className="curtain"
          initial={{ y: '112%' }}
          animate={{ y: ['112%', '0%', '0%', '-112%'] }}
          transition={{ duration: 0.95, times: [0, 0.4, 0.5, 1], ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <svg className="curtain__top" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 10 Q50 -10 100 10Z" /></svg>
          <svg className="curtain__bottom" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 0 H100 Q50 20 0 0Z" /></svg>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ------------------------------------------------------------------ */
/* Custom cursor: a dot that trails the pointer and grows over targets */
/* ------------------------------------------------------------------ */
export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState('dot') // dot | hover | view | text
  const [label, setLabel] = useState('')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 700, damping: 45, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 700, damping: 45, mass: 0.4 })
  const reduce = useReducedMotion()

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine || reduce) return
    setEnabled(true)
    document.documentElement.classList.add('has-cursor')
    let px = -1, py = -1, idle = 0
    const pick = (target) => {
      const t = target && target.closest && target.closest('[data-cursor], a, button, input, textarea, label, summary')
      if (!t) { setMode('dot'); return }
      const c = t.getAttribute('data-cursor')
      if (c === 'view') { setMode('view'); setLabel(t.getAttribute('data-cursor-label') || 'View') }
      else if (t.matches('input, textarea')) setMode('text')
      else setMode('hover')
    }
    const move = (e) => { px = e.clientX; py = e.clientY; x.set(px); y.set(py); pick(e.target) }
    // scrolling moves content under a still pointer: re-check once scrolling settles
    const onScroll = () => { clearTimeout(idle); idle = setTimeout(() => { if (px >= 0) pick(document.elementFromPoint(px, py)) }, 90) }
    const leave = () => { x.set(-100); y.set(-100) }
    window.addEventListener('pointermove', move)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('scroll', onScroll); clearTimeout(idle); document.removeEventListener('pointerleave', leave); document.documentElement.classList.remove('has-cursor') }
  }, []) // eslint-disable-line

  if (!enabled) return null
  const size = mode === 'view' ? 72 : mode === 'hover' ? 38 : mode === 'text' ? 4 : 10
  return (
    <motion.div className={`cursor cursor--${mode}`} style={{ x: sx, y: sy }} aria-hidden="true">
      <motion.span className="cursor__blob" animate={{ width: size, height: mode === 'text' ? 22 : size }} transition={{ type: 'spring', stiffness: 420, damping: 30 }}>
        <AnimatePresence>{mode === 'view' && <motion.b initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}>{label}</motion.b>}</AnimatePresence>
      </motion.span>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/* Progressive blur pinned to the bottom of the screen                  */
/* ------------------------------------------------------------------ */
export function EdgeBlur() {
  // fades out at the very bottom of the page so it never covers the footer's last line
  const [atEnd, setAtEnd] = useState(false)
  useEffect(() => {
    // page height is cached (ResizeObserver) so the scroll handler never reads layout
    let height = document.documentElement.scrollHeight, raf = 0
    const check = () => { raf = 0; setAtEnd(window.scrollY + window.innerHeight >= height - 160) }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check) }
    const ro = new ResizeObserver(() => { height = document.documentElement.scrollHeight; onScroll() })
    ro.observe(document.body)
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); ro.disconnect(); cancelAnimationFrame(raf) }
  }, [])
  return (
    <div className="edge-blur" aria-hidden="true" style={{ opacity: atEnd ? 0 : 1 }}>
      {[1.5, 4, 8].map((b, i) => {
        const m = `linear-gradient(to bottom, transparent ${i * 30}%, #000 ${i * 30 + 35}%)`
        return <div key={i} style={{ backdropFilter: `blur(${b}px)`, WebkitBackdropFilter: `blur(${b}px)`, maskImage: m, WebkitMaskImage: m }} />
      })}
    </div>
  )
}
