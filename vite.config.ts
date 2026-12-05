import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { contentSecurityPolicy, headTags, routeFromPath } from './src/lib/head.ts'

// Inline the (small) stylesheet into index.html so first paint doesn't wait on an extra request.
function inlineCss(): Plugin {
  return {
    name: 'inline-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = Object.values(bundle).find((f) => f.fileName === 'index.html')
      if (!html || html.type !== 'asset') return
      let source = String(html.source)
      for (const file of Object.values(bundle)) {
        if (file.type !== 'asset' || !file.fileName.endsWith('.css')) continue
        const tag = new RegExp(`<link rel="stylesheet"[^>]*href="/${file.fileName}"[^>]*>`)
        if (!tag.test(source)) continue
        source = source.replace(tag, () => `<style>${String(file.source)}</style>`)
        delete bundle[file.fileName]
      }
      html.source = source
    },
  }
}

// Clickjacking guard for hosts that can't send `frame-ancestors` / X-Frame-Options (GitHub Pages): when the
// page is loaded inside a frame, try to break out of it and hide the document either way. It is inline so it
// runs before anything paints; the CSP allows it by hash. A frame sandboxed without scripts still shows the
// page (nothing but a response header can stop that), but then it's a static page with nothing to hijack.
const frameGuard = `if(self!==top){try{top.location=self.location}catch(e){}document.documentElement.style.display='none'}`
const frameGuardHash = `sha256-${createHash('sha256').update(frameGuard).digest('base64')}`
// public/_headers repeats the policy for hosts that read it; a stale hash there would block the guard.
if (!readFileSync('public/_headers', 'utf8').includes(`'${frameGuardHash}'`)) {
  throw new Error(`public/_headers: script-src must contain '${frameGuardHash}' (the frame guard in vite.config.ts changed)`)
}

// Preload the fonts the hero paints with. Their file names are hashed, so they can only be found here.
// The Czech subset of Bricolage is included everywhere because the name in the h1 ("Tomáš") needs it.
const preloadedFonts = [/bricolage-grotesque-latin-/, /bricolage-grotesque-czech-/, /geist-latin-/, /geist-mono-latin-/]
// Only the Czech page has Czech letters (ě, š, č, ř…) in its body and mono text above the fold.
// scripts/prerender.mjs drops `data-lang` links from the other language's page.
const preloadedFontsCs = [/geist-czech-/, /geist-mono-czech-/]

function preloadAssets(): Plugin {
  return {
    name: 'preload-assets',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = Object.values(bundle).find((f) => f.fileName === 'index.html')
      if (!html || html.type !== 'asset') return
      const names = Object.keys(bundle)
      const fonts = (patterns: RegExp[]) => names.filter((name) => name.endsWith('.woff2') && patterns.some((re) => re.test(name)))
      const links = [
        ...fonts(preloadedFonts).map((name) => `<link rel="preload" as="font" type="font/woff2" href="/${name}" crossorigin />`),
        ...fonts(preloadedFontsCs).map((name) => `<link rel="preload" as="font" type="font/woff2" href="/${name}" crossorigin data-lang="cs" />`),
        // The animation features are a dynamic import of the entry chunk; fetch them in parallel with it
        // instead of only after it has downloaded and run.
        ...names.filter((name) => /motion-features.*\.js$/.test(name)).map((name) => `<link rel="modulepreload" crossorigin href="/${name}" />`),
      ]
      html.source = String(html.source)
        .replace('<!--csp-->', `<meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy([frameGuardHash])}" />\n    <script>${frameGuard}</script>`)
        .replace('<!--app-head-->', `<!--app-head-->\n    ${links.join('\n    ')}`)
    },
  }
}

// Dev server: fill the head the same way scripts/prerender.mjs does for production.
function devHead(siteUrl: string): Plugin {
  return {
    name: 'dev-head',
    apply: 'serve',
    transformIndexHtml(html, ctx) {
      const { lang, projectId } = routeFromPath((ctx.originalUrl ?? ctx.path).replace(/[?#].*$/, ''))
      return html.replace('<html lang="cs">', `<html lang="${lang}">`).replace('<!--app-head-->', () => headTags(lang, siteUrl, projectId))
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  // Never inline fonts as data: URIs (the smallest Czech subset is under Vite's 4 KB limit): it would bloat
  // the inlined CSS on every page and break `font-src 'self'`.
  build: { assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined) },
  plugins: [react(), inlineCss(), preloadAssets(), devHead(loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL ?? '')],
}))
