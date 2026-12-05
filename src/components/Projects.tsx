import { m, useScroll, useTransform } from 'motion/react'
import { useEffect, useId, useRef, useState, type RefObject } from 'react'
import { projects, ui, type Project } from '../content'
import { langPath, pagePath, projectVisual } from '../lib/head'
import { useLang } from '../lib/lang'
import { inView, reveal, stagger } from '../lib/motion'
import { useMotionPref } from '../lib/motion-pref'
import { Chip, RefLinks, SectionHead } from './Section'

const GRID = 10 // graph spans -GRID..GRID on both axes

// Interactive y = kx + q plot — a tiny taste of what Lineárium teaches.
function LinearPlayground() {
  const { lang } = useLang()
  const [k, setK] = useState(0.8)
  const [q, setQ] = useState(1)
  const kId = useId()
  const qId = useId()
  const size = 220
  const toPx = (v: number) => ((v + GRID) / (GRID * 2)) * size
  const x1 = -GRID
  const x2 = GRID
  const line = { x1: toPx(x1), y1: size - toPx(k * x1 + q), x2: toPx(x2), y2: size - toPx(k * x2 + q) }
  const fmt = (n: number) => (n >= 0 ? `+ ${n.toFixed(1)}` : `− ${Math.abs(n).toFixed(1)}`)

  return (
    <div className="playground">
      <svg viewBox={`0 0 ${size} ${size}`} className="playground__plot" role="img" aria-label={`y = ${k.toFixed(1)}x ${fmt(q)}`}>
        {Array.from({ length: GRID * 2 + 1 }, (_, i) => (
          <g key={i} className={i === GRID ? 'axis' : 'grid'}>
            <line x1={(i / (GRID * 2)) * size} x2={(i / (GRID * 2)) * size} y1={0} y2={size} />
            <line y1={(i / (GRID * 2)) * size} y2={(i / (GRID * 2)) * size} x1={0} x2={size} />
          </g>
        ))}
        <m.line
          className="playground__line"
          animate={line}
          transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          initial={false}
        />
        <m.circle
          className="playground__dot"
          r={4.5}
          cx={toPx(0)}
          animate={{ cy: size - toPx(q) }}
          transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          initial={false}
        />
      </svg>
      <div className="playground__controls">
        <p className="playground__formula mono" aria-live="polite" aria-atomic="true">
          y = <b>{k.toFixed(1)}</b>x <b>{fmt(q)}</b>
        </p>
        <label htmlFor={kId} className="mono">
          k {lang === 'cs' ? '(směrnice)' : '(slope)'}
        </label>
        <input id={kId} type="range" min={-3} max={3} step={0.1} value={k} onChange={(e) => setK(+e.target.value)} />
        <label htmlFor={qId} className="mono">
          q {lang === 'cs' ? '(posun)' : '(offset)'}
        </label>
        <input id={qId} type="range" min={-6} max={6} step={0.5} value={q} onChange={(e) => setQ(+e.target.value)} />
      </div>
    </div>
  )
}

function Kicker({ project, index }: { project: Project; index: number }) {
  const { t } = useLang()
  return (
    <m.p className="eyebrow mono" variants={reveal}>
      {project.pinned && (
        <span className="pin" title={t(ui.pinned)}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 17v5" />
            <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
          </svg>
          <span className="sr-only">{t(ui.pinned)}: </span>
        </span>
      )}
      {String(index + 1).padStart(2, '0')} · {t(project.kicker)}
    </m.p>
  )
}

// On phones a card shows only its kicker, name and summary until "Show more" is tapped; everything
// marked `project__detail` is hidden by CSS below 640px (larger screens always show the whole card).
function useDetails(project: Project, card: RefObject<HTMLElement | null>) {
  const [open, setOpen] = useState(false)

  // A link to the card (e.g. "More about MIRA") should land on the full story, not the teaser.
  useEffect(() => {
    const sync = () => {
      if (location.hash === `#${project.id}`) setOpen(true)
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [project.id])

  const toggle = () => {
    // Collapsing shortens the card a lot, so bring its top back below the fixed nav.
    if (open && card.current) window.scrollTo({ top: card.current.getBoundingClientRect().top + window.scrollY - 88 })
    setOpen(!open)
  }
  return { open, toggle }
}

function DetailsToggle({ project, open, onToggle }: { project: Project; open: boolean; onToggle: () => void }) {
  const { t } = useLang()
  return (
    <div className="project__toggle">
      <button type="button" className="btn" onClick={onToggle} aria-expanded={open}>
        {t(open ? ui.projectLess : ui.projectMore)}
        <span className="sr-only"> — {project.name}</span>
        <span aria-hidden>{open ? '↑' : '↓'}</span>
      </button>
    </div>
  )
}

// `page`: the card is the whole content of the project's own page — its name is the h1, everything is
// shown from the first paint (no reveal or scroll effects, no "Show more") and it doesn't link to itself.
type CardProps = { project: Project; index: number; page?: boolean }

const revealOnScroll = { initial: 'hidden', whileInView: 'visible', viewport: inView } as const
const shownAtOnce = { initial: false } as const

function PageLink({ project }: { project: Project }) {
  const { t, lang } = useLang()
  return (
    <m.a href={pagePath(lang, project.id)} className="btn feature__link" variants={reveal}>
      {t(ui.projectPage).replace('{name}', project.name)} <span aria-hidden>→</span>
    </m.a>
  )
}

function ProjectCard({ project, index, page }: CardProps) {
  const { t } = useLang()
  const { still } = useMotionPref()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])
  const details = useDetails(project, ref)
  const open = page || details.open
  const Name = page ? m.h1 : m.h3
  const logo = project.logo
  const visual = projectVisual(project)

  return (
    <m.article
      ref={ref}
      id={project.id}
      className={`project project--${project.accent}${logo ? ' project--logo' : ''}${open ? ' is-open' : ''}`}
      {...(page ? shownAtOnce : revealOnScroll)}
      variants={stagger()}
    >
      <div className="project__text">
        <Kicker project={project} index={index} />
        <Name className="project__name" variants={reveal}>
          {project.name}
        </Name>
        <m.p className="project__summary" variants={reveal}>
          {t(project.summary)}
        </m.p>
        {project.body.map((b, i) => (
          <m.p key={i} className="muted project__detail" variants={reveal}>
            {t(b)}
          </m.p>
        ))}
        <m.ul className="highlights project__detail" role="list" variants={reveal}>
          {project.highlights.map((h, i) => (
            <li key={i}>{t(h)}</li>
          ))}
        </m.ul>
        <m.ul className="chips project__detail" role="list" variants={reveal}>
          {project.tech.map((tech) => (
            <Chip key={tech}>{tech}</Chip>
          ))}
          <li className="mono muted project__period">{t(project.period)}</li>
        </m.ul>
        {project.links && (
          <div className="project__detail">
            <RefLinks links={project.links.map((l) => ({ ...l, label: t(l.label) }))} />
          </div>
        )}
        {!page && (
          <div className="project__detail">
            <PageLink project={project} />
          </div>
        )}
      </div>
      {/* Remounted when motion is turned off so no scroll offset lingers. */}
      {/* A logo stays visible in the collapsed phone card; the interactive illustration is a detail. */}
      <m.div key={String(still)} className={`project__visual${logo ? '' : ' project__detail'}`} style={still || page ? undefined : { y }}>
        {logo ? (
          <picture>
            <source type="image/avif" srcSet={visual!.avif} sizes={visual!.sizes} />
            <img
              className="project__logo"
              src={visual!.src}
              srcSet={visual!.webp}
              sizes={visual!.sizes}
              alt={t(logo.alt)}
              width={logo.width}
              height={logo.height}
              loading={page ? 'eager' : 'lazy'}
              fetchPriority={page ? 'high' : undefined}
              decoding="async"
            />
          </picture>
        ) : (
          <LinearPlayground />
        )}
      </m.div>
      {!page && <DetailsToggle project={project} open={open} onToggle={details.toggle} />}
    </m.article>
  )
}

// Wide layout for projects with a real screenshot: image on top, story left, step-by-step flow right.
function FeatureProjectCard({ project, index, page }: CardProps) {
  const { t } = useLang()
  const { still } = useMotionPref()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 30%'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1])
  const image = project.image!
  const visual = projectVisual(project)!
  const details = useDetails(project, ref)
  const open = page || details.open
  const Name = page ? m.h1 : m.h3
  const StepsTitle = page ? m.h2 : m.h4

  return (
    <m.article
      ref={ref}
      id={project.id}
      className={`project project--feature project--${project.accent}${open ? ' is-open' : ''}`}
      {...(page ? shownAtOnce : revealOnScroll)}
      variants={stagger()}
    >
      <m.div key={String(still)} className="project__shot" style={still || page ? undefined : { scale }}>
        <picture>
          <source type="image/avif" srcSet={visual.avif} sizes={visual.sizes} />
          <img
            src={visual.src}
            srcSet={visual.webp}
            sizes={visual.sizes}
            alt={t(image.alt)}
            width={1600}
            height={900}
            loading={page ? 'eager' : 'lazy'}
            fetchPriority={page ? 'high' : undefined}
            decoding="async"
          />
        </picture>
      </m.div>
      <div className="project__cols">
        <div className="project__text">
          <Kicker project={project} index={index} />
          <Name className="project__name" variants={reveal}>
            {project.name}
          </Name>
          <m.p className="project__summary" variants={reveal}>
            {t(project.summary)}
          </m.p>
          {project.body.map((b, i) => (
            <m.p key={i} className="muted project__detail" variants={reveal}>
              {t(b)}
            </m.p>
          ))}
        </div>
        <div className="project__detail">
          {project.steps && (
            <>
              <StepsTitle className="steps__title mono" variants={reveal}>
                {t(ui.howItWorks)}
              </StepsTitle>
              <m.ol className="steps" role="list" variants={stagger()}>
                {project.steps.map((step, i) => (
                  <m.li key={i} variants={reveal}>
                    <span className="steps__num mono">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <strong>{t(step.title)}</strong>
                      <p className="muted">{t(step.text)}</p>
                    </div>
                  </m.li>
                ))}
              </m.ol>
            </>
          )}
          <m.ul className="highlights" role="list" variants={reveal}>
            {project.highlights.map((h, i) => (
              <li key={i}>{t(h)}</li>
            ))}
          </m.ul>
          <m.ul className="chips" role="list" variants={reveal}>
            {project.tech.map((tech) => (
              <Chip key={tech}>{tech}</Chip>
            ))}
            <li className="mono muted project__period">{t(project.period)}</li>
          </m.ul>
          {project.links && <RefLinks links={project.links.map((l) => ({ ...l, label: t(l.label) }))} />}
          {!page && <PageLink project={project} />}
        </div>
      </div>
      {!page && <DetailsToggle project={project} open={open} onToggle={details.toggle} />}
    </m.article>
  )
}

// A project's own page (`/projekty/<id>/`): the same card as on the home page, a way back and links to
// the other projects.
export function ProjectPage({ project }: { project: Project }) {
  const { t, lang } = useLang()
  const home = langPath[lang]
  const Card = project.image ? FeatureProjectCard : ProjectCard
  return (
    <div className="project-page container">
      <a className="project-page__back mono" href={`${home}#projects`}>
        <span aria-hidden>←</span> {t(ui.allProjects)}
      </a>
      <div className="projects">
        <Card project={project} index={projects.indexOf(project)} page />
      </div>
      <nav className="project-page__more" aria-labelledby="more-projects">
        <h2 id="more-projects" className="mono">
          {t(ui.otherProjects)}
        </h2>
        <ul role="list">
          {projects
            .filter((p) => p !== project)
            .map((p) => (
              <li key={p.id}>
                <a href={pagePath(lang, p.id)}>
                  <strong>{p.name}</strong>
                  <span className="muted">{t(p.kicker)}</span>
                </a>
              </li>
            ))}
        </ul>
      </nav>
      <a className="btn btn--primary" href={`${home}#contact`}>
        {t(ui.contactMe)} <span aria-hidden>→</span>
      </a>
    </div>
  )
}

// On phones only the first projects show until "Show more" is tapped (CSS hides the rest below 640px, so
// every project stays in the HTML and larger screens always show all of them). Keep in sync with the
// `nth-child(n + 3)` rule in index.css.
const MOBILE_PREVIEW = 2

export function Projects() {
  const { t } = useLang()
  const [expanded, setExpanded] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const toggle = () => {
    // Collapsing removes most of the section, so bring its top back into view.
    if (expanded) sectionRef.current?.scrollIntoView({ block: 'start' })
    setExpanded(!expanded)
  }

  return (
    <section id="projects" className="section container" ref={sectionRef}>
      <SectionHead index="02" title={t(ui.sections.projects)} />
      <div className={`projects${expanded ? ' is-expanded' : ''}`} id="project-list">
        {projects.map((p, i) =>
          p.image ? (
            <FeatureProjectCard key={p.id} project={p} index={i} />
          ) : (
            <ProjectCard key={p.id} project={p} index={i} />
          ),
        )}
      </div>
      {projects.length > MOBILE_PREVIEW && (
        <div className="projects__more">
          <button type="button" className="btn" onClick={toggle} aria-expanded={expanded} aria-controls="project-list">
            {expanded ? t(ui.projectsShowLess) : `${t(ui.projectsShowAll)} (${projects.length - MOBILE_PREVIEW})`}
            <span aria-hidden>{expanded ? '↑' : '↓'}</span>
          </button>
        </div>
      )}
    </section>
  )
}
