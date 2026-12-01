// URL pubblico del sito (per canonical, Open Graph, sitemap). Impostare VITE_SITE_URL in produzione.
const raw = (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://liaostudios.github.io/impresa-edile-demo'
export const SITE_URL = raw.replace(/\/+$/, '')

/** URL assoluto: le pagine finiscono con "/", i file restano com'sono. */
export const absUrl = (path: string) => {
  const p = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${/\.[a-z0-9]+$/i.test(p) || p.endsWith('/') ? p : `${p}/`}`
}

/** Prefissa i file di public/ con il BASE_URL di Vite. */
export const withBase = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
