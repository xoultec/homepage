import type { Metadata } from 'next'

// SEO/Open Graph for /servicios. The page is a Client Component (uses useLanguage),
// so metadata lives in this server layout.
export const metadata: Metadata = {
  title: { absolute: 'Soporte técnico remoto y Videojuegos | XoulTec' },
  description:
    'Soporte remoto a empresas, personas, PC gamer y consolas. Hora pagada por adelantado, con su autorización. L–V 8 a. m.–6 p. m., sáb 8 a. m.–2 p. m. (RD).',
  alternates: { canonical: '/servicios' },
  openGraph: {
    type: 'website',
    locale: 'es_DO',
    siteName: 'XoulTec',
    title: 'Soporte técnico remoto y Videojuegos | XoulTec',
    description:
      'Soporte remoto a US$50/hora y soporte gamer desde US$60/hora. Acceso temporal, autorizado por ti y retirado al terminar.',
  },
}

export default function ServiciosLayout({ children }: { children: React.ReactNode }) {
  return children
}
