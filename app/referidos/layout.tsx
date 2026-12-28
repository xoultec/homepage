import type { Metadata } from 'next'

// La página es un Client Component (useLanguage + formulario), así que la metadata vive aquí.
export const metadata: Metadata = {
  title: 'Programa de referidos',
  description:
    'Refiere un negocio a XoulTec y ambos reciben RD$2,500. Regístrate y obtén tu enlace personal.',
  alternates: { canonical: '/referidos' },
}

export default function ReferidosLayout({ children }: { children: React.ReactNode }) {
  return children
}
