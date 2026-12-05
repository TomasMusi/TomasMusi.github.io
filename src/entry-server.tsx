import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import type { Lang } from './content'

export { headTags, pagePath, robotsTxt, routes, sitemapXml } from './lib/head'

export const siteUrl: string = import.meta.env.VITE_SITE_URL ?? ''

export function render(lang: Lang, projectId?: string) {
  return renderToString(
    <StrictMode>
      <App lang={lang} projectId={projectId} />
    </StrictMode>,
  )
}
