import { m, useInView, useMotionValue, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef, useState } from 'react'
import { attHack2026, awards, hackJakBrno, juniorHack, rakathon, ui, type FeatureLink, type T } from '../content'
import { pagePath } from '../lib/head'
import { useLang } from '../lib/lang'
import { inView, motionTokens, reveal, stagger } from '../lib/motion'
import { useMotionPref } from '../lib/motion-pref'
import { avif, galleryPhoto, shapeOf, smSize, thumbSrcSet, type Shape } from '../lib/thumbs'
import { RefLinks, SectionHead } from './Section'

// `position` moves the crop (object-position) when the subject isn't in the centre of the photo.
type StackItem = { src: string; rotate: number; x: number; position?: string }

const hjbStack: StackItem[] = [
  { src: 'hjb-hall', rotate: -6, x: -18 },
  { src: 'hjb-talk', rotate: 4, x: 22 },
  { src: 'hjb-mentor', rotate: -2, x: 0, position: '76% 50%' },
]

const rakathonStack: StackItem[] = [
  { src: 'pitch-2', rotate: -6, x: -18 },
  { src: 'teamwork', rotate: 4, x: 22 },
  { src: 'finalists', rotate: -2, x: 0 },
]

// Rendered width of a stack photo (object-fit: cover, so the box height can decide it): the box is
// 72% × 78% of the stack on desktop/tablet and 56% × 70% of a 300px stack up to 640px.
const stackSizes: Record<Shape, string> = {
  wide: '(max-width: 640px) 450px, 732px',
  regular: '(max-width: 640px) 320px, (max-width: 960px) 72vw, 520px',
  tall: '(max-width: 640px) 200px, (max-width: 960px) 72vw, 370px',
}

function PhotoStack({ photos, label }: { photos: StackItem[]; label: T }) {
  const { t } = useLang()
  const { still } = useMotionPref()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const spread = useTransform(scrollYProgress, [0, 1], [0, 1])
  const fannedOut = useMotionValue(1)

  // One description for the whole stack; the individual photos are decorative.
  // With motion off the stack is shown already fanned out (remounted so no scroll-driven value lingers).
  return (
    <div className="stack" ref={ref} role="img" aria-label={t(label)}>
      {photos.map((p, i) => (
        <StackPhoto key={`${p.src}-${still}`} {...p} i={i} spread={still ? fannedOut : spread} />
      ))}
    </div>
  )
}

function StackPhoto({
  src,
  rotate,
  x,
  position,
  i,
  spread,
}: {
  src: string
  rotate: number
  x: number
  position?: string
  i: number
  spread: MotionValue<number>
}) {
  const r = useTransform(spread, [0, 1], [0, rotate])
  const tx = useTransform(spread, [0, 1], [0, x * 4])
  const ty = useTransform(spread, [0, 1], [40, i * 18])
  const photo = galleryPhoto(src)
  return (
    <picture>
      {photo && <source type="image/avif" srcSet={avif(thumbSrcSet(photo))} sizes={stackSizes[shapeOf(photo)]} />}
      <m.img
        className="stack__photo"
        src={`/media/${src}-sm.webp`}
        srcSet={photo && thumbSrcSet(photo)}
        sizes={photo && stackSizes[shapeOf(photo)]}
        width={photo && smSize(photo)[0]}
        height={photo && smSize(photo)[1]}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ rotate: r, x: tx, y: ty, zIndex: i, objectPosition: position }}
        whileHover={{ scale: 1.04, rotate: 0, zIndex: 10 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      />
    </picture>
  )
}

type VideoProps = { src: string; poster: string; width: number; height: number; label: T; caption: T }

function Video({ src, poster, width, height, label, caption }: VideoProps) {
  const { t } = useLang()
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  // <video poster> can't be lazy-loaded natively, so it is only set once the video is near the viewport.
  const near = useInView(ref, { once: true, margin: '600px' })

  const play = () => {
    const v = ref.current
    if (!v) return
    v.controls = true
    // The play button unmounts once playing, so hand focus to the (now focusable) video.
    v.focus()
    setPlaying(true)
    v.play().catch(() => {
      // Autoplay refused (e.g. power saving) — the native controls are already showing.
    })
  }

  return (
    <m.figure className="video" variants={reveal}>
      <div className="video__frame" style={{ aspectRatio: `${width} / ${height}` }}>
        <video
          ref={ref}
          src={src}
          poster={near ? poster : undefined}
          preload="none"
          playsInline
          width={width}
          height={height}
          aria-label={t(label)}
        />
        {!playing && (
          <m.button
            type="button"
            className="video__play"
            onClick={play}
            aria-label={t(ui.playVideo)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: motionTokens.scale.press }}
          >
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden>
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </m.button>
        )}
      </div>
      <figcaption className="mono">{t(caption)}</figcaption>
    </m.figure>
  )
}

function FeatureLinks({ links }: { links: FeatureLink[] }) {
  const { t } = useLang()
  // The linked event sites and school articles are in Czech.
  return <RefLinks links={links.map((l) => ({ href: l.href, label: t(ui.featureLink[l.kind]), lang: 'cs' }))} />
}

export function Hackathons() {
  const { t, lang } = useLang()
  return (
    <section id="hackathons" className="section container">
      <SectionHead index="03" title={t(ui.sections.hackathons)} />

      <m.div className="feature feature--media-left" initial="hidden" whileInView="visible" viewport={inView} variants={stagger()}>
        <PhotoStack photos={hjbStack} label={ui.photoStackHjb} />
        <div className="feature__text">
          <m.p className="eyebrow mono" variants={reveal}>
            <span className="dot" aria-hidden /> Hack jak Brno 2026 · MR.buddy
          </m.p>
          <m.h3 variants={reveal}>{t(hackJakBrno.title)}</m.h3>
          {hackJakBrno.body.map((b, i) => (
            <m.p key={i} className="muted" variants={reveal}>
              {t(b)}
            </m.p>
          ))}
          <m.p className="team mono" variants={reveal}>
            {t(ui.team)}: {hackJakBrno.team}
          </m.p>
          <FeatureLinks links={hackJakBrno.links} />
          <m.a href={pagePath(lang, 'mira')} className="btn feature__link" variants={reveal}>
            {t(ui.moreAboutMira)} <span aria-hidden>→</span>
          </m.a>
        </div>
      </m.div>

      <m.div className="feature" initial="hidden" whileInView="visible" viewport={inView} variants={stagger()}>
        <div className="feature__text">
          <m.p className="eyebrow mono" variants={reveal}>
            <span className="dot" aria-hidden /> Rakathon 2026 · PillGaze
          </m.p>
          <m.h3 variants={reveal}>{t(rakathon.title)}</m.h3>
          {rakathon.body.map((b, i) => (
            <m.p key={i} className="muted" variants={reveal}>
              {t(b)}
            </m.p>
          ))}
          <m.p className="team mono" variants={reveal}>
            {t(ui.team)}: {rakathon.team}
          </m.p>
          <FeatureLinks links={rakathon.links} />
          <m.a href={pagePath(lang, 'pillsken')} className="btn feature__link" variants={reveal}>
            {t(ui.moreAbout)} <span aria-hidden>→</span>
          </m.a>
        </div>
        <PhotoStack photos={rakathonStack} label={ui.photoStack} />
      </m.div>

      <m.div className="feature feature--reverse" initial="hidden" whileInView="visible" viewport={inView} variants={stagger()}>
        <Video
          src="/media/att-hackathon-2026.mp4"
          poster="/media/att-2026-poster.webp"
          width={432}
          height={768}
          label={ui.videoLabel2026}
          caption={ui.videoCaption2026}
        />
        <div className="feature__text">
          <m.p className="eyebrow mono" variants={reveal}>
            <span className="dot" aria-hidden /> AT&T · 2026
          </m.p>
          <m.h3 variants={reveal}>{t(attHack2026.title)}</m.h3>
          <m.p className="team mono" variants={reveal}>
            {t(attHack2026.category)}
          </m.p>
          <m.p className="muted feature__body" variants={reveal}>
            {t(attHack2026.body)}
          </m.p>
          <m.p className="team mono feature__body" variants={reveal}>
            {t(ui.team)}: {attHack2026.team}
          </m.p>
          <FeatureLinks links={attHack2026.links} />
        </div>
      </m.div>

      <m.div className="feature feature--video" initial="hidden" whileInView="visible" viewport={inView} variants={stagger()}>
        <div className="feature__text">
          <m.p className="eyebrow mono" variants={reveal}>
            <span className="dot dot--mint" aria-hidden /> AT&T · 2025
          </m.p>
          <m.h3 variants={reveal}>{t(juniorHack.title)}</m.h3>
          <m.p className="muted" variants={reveal}>
            {t(juniorHack.body)}
          </m.p>
          <m.p className="team mono" variants={reveal}>
            {t(ui.team)}: {juniorHack.team}
          </m.p>
        </div>
        <Video
          src="/media/att-hackathon.mp4"
          poster="/media/att-poster.webp"
          width={432}
          height={790}
          label={ui.videoLabel}
          caption={ui.videoCaption}
        />
      </m.div>

      <m.div className="awards-block" initial="hidden" whileInView="visible" viewport={inView} variants={stagger()}>
        <m.p className="eyebrow mono" variants={reveal}>
          <span className="dot" aria-hidden /> {t(ui.allCompetitions)}
        </m.p>
        <m.ul className="awards" role="list" variants={stagger(0.1)}>
          {awards.map((a) => {
            const detail = a.result ?? a.note
            return (
              <m.li key={`${a.name}-${a.year}`} variants={reveal}>
                <span className="awards__name">{a.name}</span>
                <span className="awards__result">{detail ? t(detail) : ''}</span>
                <span className="mono muted">{a.year ?? ''}</span>
              </m.li>
            )
          })}
        </m.ul>
      </m.div>
    </section>
  )
}
