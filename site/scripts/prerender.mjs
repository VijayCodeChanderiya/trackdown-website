// Writes one finished HTML file per page into dist/_p, plus the sitemap. Runs as part of `npm run build`.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { pages, hidden, render } from '../dist-ssr/entry-server.js'

const BASE = 'https://trackdown.in'
const template = await readFile('dist/index.html', 'utf8')
if (!template.includes('<!--head-->') || !template.includes('<div id="root"></div>')) throw new Error('index.html has lost its placeholders')

for (const path of [...pages.map(p => p.path), ...hidden]) {
  const { html, head } = render(path)
  if (!html.includes('<h1')) throw new Error(`No heading on ${path}`)
  const page = template.replace('<!--head-->', () => head).replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
  // Pages live in _p so that /solutions (a page) and /solutions/... (a folder) do not clash on the server.
  const file = path === '/' ? 'dist/index.html' : `dist/_p${path}.html`
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page)
}

const urls = pages.map(p => `  <url><loc>${BASE}${p.path}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''}</url>`)
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
await rm('dist-ssr', { recursive: true })
console.log(`${pages.length} pages and the sitemap are ready in dist`)
