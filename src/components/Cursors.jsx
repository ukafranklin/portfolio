import { Fragment, useEffect, useRef, useState } from 'react'
import { motion, useAnimate, useInView, useReducedMotion } from 'motion/react'
import { icon, EASE } from '../lib/motion.jsx'

/*
  Statement with "multiplayer" cursors, rebuilt from the Framer "Statement Cursors" component:
  the text rises in, three cursors pop in near the end of the sentence, the first one glides
  to the {highlighted} word and selects it, then they drift away one by one while the last
  one stays parked and idles.
*/
const COLORS = { yellow: ['#ffe36e', '#4d3b00'], pink: ['#ffb3d1', '#6e1d47'], lilac: ['#cdbbff', '#3e2b8f'], blue: ['#a9d8fd', '#0b3a5e'], green: ['#b9ecc7', '#0f4d22'] }

function Pointer({ color }) {
  return (
    <svg className="mp__arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M1.5 1.2 14 6.3 8.3 8.2 6.3 14z" fill={color} stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  )
}

export default function StatementCursors({ text, cursors }) {
  const wrap = useRef(null)
  const target = useRef(null)
  const end = useRef(null)
  const [scope, animateEl] = useAnimate()
  const inView = useInView(wrap, { once: true, margin: '140px 0px' })
  const reduce = useReducedMotion()
  const [hl, setHl] = useState(false)

  const words = text.split(' ')

  useEffect(() => {
    if (!inView || reduce) { if (reduce) setHl(true); return }
    let cancelled = false
    const wait = (ms) => new Promise((r) => setTimeout(r, ms))
    const run = async () => {
      await wait(1100) // let the words finish rising before measuring
      if (cancelled || !wrap.current) return
      const box = wrap.current.getBoundingClientRect()
      const t = target.current.getBoundingClientRect()
      const e = end.current.getBoundingClientRect()
      const ex = e.right - box.left, ey = e.bottom - box.top
      const tx = t.right - box.left - 8, ty = t.bottom - box.top - 12
      const sel = (i) => `[data-mp="${i}"]`
      // start positions: clustered around the end of the sentence
      const starts = [[ex - 70, ey + 10], [ex + 4, ey - 30], [ex - 8, ey]]
      starts.forEach(([x, y], i) => animateEl(sel(i), { x, y }, { duration: 0 }))
      cursors.forEach((_, i) => animateEl(sel(i), { opacity: 1, scale: 1 }, { type: 'spring', bounce: 0.5, duration: 0.5, delay: i * 0.12 }))
      await wait(700)
      if (cancelled) return
      await animateEl(sel(0), { x: tx, y: ty }, { duration: 1.1, ease: [0.45, 0, 0.2, 1] })
      if (cancelled) return
      setHl(true)
      await wait(1900)
      if (cancelled) return
      animateEl(sel(1), { x: ex + 90, y: ey - 60, opacity: 0 }, { duration: 0.9, ease: EASE })
      await wait(500)
      animateEl(sel(0), { x: tx + 40, y: ty + 36 }, { duration: 1, ease: EASE })
      await wait(1400)
      if (cancelled) return
      setHl(false)
      await wait(800)
      animateEl(sel(0), { x: tx - 40, y: ty + 90, opacity: 0 }, { duration: 0.9, ease: EASE })
    }
    run()
    return () => { cancelled = true }
  }, [inView]) // eslint-disable-line

  return (
    <div className="mp" ref={(el) => { wrap.current = el; scope.current = el }}>
      <p className="exp__intro" aria-label={text.replace(/[{}]/g, '')}>
        {words.map((w, i) => {
          const m = w.match(/^\{(.+?)\}(.*)$/)
          const last = i === words.length - 1
          const inner = m ? (
            <span className="mp__target" ref={target}>
              <motion.span className="mp__sel" initial={false} animate={{ scaleX: hl ? 1 : 0, opacity: hl ? 1 : 0 }} transition={{ duration: hl ? 0.45 : 0.6, ease: EASE }} />
              <span className="mp__word">{m[1]}</span>{m[2]}
            </span>
          ) : w
          return (
            <Fragment key={i}><span className="wr-mask" aria-hidden="true">
              <motion.span
                className="wr-word"
                ref={last ? end : undefined}
                initial={reduce ? false : { y: '110%', opacity: 0 }}
                animate={inView ? { y: '0%', opacity: 1 } : undefined}
                transition={{ duration: 0.4, ease: EASE, delay: Math.min(i * 0.02, 0.16) }}
              >{inner}</motion.span>
            </span>{last ? '' : ' '}</Fragment>
          )
        })}
      </p>
      {!reduce && cursors.map((c, i) => {
        const [bg, ink] = COLORS[c.color] || COLORS.lilac
        return (
          <motion.div key={c.name} className="mp__cursor" data-mp={i} initial={{ opacity: 0, scale: 0.3 }} aria-hidden="true">
            <motion.div animate={{ x: [0, 3, -2, 0], y: [0, -2, 2, 0] }} transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}>
              <Pointer color={ink} />
              <span className="mp__tag" style={{ background: bg, color: ink }}>
                {c.avatar && <img src={icon(c.avatar.replace('.png', ''))} alt="" />}
                {c.name}
              </span>
            </motion.div>
          </motion.div>
        )
      })}
    </div>
  )
}
