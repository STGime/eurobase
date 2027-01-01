// Structured data for /dedicated-postgres: the Pro+ product with its
// offer, the page's FAQ and a breadcrumb. Written into the pre-rendered
// HTML by vite.config.ts (via routeMeta's jsonLd) and added on SPA
// navigation by the page itself.
//
// Relative import: also loaded from vite.config.ts's Node loader.
import { dedicatedPostgres as dp } from '../data/dedicatedPostgres'

const SITE_ORIGIN = 'https://eurobase.app'

export function dedicatedPostgresJsonLd() {
  const url = `${SITE_ORIGIN}${dp.path}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: 'Eurobase Pro+ — dedicated PostgreSQL',
        description: dp.description,
        url,
        // Required for Google's merchant listings: without it the product
        // isn't eligible for rich results.
        image: [`${SITE_ORIGIN}/blog-pro-plus-available.jpg`, `${SITE_ORIGIN}/og-image-2027.png`],
        brand: { '@type': 'Brand', name: 'Eurobase' },
        category: 'Managed PostgreSQL database',
        offers: {
          '@type': 'Offer',
          price: dp.price,
          priceCurrency: 'EUR',
          url,
          availability: 'https://schema.org/InStock',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: dp.price,
            priceCurrency: 'EUR',
            unitText: 'MONTH',
            referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
          },
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: dp.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_ORIGIN },
          { '@type': 'ListItem', position: 2, name: 'Dedicated PostgreSQL (Pro+)', item: url },
        ],
      },
    ],
  }
}
