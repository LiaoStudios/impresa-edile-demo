// Dopo `vite build` + `vite build --ssr`: scrive un HTML statico per ogni pagina (contenuto, title, description,
// canonical, Open Graph e JSON-LD già nel markup), più 404.html, sitemap.xml e robots.txt.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = process.cwd()
const dist = path.join(root, 'dist')
const BASE = (process.env.BASE_PATH ?? '/').replace(/\/+$/, '')
const SITE_URL = (process.env.VITE_SITE_URL ?? 'https://liaostudios.github.io/impresa-edile-demo').replace(/\/+$/, '')

const { render, services } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)

const routes = [
  { path: '/', priority: '1.0' },
  { path: '/servizi', priority: '0.9' },
  ...services.map(({ slug }) => ({ path: `/servizi/${slug}`, priority: '0.9' })),
  { path: '/lavori', priority: '0.7' },
  { path: '/chi-siamo', priority: '0.6' },
  { path: '/preventivo', priority: '0.8' },
  { path: '/privacy', priority: null },
]

const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const stripped = template.replace(/\s*<title>[^<]*<\/title>/, '')
// data-path: il client idrata solo se l'HTML corrisponde all'URL (alcuni host servono la home come fallback).
const fill = ({ head, html }, p) =>
  stripped.replace('<!--seo-head-->', head).replace('<div id="root"><!--app-html-->', `<div id="root" data-path="${p}">${html}`)

for (const r of routes) {
  const out = path.join(dist, r.path === '/' ? 'index.html' : `${r.path.slice(1)}/index.html`)
  await mkdir(path.dirname(out), { recursive: true })
  await writeFile(out, fill(render(`${BASE}${r.path}`), r.path))
  console.log('prerender', r.path)
}
await writeFile(path.join(dist, '404.html'), fill(render(`${BASE}/pagina-inesistente`), '404'))

const today = new Date().toISOString().slice(0, 10)
const urls = routes
  .filter((r) => r.priority)
  .map((r) => `  <url><loc>${SITE_URL}${r.path === '/' ? '/' : `${r.path}/`}</loc><lastmod>${today}</lastmod><priority>${r.priority}</priority></url>`)
  .join('\n')
await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log('sitemap.xml + robots.txt + 404.html scritti')
