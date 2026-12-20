import { useRef, useState } from 'react'
import { Arrow, img, pad2 } from '../lib/motion.jsx'

export function DesignGallery({ images, single = false }) {
  const dialog = useRef(null)
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const current = images[index]
  const select = i => {
    setZoom(false)
    setIndex((i + images.length) % images.length)
    dialog.current.querySelector('.design-view')?.scrollTo(0, 0)
  }
  const open = i => {
    select(i)
    dialog.current.showModal()
  }
  return (
    <>
      {single ? <button className="pill design-jump" onClick={() => open(0)}>View design <Arrow size={16} /></button> : (
        <div className="design-grid">
          {images.map(({ image, width, height, caption }, i) => (
            <button key={image} onClick={() => open(i)} aria-label={`Enlarge ${caption}`}>
              <img src={img(image)} width={width} height={height} loading="lazy" alt="" />
              <span>{caption} <Arrow size={16} /></span>
            </button>
          ))}
        </div>
      )}
      <dialog ref={dialog} className="design-dialog" data-lenis-prevent="" aria-label="Design viewer"
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') select(index - 1)
          if (e.key === 'ArrowRight') select(index + 1)
        }}>
        <div className="design-controls">
          <button onClick={() => dialog.current.close()}>Close ×</button>
          <button onClick={() => setZoom(!zoom)}>{zoom ? 'Fit image' : 'Zoom in'}</button>
        </div>
        <div className="design-view" tabIndex={0}>
          <img className={zoom ? 'is-zoomed' : ''} src={img(current.image)} alt={current.caption} loading="lazy" />
        </div>
        <div className="design-controls">
          {images.length > 1 && <button aria-label="Previous design" onClick={() => select(index - 1)}>←</button>}
          <span aria-live="polite">{pad2(index + 1)} / {pad2(images.length)} · {current.caption}</span>
          {images.length > 1 && <button aria-label="Next design" onClick={() => select(index + 1)}>→</button>}
        </div>
      </dialog>
    </>
  )
}
