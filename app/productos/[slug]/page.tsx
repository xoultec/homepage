'use client'

import Link from 'next/link'
import { useParams, notFound } from 'next/navigation'
import { useLanguage } from '~/lib/i18n'
import { getProduct, products } from '~/lib/products'
import { ProductHero } from '~/components/ProductHero'
import { FeatureCard } from '~/components/FeatureCard'
import { ScreenshotSection } from '~/components/ScreenshotSection'
import { DashboardPreview } from '~/components/DashboardPreview'
import { SupportGuarantee } from '~/components/SupportGuarantee'
import { CustomerRatings } from '~/components/CustomerRatings'

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = getProduct(slug)
  const { t } = useLanguage()

  if (!product) {
    notFound()
  }

  return (
    <>
      <ProductHero
        name={product.name}
        nameAccent={product.nameAccent}
        descEs={product.descEs}
        descEn={product.descEn}
        market={product.market}
      />

      {product.slug === 'pventa' && <ScreenshotSection />}

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-12 text-center fade-in visible">
            {t('Caracteristicas Principales', 'Key Features')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {product.features.map((feature, i) => (
              <FeatureCard key={i} feature={feature} color={product.color} />
            ))}
          </div>
        </div>
      </section>

      {product.slug === 'pventa' && <DashboardPreview />}

      <SupportGuarantee variant="compact" />

      <CustomerRatings className="bg-white" />

      {product.slug === 'pventa' && (
        <section className="py-12 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-dark mb-3">{t('Pruébalo en línea', 'Try it online')}</h2>
            <p className="text-gray-600 mb-6">
              {t(
                'Entra sin registrarte a una empresa de ejemplo: comercial, clínica o constructora (obras como centros de costo, presupuesto contra lo real y resultado por obra). Los datos se reinician cada noche.',
                'Log in without signing up to a sample company: retail, clinic or construction (projects as cost centers, budget vs. actual and result per project). Data resets every night.',
              )}
            </p>
            <a href="https://pventa.xoultec.com/demo" target="_blank" rel="noopener noreferrer" className="inline-block bg-primary text-white px-6 py-2.5 rounded-lg font-semibold hover:opacity-90 transition">
              {t('Abrir la demo de PVenta', 'Open the PVenta demo')}
            </a>
          </div>
        </section>
      )}

      {product.slug === 'pventa' && (
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-dark mb-3">{t('Planes y alcance del soporte', 'Plans and support scope')}</h2>
            <p className="text-gray-600 mb-6">
              {t(
                'Precios de cada plan, qué incluye el soporte, servicios adicionales, horario y nuestro compromiso con usted.',
                'Prices for each plan, what support includes, additional services, hours and our commitment to you.',
              )}
            </p>
            <Link href="/soporte-pventa" className="inline-block border-2 border-primary text-primary px-6 py-2.5 rounded-lg font-semibold hover:bg-primary hover:text-white transition">
              {t('Ver alcance del soporte de PVenta', 'See PVenta support scope')}
            </Link>
          </div>
        </section>
      )}

      {/* Enlaces internos con texto descriptivo (SEO, 13-dic-2026). */}
      <nav aria-label={t('Otras soluciones de XoulTec', 'Other XoulTec solutions')} className="py-10 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl font-bold text-dark mb-4 text-center">{t('Otras soluciones de XoulTec', 'Other XoulTec solutions')}</h2>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {RELATED.filter(([href]) => href !== `/productos/${product.slug}` && !(product.slug === 'nomina' && href === '/nomina')).map(([href, es, en]) => (
              <li key={href}>
                <Link href={href} className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">{t(es, en)}</Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section className="py-16 hero-gradient">
        <div className="max-w-4xl mx-auto px-4 text-center fade-in visible">
          <h2 className="text-3xl font-bold text-white mb-4">{t(product.ctaEs, product.ctaEn)}</h2>
          <p className="text-gray-300 mb-8">
            {t(product.ctaSubEs, product.ctaSubEn)}
          </p>
          <a href="/#contacto" className="inline-block bg-secondary text-dark px-8 py-3 rounded-lg font-bold text-lg hover:bg-yellow-400 transition cta-pulse">
            {t('Contactar Ahora', 'Contact Now')}
          </a>
        </div>
      </section>
    </>
  )
}

const RELATED: [string, string, string][] = [
  ['/facturacion-electronica', 'Facturación electrónica e-CF con PVenta', 'E-invoicing (e-CF) with PVenta'],
  ['/productos/pventa', 'PVenta: sistema ERP de cotizaciones, ventas e inventario', 'PVenta: quotes, sales and inventory ERP'],
  ['/nomina', 'Sistema de nómina para RD y Estados Unidos', 'Payroll system for the DR and the US'],
  ['/servicios', 'Soporte técnico remoto', 'Remote tech support'],
]
