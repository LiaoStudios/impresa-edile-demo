import { Helmet } from 'react-helmet-async'
import { company } from '../data/company'
import { absUrl } from '../lib/site'

interface SeoProps {
  title: string
  description: string
  path: string
  image?: string
  noindex?: boolean
  jsonLd?: object
}

/** Title, description, canonical, Open Graph, Twitter e JSON-LD di una pagina. */
export function Seo({ title, description, path, image = '/og-image.jpg', noindex, jsonLd }: SeoProps) {
  const full = title.includes(company.name) ? title : `${title} | ${company.name}`
  const url = absUrl(path)
  const img = absUrl(image)
  return (
    <Helmet>
      <title>{full}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={company.name} />
      <meta property="og:locale" content="it_IT" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={img} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={full} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  )
}
