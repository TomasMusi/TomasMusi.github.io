import { LazyMotion, MotionConfig } from 'motion/react'
import { Contact, Footer, Skills } from './components/Contact'
import { Gallery } from './components/Gallery'
import { Hackathons } from './components/Hackathons'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { ProjectPage, Projects } from './components/Projects'
import { Stats, Work } from './components/Work'
import { ui, type Lang } from './content'
import { LangProvider, useLang } from './lib/lang'
import { MotionPrefProvider, useMotionPref } from './lib/motion-pref'

// Animation features live in a separate chunk so first paint doesn't wait on them, but the fetch
// starts as soon as this module runs instead of after the first render.
const features = import('./lib/motion-features').then((mod) => mod.default)
const loadFeatures = () => features

export default function App({ lang, projectId }: { lang: Lang; projectId?: string }) {
  return (
    <MotionPrefProvider>
      <LangProvider initial={lang} projectId={projectId}>
        <Page />
      </LangProvider>
    </MotionPrefProvider>
  )
}

// One bundle for every page on purpose: React and Motion are ~85% of the JS, so giving each page its
// own chunk saved ~2 KB on project pages and cost the home page ~6 KB and nine extra requests.
function Page() {
  const { t, project } = useLang()
  const { paused } = useMotionPref()
  return (
    <MotionConfig reducedMotion={paused ? 'always' : 'user'}>
      <LazyMotion features={loadFeatures} strict>
        <a href="#main" className="skip-link">
          {t(ui.skip)}
        </a>
        <Nav />
        <main id="main" tabIndex={-1}>
          {project ? (
            <ProjectPage project={project} />
          ) : (
            <>
              <Hero />
              <Stats />
              <Work />
              <Projects />
              <Hackathons />
              <Gallery />
              <Skills />
              <Contact />
            </>
          )}
        </main>
        <Footer />
      </LazyMotion>
    </MotionConfig>
  )
}
