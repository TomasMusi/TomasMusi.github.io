import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { routeFromPath } from './lib/head'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App {...routeFromPath(location.pathname)} />
  </StrictMode>
)

// Production pages are prerendered (scripts/prerender.mjs); the dev server serves an empty root.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
