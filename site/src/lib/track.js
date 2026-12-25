import { analyticsId } from '../data/site'

const KEY = 'td_source'
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid']

// Where this visitor came from. Kept for the browser tab only, and sent with an enquiry.
export function getSource() {
  try { return JSON.parse(sessionStorage.getItem(KEY)) || {} } catch { return {} }
}

export function track(event, data = {}) {
  window.dataLayer = window.dataLayer || []
  if (window.gtag) window.gtag('event', event, data)
  else window.dataLayer.push({ event, ...data })
}

export function startTracking() {
  const query = new URLSearchParams(window.location.search)
  const found = Object.fromEntries(PARAMS.filter(p => query.get(p)).map(p => [p, query.get(p).slice(0, 150)]))
  try {
    if (Object.keys(found).length || !sessionStorage.getItem(KEY)) {
      const referrer = document.referrer && !document.referrer.startsWith(window.location.origin) ? new URL(document.referrer).hostname : ''
      sessionStorage.setItem(KEY, JSON.stringify({ landing: window.location.pathname, referrer, ...found }))
    }
  } catch { /* storage is blocked: enquiries still work, only the source is missing */ }

  document.addEventListener('click', e => {
    const href = e.target.closest?.('a')?.href || ''
    if (href.startsWith('tel:')) track('call_click', { page: window.location.pathname })
    else if (href.includes('wa.me/')) track('whatsapp_click', { page: window.location.pathname })
  })

  if (analyticsId) {
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() { window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('config', analyticsId)
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`
    document.head.append(s)
  }
}
