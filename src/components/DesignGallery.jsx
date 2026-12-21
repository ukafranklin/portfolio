import { useRef, useState } from 'react'
import { pad2, useIslandSection } from '../lib/motion.jsx'
import { MockupArt } from './Mockups.jsx'

export function DesignGallery({ slides, slug, project }) {
  const section = useRef(null)
  const track = useRef(null)
  const [index, setIndex] = useState(0)
  useIslandSection(section, { title: project, sub: 'Product gallery' })
  const last = slides.length - 1
  const current = slides[index]

  function goTo(i) {
    const el = track.current
    el.scrollTo({ left: Math.max(0, Math.min(i, last)) * el.clientWidth })
  }

  function onKeyDown(event) {
    const keys = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: last }
    if (!Object.hasOwn(keys, event.key)) return
    event.preventDefault()
    goTo(keys[event.key])
  }

  return (
    <section id="designs" ref={section} tabIndex={-1} className="cs-ch design-gallery"
      aria-labelledby="gallery-title" aria-roledescription="carousel">
      <header>
        <h2 id="gallery-title" className="cs-ch__title">Product gallery</h2>
        {last > 0 && <div className="design-nav">
          <span>{pad2(index + 1)} / {pad2(slides.length)}</span>
          <button aria-label="Previous design" disabled={!index} onClick={() => goTo(index - 1)}>←</button>
          <button aria-label="Next design" disabled={index === last} onClick={() => goTo(index + 1)}>→</button>
        </div>}
      </header>
      <div className="design-track" ref={track} tabIndex={last ? 0 : undefined}
        role="group" aria-label="Product screens" onKeyDown={onKeyDown}
        onScroll={e => {
          const el = e.currentTarget
          setIndex(Math.min(last, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))))
        }}>
        {slides.map((m, i) => (
          <div key={m.image || i} className="design-slide" aria-hidden={i !== index}>
            <MockupArt m={m} slug={slug} />
          </div>
        ))}
      </div>
      <p aria-live="polite" aria-atomic="true">
        {current.caption}{!current.image && ' · Illustrative recreation with dummy data'}
      </p>
    </section>
  )
}
