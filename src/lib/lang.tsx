import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { meta, projects, type Lang, type Project, type T } from '../content'
import { langPath, locale, pageMeta, pagePath } from './head'

// `project` is set on a project's own page; `home` prefixes in-page anchors so they also work from there
// ('' on the home page, the home page's path elsewhere).
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (v: T) => string; project?: Project; home: string }

const LangContext = createContext<Ctx | null>(null)

// The URL is the single source of truth: `/` is Czech, `/en/` is English (both prerendered).
export function langFromPath(path: string): Lang {
  return /^\/en(\/|$)/.test(path) ? 'en' : 'cs'
}

export function LangProvider({ initial, projectId, children }: { initial: Lang; projectId?: string; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial)
  const project = projects.find((p) => p.id === projectId)

  useEffect(() => {
    const onPop = () => setLangState(langFromPath(location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    applyMeta(lang, project?.id)
  }, [lang, project?.id])

  const setLang = (l: Lang) => {
    if (l === lang) return
    history.pushState(null, '', pagePath(l, project?.id) + location.hash)
    setLangState(l)
  }

  return <LangContext.Provider value={{ lang, setLang, t: (v) => v[lang], project, home: project ? langPath[lang] : '' }}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}

// Client-side language switch: keep the tags a user (or a share) can see in sync without a reload.
export function applyMeta(lang: Lang, projectId?: string) {
  const { title, description } = pageMeta(lang, projectId)
  document.title = title
  const set = (selector: string, value: string) => document.head.querySelector(selector)?.setAttribute('content', value)
  for (const s of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    set(s, description)
  }
  set('meta[property="og:title"]', title)
  set('meta[name="twitter:title"]', title)
  set('meta[property="og:locale"]', locale[lang])
  set('meta[property="og:locale:alternate"]', locale[lang === 'cs' ? 'en' : 'cs'])
  set('meta[property="og:image:alt"]', meta.ogImageAlt[lang])
  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (canonical) {
    canonical.href = new URL(pagePath(lang, projectId), canonical.href).href
    set('meta[property="og:url"]', canonical.href)
  }
}
