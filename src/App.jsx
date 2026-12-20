import { useEffect, useLayoutEffect, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { MotionConfig, useReducedMotion } from 'motion/react'
import { IslandProvider, BriefProvider, useIslandActions } from './lib/motion.jsx'
import { site, getProject } from './content.js'
import Island from './components/Island.jsx'
import Brief from './components/Brief.jsx'
import { Loader, Curtain, Cursor } from './components/Chrome.jsx'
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
  const [displayed, setDisplayed] = useState(loc)
  const reduce = useReducedMotion()
  const page = reduce ? loc : displayed
  const navigating = page.pathname !== loc.pathname

  // Smooth scrolling, as on the Framer site (Framer's smooth scroll is Lenis):
  // a wheel flick glides to a stop over ~0.8s instead of jumping.
  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 1, smoothWheel: true, autoRaf: true })
    window.__lenis = lenis
    return () => { lenis.destroy(); window.__lenis = null }
  }, [reduce])

  // Commit the destination under the closed curtain, then reset before paint.
  useLayoutEffect(() => {
    const path = page.pathname
    const p = path.startsWith('/work/') ? getProject(path.split('/')[2]) : null
    document.title = p ? `${p.title} — ${site.fullName}` : titles[path] || site.fullName
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
  }, [page.pathname])

  useEffect(() => {
    reset()
  }, [loc.pathname, reset])

  return (
    <>
      <Loader onReveal={() => setLoaded(true)} onDone={() => setDocked(true)} />
      <Curtain pending={navigating} onCovered={() => setDisplayed(loc)} />
      <Island ready={docked} />
      <div className="frame">
        <main className="sheet" id="main">
          <Routes location={page} key={page.pathname}>
            <Route path="/" element={<Home ready={loaded} />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/polkadot" element={<Navigate replace to="/work" />} />
            <Route path="/work/:slug" element={<Project />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Contact />
        <Footer />
      </div>
      <Brief />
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
