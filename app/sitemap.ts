import type { MetadataRoute } from 'next'
import { products, productPath } from '~/lib/products'
import { SITE_URL } from '~/lib/site'

// Sin /auth ni /r: no son páginas para buscar. Cada producto nuevo del catálogo entra solo.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/facturacion-electronica', '/nomina', '/servicios', '/soporte-pventa', '/cuestionario-constructoras', '/cuestionario-empresas', '/ofertas', '/referidos', '/solicitar-apertura', '/politica-de-proteccion-de-datos']
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    // Los productos con landing ya están arriba (/nomina); su /productos/[slug] redirige.
    ...products.filter((p) => !p.landingPath).map((p) => ({ url: `${SITE_URL}${productPath(p)}` })),
  ]
}
