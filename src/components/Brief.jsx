import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { site } from '../content.js'
import { useBrief, img, icon, Arrow, EASE } from '../lib/motion.jsx'

function months() {
  const out = []
  const d = new Date(); d.setDate(1)
  for (let i = 0; i < 6; i++) { out.push(d.toLocaleString('en-GB', { month: 'short' })); d.setMonth(d.getMonth() + 1) }
  return [...out, 'Flexible']
}

export default function Brief() {
  const { open, need, closeBrief } = useBrief()
  const [form, setForm] = useState({ name: '', email: '', company: '', needs: [], when: '', budget: '', message: '', website: '' })
  const [state, setState] = useState('idle') // idle | sending | done | error
  const [err, setErr] = useState('')
  const started = useRef(0)
  const card = useRef(null)

  useEffect(() => {
    if (!open) return
    started.current = Date.now()
    setState('idle'); setErr('')
    if (need) {
      const match = site.formNeeds.find((n) => n.toLowerCase().split(' ')[0] === need.toLowerCase().split(' ')[0])
      if (match) setForm((f) => ({ ...f, needs: f.needs.includes(match) ? f.needs : [...f.needs, match] }))
    }
    document.body.classList.add('locked')
    window.__lenis?.stop()
    const prev = document.activeElement
    setTimeout(() => card.current?.querySelector('input[name=name]')?.focus(), 80)
    const key = (e) => {
      if (e.key === 'Escape') closeBrief()
      if (e.key === 'Tab' && card.current) {
        const f = [...card.current.querySelectorAll('button, input:not([tabindex="-1"]), textarea')].filter((el) => el.offsetParent)
        if (!f.length) return
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus() }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus() }
      }
    }
    window.addEventListener('keydown', key)
    return () => { document.body.classList.remove('locked'); window.__lenis?.start(); window.removeEventListener('keydown', key); prev?.focus?.() }
  }, [open]) // eslint-disable-line

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const toggle = (n) => setForm((f) => ({ ...f, needs: f.needs.includes(n) ? f.needs.filter((x) => x !== n) : [...f.needs, n] }))

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setErr('Please add your name.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setErr('Please add a valid email.')
    if (form.website || Date.now() - started.current < 3000) { setState('done'); return } // spam
    setErr(''); setState('sending')
    const payload = { ...form, needs: form.needs.join(', '), page: window.location.href }
    delete payload.website
    const body = `Name: ${payload.name}\nEmail: ${payload.email}\nCompany: ${payload.company || '—'}\nNeeds: ${payload.needs || '—'}\nWhen: ${payload.when || '—'}\nBudget: ${payload.budget || '—'}\n\n${payload.message}`
    if (!site.formEndpoint) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Project brief from ' + payload.name)}&body=${encodeURIComponent(body)}`
      setState('done'); return
    }
    try {
      const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...payload, _subject: 'New project brief from ' + payload.name }) })
      if (!r.ok) throw new Error()
      setState('done')
      setForm({ name: '', email: '', company: '', needs: [], when: '', budget: '', message: '', website: '' })
    } catch {
      setState('error'); setErr('That didn’t send. Please email me directly.')
    }
  }

  const chip = (type, name, value, checked, onChange) => (
    <label key={value} className="chip">
      <input type={type} name={name} value={value} checked={checked} onChange={onChange} />
      <motion.span layout whileTap={{ scale: 0.94 }} animate={{ backgroundColor: checked ? '#0e0e0e' : '#f3f3f3', color: checked ? '#fff' : '#0e0e0e' }} transition={{ duration: 0.2 }}>{value}</motion.span>
    </label>
  )

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="brief" role="dialog" aria-modal="true" aria-labelledby="brief-title" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
          <motion.div className="brief__backdrop" onClick={closeBrief} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
          <motion.div
            ref={card}
            className="brief__card"
            data-lenis-prevent
            initial={{ opacity: 0, y: 40, scale: 0.96, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 30, scale: 0.97, filter: 'blur(4px)' }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="brief__head">
              <span className="brief__who"><img src={img('avatar.png')} alt="" /><b>{site.shortName}</b></span>
              <h2 id="brief-title">Start a project</h2>
              <motion.button className="brief__close" onClick={closeBrief} aria-label="Close" whileHover={{ rotate: 90 }}>×</motion.button>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              {state !== 'done' ? (
                <motion.form key="form" className="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }}>
                  <div className="hp" aria-hidden="true"><label>Website <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label></div>
                  <div className="form__row">
                    <label className="field"><span>Name</span><input name="name" autoComplete="name" placeholder="Your name" value={form.name} onChange={set('name')} /></label>
                    <label className="field"><span>Email</span><input name="email" type="email" autoComplete="email" placeholder="you@company.com" value={form.email} onChange={set('email')} /></label>
                  </div>
                  <label className="field"><span>Company</span><input name="company" autoComplete="organization" placeholder="Company or product" value={form.company} onChange={set('company')} /></label>
                  <fieldset className="chips"><legend>What do you need?</legend>{site.formNeeds.map((n) => chip('checkbox', 'needs', n, form.needs.includes(n), () => toggle(n)))}</fieldset>
                  <fieldset className="chips"><legend>When?</legend>{months().map((m) => chip('radio', 'when', m, form.when === m, () => setForm((f) => ({ ...f, when: m }))))}</fieldset>
                  <fieldset className="chips"><legend>Budget</legend>{site.formBudgets.map((b) => chip('radio', 'budget', b, form.budget === b, () => setForm((f) => ({ ...f, budget: b }))))}</fieldset>
                  <label className="field"><span>About the project</span><textarea name="message" rows={4} placeholder="What are you building, who uses it, and what needs to change?" value={form.message} onChange={set('message')} /></label>
                  <div className="form__foot">
                    <AnimatePresence>{err && <motion.p className="form__err" role="status" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: [0, -6, 6, -3, 0] }} exit={{ opacity: 0 }}>{err}</motion.p>}</AnimatePresence>
                    <motion.button className="btn btn--dark" type="submit" disabled={state === 'sending'} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      {state === 'sending' ? 'Sending…' : <>Send brief <Arrow /></>}
                    </motion.button>
                  </div>
                </motion.form>
              ) : (
                <motion.div key="done" className="brief__done" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', bounce: 0.4 }}>
                  <motion.img src={icon('handshake')} alt="" width="80" height="80" initial={{ rotate: -20, scale: 0.4 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring', bounce: 0.6, delay: 0.1 }} />
                  <h3>Brief received</h3>
                  <p>{site.formEndpoint ? 'Thanks, your brief is on its way. I’ll reply within 48 hours.' : 'Your email app should open with the brief filled in. Just press send.'}</p>
                  <button className="btn btn--dark" onClick={closeBrief}>Close</button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
