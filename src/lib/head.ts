import { meta, profile, projects, skills, type Lang, type Project } from '../content.ts'

// Content-Security-Policy for the <meta http-equiv> tag (build only: the dev server needs inline scripts
// and a websocket). GitHub Pages can't send response headers, so this is the only place it can live.
// `frame-ancestors` is not allowed in a meta policy: public/_headers sets it on hosts that read that file,
// and the inline frame guard in vite.config.ts stands in for it everywhere else — `inlineScriptHashes`
// lets exactly that script run ('sha256-…' sources), nothing else inline.
// style-src needs 'unsafe-inline': the stylesheet is inlined and motion writes style="" attributes.
export const contentSecurityPolicy = (inlineScriptHashes: string[] = []) =>
  [
    "default-src 'none'",
    ["script-src 'self' https://www.googletagmanager.com", ...inlineScriptHashes.map((h) => `'${h}'`)].join(' '),
    "style-src 'self' 'unsafe-inline'",
    // Google Analytics (loaded only after consent, see components/Consent.tsx).
    "img-src 'self' https://*.google-analytics.com https://*.googletagmanager.com",
    "font-src 'self'",
    "media-src 'self'",
    "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
    "manifest-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
    "object-src 'none'",
    'upgrade-insecure-requests',
  ].join('; ')

export const langPath: Record<Lang, string> = { cs: '/', en: '/en/' }
export const locale: Record<Lang, string> = { cs: 'cs_CZ', en: 'en_US' }

// Every project also has a page of its own: `/projekty/<id>/` in Czech, `/en/projects/<id>/` in English.
export const projectsPath: Record<Lang, string> = { cs: '/projekty/', en: '/en/projects/' }

export const pagePath = (lang: Lang, projectId?: string) => (projectId ? `${projectsPath[lang]}${projectId}/` : langPath[lang])

export type Route = { lang: Lang; projectId?: string }

// Unknown paths (and unknown project ids) fall back to the home page of the path's language.
export function routeFromPath(path: string): Route {
  const lang: Lang = /^\/en(\/|$)/.test(path) ? 'en' : 'cs'
  const id = /^\/(?:en\/projects|projekty)\/([\w-]+)\/?$/.exec(path)?.[1]
  return projects.some((p) => p.id === id) ? { lang, projectId: id } : { lang }
}

// Every prerendered page: the two home pages, then each project in both languages.
export const routes: Route[] = (['cs', 'en'] as const).flatMap((lang) => [{ lang }, ...projects.map((p) => ({ lang, projectId: p.id }))])

// The picture at the top of a project's card (screenshot or logo): one definition for the <picture> in
// components/Projects.tsx and for the preload on the project's own page.
export function projectVisual(p: Project) {
  if (p.image) {
    const set = (ext: string) => `/media/${p.image!.src}-sm.${ext} 800w, /media/${p.image!.src}.${ext} 1600w`
    return { src: `/media/${p.image.src}.webp`, avif: set('avif'), webp: set('webp'), sizes: '(max-width: 1200px) 100vw, 1100px' }
  }
  if (p.logo) {
    const { src, width } = p.logo
    const set = (ext: string) => `/media/${src}-sm.${ext} ${width / 2}w, /media/${src}.${ext} ${width}w`
    // The logo is at most 420px wide (see .project__logo).
    return { src: `/media/${src}.webp`, avif: set('avif'), webp: set('webp'), sizes: '(max-width: 640px) calc(100vw - 100px), 420px' }
  }
}

const findProject = (id?: string): Project | undefined => (id ? projects.find((p) => p.id === id) : undefined)

// Title and description of a page; a project page is described by the project itself.
export function pageMeta(lang: Lang, projectId?: string) {
  const project = findProject(projectId)
  if (!project) return { title: meta.title[lang], description: meta.description[lang] }
  return { title: `${project.name} — ${project.kicker[lang]} | ${profile.name}`, description: project.summary[lang] }
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// <head> tags for one language. Absolute-URL tags (canonical, hreflang, og:url, og:image) need the
// production origin, so they're only emitted once VITE_SITE_URL is set.
export function headTags(lang: Lang, siteUrl = '', projectId?: string): string {
  const site = esc(siteUrl.replace(/\/$/, ''))
  const other: Lang = lang === 'cs' ? 'en' : 'cs'
  const { title, description } = pageMeta(lang, projectId)
  const path = (l: Lang) => pagePath(l, findProject(projectId)?.id)
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="index,follow,max-image-preview:large" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(profile.name)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:locale" content="${locale[lang]}" />`,
    `<meta property="og:locale:alternate" content="${locale[other]}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
  ]
  if (site) {
    tags.push(
      `<link rel="canonical" href="${site}${path(lang)}" />`,
      `<link rel="alternate" hreflang="cs" href="${site}${path('cs')}" />`,
      `<link rel="alternate" hreflang="en" href="${site}${path('en')}" />`,
      `<link rel="alternate" hreflang="x-default" href="${site}${path('cs')}" />`,
      `<meta property="og:url" content="${site}${path(lang)}" />`,
      `<meta property="og:image" content="${site}/media/og.jpg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${esc(meta.ogImageAlt[lang])}" />`,
      `<meta name="twitter:image" content="${site}/media/og.jpg" />`,
    )
  }
  // The project's picture is the largest thing above the fold on its page: fetch it before the JS runs.
  // (Browsers without AVIF support skip this typed preload and use the WebP from the <picture>.)
  const visual = findProject(projectId) && projectVisual(findProject(projectId)!)
  if (visual) {
    tags.push(`<link rel="preload" as="image" type="image/avif" imagesrcset="${esc(visual.avif)}" imagesizes="${esc(visual.sizes)}" fetchpriority="high" />`)
  }
  tags.push(`<script type="application/ld+json">${JSON.stringify(structuredData(lang, site, findProject(projectId))).replace(/</g, '\\u003c')}</script>`)
  return tags.join('\n    ')
}

// Person on its own, or — once the production origin is known — a graph that also describes the site
// and marks the page as that person's profile (WebSite → ProfilePage → Person).
function structuredData(lang: Lang, site: string, project?: Project) {
  // A project as a schema.org CreativeWork; `site` is '' until the production origin is known.
  const work = (p: Project) => ({
    '@type': 'CreativeWork',
    ...(site ? { '@id': `${site}${pagePath(lang, p.id)}#project`, url: site + pagePath(lang, p.id) } : {}),
    name: p.name,
    description: p.summary[lang],
    keywords: p.tech.join(', '),
    inLanguage: lang,
    ...(site && p.image ? { image: `${site}/media/${p.image.src}.webp` } : {}),
    creator: site ? { '@id': `${site}/#person` } : { '@type': 'Person', name: profile.name },
  })
  if (project && !site) return { '@context': 'https://schema.org', ...work(project) }
  if (project) {
    const url = site + pagePath(lang, project.id)
    return {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name: profile.name, inLanguage: ['cs', 'en'] },
        {
          '@type': 'WebPage',
          '@id': `${url}#webpage`,
          url,
          name: pageMeta(lang, project.id).title,
          inLanguage: lang,
          isPartOf: { '@id': `${site}/#website` },
          mainEntity: { '@id': `${url}#project` },
          breadcrumb: { '@id': `${url}#breadcrumb` },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${url}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: profile.name, item: site + langPath[lang] },
            { '@type': 'ListItem', position: 2, name: project.name, item: url },
          ],
        },
        work(project),
        { '@type': 'Person', '@id': `${site}/#person`, name: profile.name, alternateName: 'Tomas Musil', url: `${site}/`, sameAs: [profile.github, profile.linkedin] },
      ],
    }
  }

  const person = {
    '@type': 'Person',
    name: profile.name,
    // Without diacritics too, as people usually type it.
    alternateName: 'Tomas Musil',
    jobTitle: profile.role[lang],
    description: meta.description[lang],
    address: { '@type': 'PostalAddress', addressLocality: 'Brno', addressCountry: 'CZ' },
    worksFor: { '@type': 'Organization', name: 'HAVEL & PARTNERS' },
    affiliation: { '@type': 'EducationalOrganization', name: 'EDUCAnet Brno', url: 'https://brno.educanet.cz/' },
    knowsAbout: skills.flatMap((g) => g.items),
    sameAs: [profile.github, profile.linkedin],
  }
  if (!site) return { '@context': 'https://schema.org', ...person }

  const url = site + langPath[lang]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name: profile.name, inLanguage: ['cs', 'en'] },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profilepage`,
        url,
        name: meta.title[lang],
        inLanguage: lang,
        isPartOf: { '@id': `${site}/#website` },
        mainEntity: { '@id': `${site}/#person` },
      },
      { ...person, '@id': `${site}/#person`, url: `${site}/`, image: `${site}/media/portrait.webp` },
      ...projects.map(work),
    ],
  }
}

// `lastmod`: date of the last content change (YYYY-MM-DD), omitted when unknown.
export function sitemapXml(siteUrl: string, lastmod = ''): string {
  const site = siteUrl.replace(/\/$/, '')
  const alternates = (id?: string) =>
    (['cs', 'en'] as const)
      .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${site}${pagePath(l, id)}" />`)
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${site}${pagePath('cs', id)}" />`)
      .join('\n')
  const urls = routes
    .map((r) => `  <url>\n    <loc>${site}${pagePath(r.lang, r.projectId)}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}${alternates(r.projectId)}\n  </url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`
}

export function robotsTxt(siteUrl: string): string {
  const site = siteUrl.replace(/\/$/, '')
  // The CV contains contact details; keep crawlers away from it (the host can't send X-Robots-Tag).
  return `User-agent: *\nAllow: /\nDisallow: /Tomas_Musil_CV.pdf\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`
}
