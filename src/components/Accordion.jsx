import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Icon, EASE, useIsland, useIslandActions } from '../lib/motion.jsx'

// items: [{ q, a (string | string[]), icon }]
export default function Accordion({ items, accent = 'blue', island }) {
  const [open, setOpen] = useState(0)
  const { setHover } = useIslandActions()
  return (
    <div className="acc-list" style={{ '--acc': `var(--${accent})`, '--acc-ink': `var(--${accent}-ink)` }}>
      {items.map((it, i) => {
        const on = open === i
        return (
          <motion.div key={it.q} className={`acc${on ? ' is-open' : ''}`} layout transition={{ layout: { duration: 0.4, ease: EASE } }}>
            <button
              className="acc__head"
              aria-expanded={on}
              onClick={() => {
                setOpen(on ? -1 : i)
                if (island && !on) { setHover({ title: it.q, sub: island }); setTimeout(() => setHover(null), 2600) }
              }}
            >
              <Icon name={it.icon} size={20} />
              <span>{it.q}</span>
              <motion.i className="plus" animate={{ rotate: on ? 45 : 0 }} transition={{ type: 'spring', stiffness: 400, damping: 22 }} aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div className="acc__body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                  <div className="acc__inner">
                    {Array.isArray(it.a) ? <ul>{it.a.map((l) => <li key={l}>{l}</li>)}</ul> : <p>{it.a}</p>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )
      })}
    </div>
  )
}
