import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react'
import { IslandProvider, BriefProvider, useIslandActions } from './lib/motion.jsx'
import { site, getProject } from './content.js'
import Island from './components/Island.jsx'
import Brief from './components/Brief.jsx'
import { Loader, Curtain, Cursor, EdgeBlur } from './components/Chrome.jsx'
import { Contact, Footer } from './components/Contact.jsx'
import Home from './pages/Home.jsx'
import Work from './pages/Work.jsx'
import About from './pages/About.jsx'
import Project from './pages/Project.jsx'
import NotFound from './pages/NotFound.jsx'

const titles = { '/': `${site.fullName} — ${site.role}`, '/work': `Work — ${site.fullName}`, '/about': `About — ${site.fullName}` }

function Shell() {
  const loc = useLocation()
  const { reset } = useIslandActions()
  const [loaded, setLoaded] = useState(false) // loader has lifted
  const [docked, setDocked] = useState(false) // loader has docked into the nav
  const [covered, setCovered] = useState(false) // route curtain is over the page
  const [curtain, setCurtain] = useState(null)
  const first = useRef(true)
  const reduce = useReducedMotion()

  // Smooth scrolling, as on the Framer site (Framer's smooth scroll is Lenis):
  // a wheel flick glides to a stop over ~0.8s instead of jumping.
  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 1, smoothWheel: true, autoRaf: true })
    window.__lenis = lenis
    return () => { lenis.destroy(); window.__lenis = null }
  }, [reduce])

  useEffect(() => {
    const p = loc.pathname.startsWith('/work/') ? getProject(loc.pathname.split('/')[2]) : null
    document.title = p ? `${p.title} — ${site.fullName}` : titles[loc.pathname] || site.fullName
    if (first.current) { first.current = false; return }
    setCurtain(loc.key)
    setCovered(true)
    reset()
    const t = setTimeout(() => setCovered(false), 520)
    return () => clearTimeout(t)
  }, [loc.pathname]) // eslint-disable-line

  const ready = loaded && !covered

  return (
    <>
      <Loader onReveal={() => setLoaded(true)} onDone={() => setDocked(true)} />
      <Curtain trigger={curtain} />
      <Island ready={docked} />
      <div className="frame">
        <main className="sheet" id="main">
          <AnimatePresence mode="wait" onExitComplete={() => { if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true }); else window.scrollTo(0, 0) }}>
            <motion.div key={loc.pathname} initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 1, transition: { duration: 0.4 } }}>
              {ready || loc.pathname === '/' ? (
                <Routes location={loc}>
                  <Route path="/" element={<Home ready={ready} />} />
                  <Route path="/work" element={<Work />} />
                  <Route path="/work/:slug" element={<Project />} />
                  <Route path="/about" element={<About />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              ) : <div style={{ minHeight: '100vh' }} />}
            </motion.div>
          </AnimatePresence>
        </main>
        <Contact />
        <Footer />
      </div>
      <Brief />
      <EdgeBlur />
      <Cursor />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <IslandProvider>
        <BriefProvider>
          <Shell />
        </BriefProvider>
      </IslandProvider>
    </MotionConfig>
  )
}
