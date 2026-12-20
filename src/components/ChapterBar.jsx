import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { pad2 } from '../lib/motion.jsx'

/* ------------------------------------------------------------------ */
/* Chapter bar: floating at the bottom, shows the current chapter.       */
/* Offsets are cached; scroll never forces a layout read.                */
/* ------------------------------------------------------------------ */
export function goToChapter(e, id) {
  e.preventDefault()
  const el = document.getElementById(id)
  if (!el) return
  el.focus({ preventScroll: true })
  const top = el.getBoundingClientRect().top + window.scrollY - 90
  const immediate = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (window.__lenis) window.__lenis.scrollTo(top, { immediate })
  else window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' })
}

export function ChapterBar({ items }) {
  const [active, setActive] = useState(items[0]?.id)
  const [progress, setProgress] = useState(0)
  const [show, setShow] = useState(false)
  useEffect(() => {
    let tops = [], from = 0, to = 1, raf = 0
    const measure = () => {
      const y = window.scrollY
      tops = items.map((it) => { const el = document.getElementById(it.id); return el ? el.getBoundingClientRect().top + y : Infinity })
      const body = document.querySelector('.cs-main')
      if (body) { const r = body.getBoundingClientRect(); from = r.top + y; to = r.bottom + y }
    }
    const tick = () => {
      raf = 0
      const y = window.scrollY, vh = window.innerHeight
      const line = y + vh * 0.4
      let cur = items[0]?.id
      tops.forEach((t, i) => { if (t <= line) cur = items[i].id })
      setActive(cur)
      setShow(y + vh * 0.6 > from && y + vh * 0.5 < to)
      setProgress(Math.min(1, Math.max(0, (y + vh * 0.4 - from) / Math.max(1, to - from))))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const ro = new ResizeObserver(() => { measure(); onScroll() })
    ro.observe(document.body)
    measure(); tick()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); ro.disconnect(); cancelAnimationFrame(raf) }
  }, [items])

  // keep the active chip in view on small screens
  useEffect(() => {
    const el = document.querySelector(`.cbar a[data-id="${active}"]`)
    const box = el?.parentElement?.parentElement
    if (el && box && box.scrollWidth > box.clientWidth) box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' })
  }, [active])

  return (
    <motion.nav
      className="cbar"
      aria-label="Case study chapters"
      initial={false}
      animate={{ y: show ? 0 : 90, opacity: show ? 1 : 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
      style={{ x: '-50%', pointerEvents: show ? 'auto' : 'none' }}
    >
      <ol>
        {items.map((it, i) => (
          <li key={it.id}>
            <a href={`#${it.id}`} data-id={it.id} onClick={(e) => goToChapter(e, it.id)} className={active === it.id ? 'is-active' : ''}>
              {active === it.id && <motion.i layoutId="cbar-pill" className="cbar__pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className="cbar__n">{pad2(i + 1)}</span><span className="cbar__t">{it.label}</span>
            </a>
          </li>
        ))}
      </ol>
      <span className="cbar__prog"><motion.i style={{ scaleX: progress }} /></span>
    </motion.nav>
  )
}
