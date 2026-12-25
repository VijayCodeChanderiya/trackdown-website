import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.jsx'
import { featured, solutions } from './data/site'
import { blogPosts } from './data/blogPosts'

// Every public page, with the date it last changed when we know it.
export const pages = [
  { path: '/' },
  { path: '/solutions' },
  ...[...featured, ...solutions].map(s => ({ path: s.path })),
  { path: '/industries' },
  { path: '/about' },
  { path: '/contact' },
  { path: '/privacy' },
  { path: '/blog' },
  ...blogPosts.map(p => ({ path: `/blog/${p.slug}`, lastmod: p.updated || p.date })),
]
export const hidden = ['/thank-you', '/404']

export function render(path) {
  const context = {}
  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={context}>
        <StaticRouter location={path}><App /></StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  )
  const { title, meta, link, script } = context.helmet
  return { html, head: [title, meta, link, script].map(t => t.toString()).filter(Boolean).join('\n    ') }
}
