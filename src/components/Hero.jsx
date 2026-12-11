import { useEffect, useRef, useState, Fragment } from 'react'
import { createFabric } from './Fabric.js'
import { motion, useAnimationFrame, useInView, useReducedMotion, animate } from 'motion/react'
import { EASE, img } from '../lib/motion.jsx'

/*
  Infinite zoom strip (rebuild of the Framer "Lewis_Hero" component).

  Every image sits on one curve: left edge X(u) = -ln(1 - K·u) / C, as a fraction of the
  strip width. Width = X(u + 1) - X(u), so neighbours always touch and each image is a
  bit bigger than the one before it, exploding off the right edge. Time (and scrolling)
  pushes every image along the curve, so new ones keep emerging from the left.
*/
const C = 1.8
const K = 0.14
const X = (u) => -Math.log(1 - K * u) / C
const U_MAX = (1 - Math.exp(-C)) / K // left edge reaches the right side of the strip
const BASE = 0.5 // rendered size of each square, as a fraction of the strip width (scaled by transform)
const DRIFT = 0.17 // units per second at rest (≈4% growth per second, as measured)
const SCROLL_BOOST = 0.0015 // units per scrolled pixel
const INTRO = 2.6 // units covered by the intro zoom

export function ZoomStrip({ images, start }) {
  const wrap = useRef(null)
  const canvas = useRef(null)
  const items = useRef([])
  const fabric = useRef(null)
  const phase = useRef(-INTRO)
  const size = useRef({ w: 1440, h: 800 })
  const lastY = useRef(0)
  const st = useRef({ dragging: false, px: 0, py: 0, vel: 0, bend: 0, bendV: 0, prevPhase: -INTRO, speed: 0, hoverX: -1, hoverY: -1, zooms: [], time: 0 })
  const [gl, setGl] = useState(false)
  const [grab, setGrab] = useState(false)
  const reduce = useReducedMotion()
  const inView = useInView(wrap, { margin: '0px 0px' })
  const n = images.length

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => {
      size.current = { w: e.contentRect.width, h: e.contentRect.height }
      fabric.current?.resize(e.contentRect.width, e.contentRect.height)
    })
    if (wrap.current) ro.observe(wrap.current)
    lastY.current = window.scrollY
    if (!reduce && canvas.current) {
      const f = createFabric(canvas.current)
      if (f) {
        fabric.current = f
        f.load(images.map((src) => img(src)))
        f.resize(wrap.current.clientWidth, wrap.current.clientHeight)
        setGl(true)
      }
    }
    return () => ro.disconnect()
  }, []) // eslint-disable-line

  // Intro: a fast zoom that settles into the slow drift
  useEffect(() => {
    if (!start) return
    if (reduce) { phase.current = 0; render(); return }
    const from = phase.current
    const c = animate(0, INTRO, { duration: 2.2, ease: EASE, onUpdate: (v) => { if (!st.current.dragging) phase.current = from + v } })
    return () => c.stop()
  }, [start]) // eslint-disable-line

  function layout() {
    const { w: W } = size.current
    const out = []
    for (let i = 0; i < n; i++) {
      let u = (i + phase.current) % n
      if (u < 0) u += n
      u = U_MAX - n + u
      const x = X(u) * W
      const w = (X(u + 1) - X(u)) * W
      out.push({ i, x, y: 0, w, h: w })
    }
    return out
  }

  function render() {
    const list = layout()
    const s = st.current
    if (fabric.current) {
      list.forEach((it) => {
        const over = s.hoverX >= it.x && s.hoverX <= it.x + it.w && s.hoverY >= 0 && s.hoverY <= it.h
        const z = s.zooms[it.i] || 1
        s.zooms[it.i] = z + ((over ? 1.07 : 1) - z) * 0.12
        it.zoom = s.zooms[it.i]
      })
      fabric.current.draw(list, s.bend, Math.min(18, Math.abs(s.bend) * 0.08), s.time)
      return
    }
    const W = size.current.w
    const base = W * BASE
    list.forEach((it) => {
      const el = items.current[it.i]
      if (!el) return
      el.style.transform = `translate3d(${it.x.toFixed(2)}px,0,0) scale(${(it.w / base).toFixed(4)})`
      el.style.width = el.style.height = base + 'px'
      el.style.visibility = it.x > W + 2 || it.x + it.w < -2 ? 'hidden' : 'visible'
    })
  }

  useAnimationFrame((_, delta) => {
    const y = window.scrollY
    const dy = Math.abs(y - lastY.current)
    lastY.current = y
    if (!inView || reduce) return
    const dt = Math.min(delta, 64) / 1000
    const s = st.current
    s.time += dt
    if (start && !s.dragging) {
      phase.current += DRIFT * dt + Math.min(dy, 200) * SCROLL_BOOST + s.vel * dt
      s.vel *= Math.pow(0.04, dt) // momentum after a drag fades out
    }
    // how fast the images are travelling (minus the resting drift) drives the sway
    const speed = (phase.current - s.prevPhase) / Math.max(dt, 0.001)
    s.prevPhase = phase.current
    s.speed += (speed - s.speed) * 0.2
    const target = Math.max(-120, Math.min(120, -(s.speed - DRIFT) * size.current.w * 0.03))
    // spring the bend towards its target so it overshoots and settles like cloth
    s.bendV += (target - s.bend) * 120 * dt
    s.bendV *= Math.pow(0.002, dt)
    s.bend += s.bendV * dt
    render()
  })

  const DRAG = 0.006 // units of zoom per dragged pixel
  const onDown = (e) => {
    if (!gl) return
    const s = st.current
    s.dragging = true; s.px = e.clientX; s.py = e.clientY; s.vel = 0
    e.currentTarget.setPointerCapture(e.pointerId)
    setGrab(true)
  }
  const onMove = (e) => {
    const s = st.current
    const r = wrap.current.getBoundingClientRect()
    s.hoverX = e.clientX - r.left; s.hoverY = e.clientY - r.top
    if (!s.dragging) return
    const dx = e.clientX - s.px, dy = e.clientY - s.py
    s.px = e.clientX; s.py = e.clientY
    const d = (dy - dx) * DRAG
    phase.current += d
    s.vel = s.vel * 0.6 + (d / 0.016) * 0.4
  }
  const onUp = (e) => {
    const s = st.current
    if (!s.dragging) return
    s.dragging = false
    try { e.currentTarget.releasePointerCapture(e.pointerId) } catch { /* ignore */ }
    setGrab(false)
  }
  const onLeave = () => { st.current.hoverX = -1; st.current.hoverY = -1 }

  return (
    <div className={`zoom${grab ? ' is-grabbing' : ''}`} ref={wrap} aria-hidden="true">
      <canvas
        ref={canvas}
        className="zoom__canvas"
        style={{ display: gl ? 'block' : 'none', visibility: inView ? 'visible' : 'hidden' }}
        data-cursor="view"
        data-cursor-label={grab ? 'Drag' : 'Drag'}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={onLeave}
      />
      {!gl && images.map((f, i) => (
        <div key={f + i} className="zoom__item" ref={(el) => (items.current[i] = el)}>
          <img src={img(f)} alt="" decoding="async" loading={i < 6 ? 'eager' : 'lazy'} draggable="false" />
        </div>
      ))}
    </div>
  )
}

/* Headline: lines rise out of a mask, then the highlight chips pop in. */
export function HeroTitle({ lines, start }) {
  const reduce = useReducedMotion()
  let chip = 0
  return (
    <h1 className="hero__title" aria-label={lines.join(' ').replace(/\[\[|\]\]/g, '')}>
      {lines.map((line, li) => (
        <span className="hero__line" key={li} aria-hidden="true">
          <motion.span
            className="hero__line-in"
            initial={reduce ? false : { y: '105%' }}
            animate={start ? { y: '0%' } : undefined}
            transition={{ duration: 1, ease: EASE, delay: 0.15 + li * 0.09 }}
          >
            {line.split(/(\[\[.+?\]\])/).map((part, pi) => {
              const m = part.match(/^\[\[(.+)\]\]$/)
              if (!m) return <Fragment key={pi}>{part}</Fragment>
              const d = 0.75 + chip++ * 0.12
              return (
                <motion.mark
                  key={pi}
                  className="hl"
                  initial={reduce ? false : { backgroundSize: '0% 100%', scale: 0.85, color: '#0e0e0e' }}
                  animate={start ? { backgroundSize: '100% 100%', scale: 1, color: '#ffffff' } : undefined}
                  transition={{ backgroundSize: { duration: 0.7, ease: EASE, delay: d }, color: { duration: 0.35, delay: d + 0.25 }, scale: { type: 'spring', bounce: 0.5, duration: 0.6, delay: d } }}
                  whileHover={{ scale: 1.04, rotate: -1.5 }}
                >
                  {m[1]}
                </motion.mark>
              )
            })}
          </motion.span>
        </span>
      ))}
    </h1>
  )
}
