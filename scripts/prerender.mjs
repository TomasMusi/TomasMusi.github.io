// Renders the app to static HTML for every page — the home page and each project, in both languages
// (`/`, `/en/`, `/projekty/<id>/`, `/en/projects/<id>/`) — so crawlers and link previews
// see real content without running JS. Runs after `vite build` + the SSR build into dist-ssr/.
import { execFileSync } from 'node:child_process'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const ssr = await import('../dist-ssr/entry-server.js')
const template = await readFile('dist/index.html', 'utf8')
const site = ssr.siteUrl.replace(/\/$/, '')
if (site && !/^https?:\/\/[^\s"'<>]+$/.test(site)) throw new Error(`VITE_SITE_URL is not a valid URL: ${site}`)

const files = []
for (const { lang, projectId } of ssr.routes) {
  const file = `dist${ssr.pagePath(lang, projectId)}index.html`
  files.push(file)
  // Function replacements, so a `$&` etc. in the content can't be read as a replacement pattern.
  const html = template
    .replace('<html lang="cs">', `<html lang="${lang}">`)
    // Language-specific preloads (vite.config.ts): keep this language's, drop the others.
    .replace(/^[ \t]*<link[^>]* data-lang="(\w+)"[^>]*>\n/gm, (link, l) => (l === lang ? link.replace(' data-lang="' + l + '"', '') : ''))
    // The portrait is only on the home page; don't make project pages download it.
    .replace(/^[ \t]*(<!--[^\n]*-->\n[ \t]*)?<link rel="preload" as="image"[^>]*portrait[^>]*>\n/m, (link) => (projectId ? '' : link))
    .replace('<!--app-head-->', () => ssr.headTags(lang, site, projectId))
    .replace('<!--app-html-->', () => ssr.render(lang, projectId))
  await mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true })
  await writeFile(file, html)
}

await writeFile('dist/robots.txt', ssr.robotsTxt(site))
if (site) {
  // lastmod = date of the last commit (what a deploy publishes); left out when git isn't available.
  let lastmod = ''
  try {
    lastmod = execFileSync('git', ['log', '-1', '--format=%cs'], { encoding: 'utf8' }).trim()
  } catch {
    // not a git checkout
  }
  await writeFile('dist/sitemap.xml', ssr.sitemapXml(site, /^\d{4}-\d{2}-\d{2}$/.test(lastmod) ? lastmod : ''))
} else {
  console.warn(
    '\n⚠ VITE_SITE_URL is not set (see .env) — canonical, hreflang, og:image and sitemap.xml were skipped.\n',
  )
}

await rm('dist-ssr', { recursive: true, force: true })
console.log(`prerendered ${files.join(', ')}`)
