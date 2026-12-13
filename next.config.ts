import type { NextConfig } from 'next'
import { products } from './src/lib/products'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Una sola página por producto: los que tienen landing propia (landingPath en
  // src/lib/products.ts) redirigen su /productos/[slug] a ella con 301 (permanente; `permanent: true` daría 308).
  async redirects() {
    return products
      .filter((p) => p.landingPath)
      .map((p) => ({ source: `/productos/${p.slug}`, destination: p.landingPath!, statusCode: 301 as const }))
  },
}

export default nextConfig
