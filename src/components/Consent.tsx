import { useEffect, useState } from 'react'
import { ui } from '../content'
import { emailAddress } from '../lib/email'
import { useLang } from '../lib/lang'

const GA_ID = 'G-EPLCBX1BQ9'
type Choice = 'granted' | 'denied'

declare global {
  interface Window {
    dataLayer: unknown[]
  }
}

// Google Analytics loads only after the visitor accepts (GDPR opt-in). gtag is set up here rather than in
// an inline <script>, which the CSP would block.
function loadAnalytics() {
  if (document.getElementById('ga')) return
  window.dataLayer = window.dataLayer || []
  // gtag.js only reads `arguments` objects (plain arrays are ignored), hence the classic function form.
  const gtag: (...args: unknown[]) => void = function () {
    window.dataLayer.push(arguments)
  }
  gtag('js', new Date())
  gtag('config', GA_ID)
  const s = document.createElement('script')
  s.id = 'ga'
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.append(s)
}

// Removes GA cookies left from an earlier "Allow", with and without a domain attribute.
function clearAnalyticsCookies() {
  for (const name of document.cookie.split('; ').map((p) => p.split('=')[0])) {
    if (!name.startsWith('_ga')) continue
    document.cookie = `${name}=; Max-Age=0; path=/`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=${location.hostname}`
  }
}

const read = (): Choice | null => {
  try {
    const v = localStorage.getItem('consent')
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

// Banner on the first visit, plus a footer link to change the choice later.
export function Consent() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)

  // Read after mount so the prerendered HTML hydrates without a mismatch.
  useEffect(() => {
    const c = read()
    if (c === 'granted') loadAnalytics()
    // The tag can rewrite its cookies while the page unloads, so clean up on the next load too.
    else if (c === 'denied') clearAnalyticsCookies()
    else setOpen(true)
  }, [])

  const choose = (c: Choice) => {
    const before = read()
    try {
      localStorage.setItem('consent', c)
    } catch {
      // storage unavailable: the choice holds for this page only
    }
    setOpen(false)
    if (c === 'granted') return loadAnalytics()
    if (before === 'granted') {
      // A loaded tag can't be unloaded: reload without it.
      clearAnalyticsCookies()
      location.reload()
    }
  }

  return (
    <>
      <button type="button" className="footer__link" onClick={() => setOpen(true)}>
        {t(ui.consent.settings)}
      </button>
      {open && (
        <div className="consent" role="dialog" aria-labelledby="consent-title">
          <p id="consent-title">{t(ui.consent.text)}</p>
          <details className="consent__more">
            <summary>{t(ui.consent.more)}</summary>
            {ui.consent.privacy.map((line, i, all) => (
              <p key={i}>
                {t(line)}
                {/* The banner only renders after mount, so the address never lands in the prerendered HTML. */}
                {i === all.length - 1 && (
                  <>
                    {' '}
                    <a href={`mailto:${emailAddress()}`}>{emailAddress()}</a>
                  </>
                )}
              </p>
            ))}
          </details>
          <div className="consent__actions">
            <button type="button" className="btn" onClick={() => choose('denied')}>
              {t(ui.consent.reject)}
            </button>
            <button type="button" className="btn btn--primary" onClick={() => choose('granted')}>
              {t(ui.consent.accept)}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
