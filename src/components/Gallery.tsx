import { AnimatePresence, m } from 'motion/react'
import { useCallback, useEffect, useRef, useState, type SyntheticEvent } from 'react'
import { createPortal } from 'react-dom'
import { gallery, ui } from '../content'
import { useLang } from '../lib/lang'
import { inView, motionTokens, springs } from '../lib/motion'
import { avif, shapeOf, smSize, thumbSrcSet, type Shape } from '../lib/thumbs'
import { SectionHead } from './Section'

function Lightbox({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (d: number) => void }) {
  const { t } = useLang()
  const dialogRef = useRef<HTMLDivElement>(null)
  const photo = gallery[index]
  const position = `${String(index + 1).padStart(2, '0')} / ${String(gallery.length).padStart(2, '0')}`

  // Warm the cache for the neighbours so stepping doesn't show an empty frame — in whichever format
  // the browser picked for the current photo (AVIF, or the WebP fallback).
  const warmNeighbours = (e: SyntheticEvent<HTMLImageElement>) => {
    const ext = e.currentTarget.currentSrc.endsWith('.avif') ? 'avif' : 'webp'
    for (const d of [1, -1]) new Image().src = `/media/${gallery[(index + d + gallery.length) % gallery.length].src}.${ext}`
  }

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // The dialog is portalled to <body>, so the whole page behind it can go inert.
    const background = [...document.querySelectorAll<HTMLElement>('#root > *')]
    for (const el of background) el.inert = true
    dialogRef.current?.querySelector<HTMLButtonElement>('.lightbox__close')?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onStep(1)
      else if (e.key === 'ArrowLeft') onStep(-1)
      else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>('button')
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      for (const el of background) el.inert = false
      document.body.style.overflow = prevOverflow
      prevFocus?.focus()
    }
  }, [onClose, onStep])

  return createPortal(
    <m.div
      className="lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: motionTokens.duration.normal }}
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={t(ui.galleryDialog)}
        className="lightbox__panel"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait">
          <m.figure
            key={photo.src}
            initial={{ opacity: 0, scale: motionTokens.scale.press, y: motionTokens.distance.sm }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: motionTokens.scale.press, y: -motionTokens.distance.sm }}
            transition={springs.gentle}
          >
            <picture>
              <source type="image/avif" srcSet={`/media/${photo.src}.avif`} />
              <img src={`/media/${photo.src}.webp`} alt={t(photo.alt)} decoding="async" onLoad={warmNeighbours} />
            </picture>
            <figcaption className="mono" aria-hidden>
              {position} — {t(photo.alt)}
            </figcaption>
          </m.figure>
        </AnimatePresence>
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {position}: {t(photo.alt)}
        </p>
        <button type="button" className="lightbox__btn lightbox__prev" onClick={() => onStep(-1)} aria-label={t(ui.prev)}>
          ←
        </button>
        <button type="button" className="lightbox__btn lightbox__next" onClick={() => onStep(1)} aria-label={t(ui.next)}>
          →
        </button>
        <button type="button" className="lightbox__btn lightbox__close" onClick={onClose} aria-label={t(ui.close)}>
          ✕
        </button>
      </div>
    </m.div>,
    document.body,
  )
}

// How many photos show before "Show all". Collapsed, every photo takes one cell so 6 fill a clean grid
// (2 rows × 3 on desktop, 3 rows × 2 on mobile); the tall/wide layout only applies to the full gallery.
const PREVIEW_COUNT = 6

// How wide the image renders. Cells are 220px tall (3 columns, max 360px wide) on desktop and 160px tall
// (2 columns) up to 640px; with object-fit: cover the cell height can decide the width, hence the floors.
function sizes(shape: Shape, spansTwoColumns: boolean) {
  if (shape === 'wide' && spansTwoColumns) return '(max-width: 640px) calc(100vw - 32px), min(732px, 62vw)'
  if (shape === 'wide') return '(max-width: 640px) 342px, 470px'
  if (shape === 'tall') return '(max-width: 640px) max(220px, 50vw - 20px), 360px'
  return '(max-width: 640px) max(240px, 50vw - 20px), 360px'
}

export function Gallery() {
  const { t } = useLang()
  const [open, setOpen] = useState<number | null>(null)
  const [expanded, setExpanded] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const toggle = () => {
    if (expanded) {
      setExpanded(false)
      // Collapsing removes most of the section, so bring its top back into view instead of leaving the reader below it.
      sectionRef.current?.scrollIntoView({ block: 'start' })
    } else {
      setExpanded(true)
      // Move focus to the first newly shown photo so keyboard users continue where the new content starts.
      requestAnimationFrame(() => listRef.current?.querySelectorAll('button')[PREVIEW_COUNT]?.focus({ preventScroll: true }))
    }
  }
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), [])

  return (
    <section id="gallery" className="section container" ref={sectionRef}>
      <SectionHead index="04" title={t(ui.sections.gallery)} aside={<span className="mono muted">{t(ui.galleryAside)}</span>} />
      <ul className="gallery" role="list" id="gallery-list" ref={listRef}>
        {/* Every photo is in the HTML (so crawlers see all of them); the ones past the preview are
            `hidden` until expanded, which also keeps their lazy images from loading. */}
        {gallery.map((p, i) => (
          <m.li
            key={p.src}
            hidden={!expanded && i >= PREVIEW_COUNT}
            className={!expanded ? undefined : p.tall ? 'is-tall' : p.wide ? 'is-wide' : undefined}
            initial={{ opacity: 0, y: motionTokens.distance.lg, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={inView}
            transition={{ duration: motionTokens.duration.slow, ease: motionTokens.easing.smooth, delay: (i % 3) * 0.08 }}
          >
            <button type="button" onClick={() => setOpen(i)} aria-haspopup="dialog">
              <picture>
                <source type="image/avif" srcSet={avif(thumbSrcSet(p))} sizes={sizes(shapeOf(p), expanded)} />
                <img
                  src={`/media/${p.src}-sm.webp`}
                  srcSet={thumbSrcSet(p)}
                  sizes={sizes(shapeOf(p), expanded)}
                  alt={t(p.alt)}
                  loading="lazy"
                  decoding="async"
                  width={smSize(p)[0]}
                  height={smSize(p)[1]}
                />
              </picture>
              <span className="gallery__caption" aria-hidden>
                <span>{t(p.alt)}</span>
              </span>
            </button>
          </m.li>
        ))}
      </ul>
      {gallery.length > PREVIEW_COUNT && (
        <div className="gallery__more">
          <button type="button" className="btn" onClick={toggle} aria-expanded={expanded} aria-controls="gallery-list">
            {expanded ? t(ui.galleryShowLess) : `${t(ui.galleryShowAll)} (${gallery.length})`}
            <span aria-hidden>{expanded ? '↑' : '↓'}</span>
          </button>
        </div>
      )}
      <AnimatePresence>{open !== null && <Lightbox key="lightbox" index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </section>
  )
}
