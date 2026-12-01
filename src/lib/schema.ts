import { company } from '../data/company'
import { services } from '../data/services'
import { absUrl } from './site'

const DAY: Record<string, string> = { Lunedì: 'Monday', Martedì: 'Tuesday', Mercoledì: 'Wednesday', Giovedì: 'Thursday', Venerdì: 'Friday', Sabato: 'Saturday', Domenica: 'Sunday' }
const ORDER = Object.keys(DAY)

/** Orari schema.org derivati dagli stessi dati mostrati a video. */
function openingHours() {
  return company.hours.flatMap((h) => {
    if (!/\d{2}:\d{2}/.test(h.value)) return []
    const [from, to] = h.days.split(/\s[–-]\s/)
    const s = ORDER.indexOf(from.trim())
    const e = to ? ORDER.indexOf(to.trim()) : s
    const dayOfWeek = ORDER.slice(s, e + 1).map((d) => DAY[d])
    return h.value.split('·').map((r) => {
      const [opens, closes] = r.trim().split('–').map((t) => t.trim())
      return { '@type': 'OpeningHoursSpecification', dayOfWeek, opens, closes }
    })
  })
}

export const BUSINESS_ID = `${absUrl('/')}#impresa`

export function businessSchema() {
  return {
    '@type': 'GeneralContractor',
    '@id': BUSINESS_ID,
    name: company.name,
    legalName: company.legalName,
    url: absUrl('/'),
    logo: absUrl('/favicon.svg'),
    image: absUrl('/og-image.jpg'),
    description: `${company.tagline}: ristrutturazioni chiavi in mano, bagni, cappotto termico, tetti e nuove costruzioni a ${company.city} e provincia.`,
    telephone: company.phoneHref.replace('tel:', ''),
    email: company.email,
    vatID: `IT${company.vat}`,
    foundingDate: String(company.founded),
    priceRange: '€€',
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address,
      postalCode: company.zip,
      addressLocality: company.city,
      addressRegion: company.province,
      addressCountry: 'IT',
    },
    geo: { '@type': 'GeoCoordinates', latitude: company.geo.lat, longitude: company.geo.lng },
    areaServed: company.areas.map((name) => ({ '@type': 'City', name })),
    openingHoursSpecification: openingHours(),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servizi edili',
      itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: absUrl(`/servizi/${s.slug}`) } })),
    },
    sameAs: Object.values(company.social).filter(Boolean),
  }
}

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absUrl(it.path) })),
})

export const faqSchema = (list: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

export const serviceSchema = (slug: string, name: string, description: string) => ({
  '@type': 'Service',
  name,
  description,
  serviceType: name,
  url: absUrl(`/servizi/${slug}`),
  provider: { '@id': BUSINESS_ID },
  areaServed: { '@type': 'AdministrativeArea', name: `Provincia di ${company.city}` },
})

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes })
