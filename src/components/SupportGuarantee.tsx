'use client'

import { Clock } from 'lucide-react'
import { useLanguage } from '~/lib/i18n'
import { WA_RD, WA_RD_DISPLAY, waLink } from '~/lib/contact'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'

// Garantía de soporte (aprobada por el CEO, 13-dic-2026). Regla: la promesa de 5 minutos va
// SIEMPRE junto al horario de soporte; nunca se dice 24/7 ni "siempre". Una sola implementación:
// portada y páginas de producto la importan de aquí.
export function SupportGuarantee({ variant = 'band' }: { variant?: 'band' | 'compact' }) {
  const { t } = useLanguage()

  const promise = t('Respondemos en menos de 5 minutos, en horario de soporte', 'We respond in under 5 minutes, during support hours')
  const hours = t(
    'Lunes a viernes 8:00 a. m.–6:00 p. m. y sábados 8:00 a. m.–2:00 p. m. (hora de República Dominicana), por WhatsApp.',
    'Monday to Friday 8:00 a.m.–6:00 p.m. and Saturdays 8:00 a.m.–2:00 p.m. (Dominican Republic time), by WhatsApp.',
  )
  const href = waLink(WA_RD, t('Hola, quiero hacer una consulta de soporte.', 'Hello, I would like to ask a support question.'))

  if (variant === 'compact') {
    return (
      <section className="py-6 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-600 text-sm">
            <Clock className="inline w-4 h-4 mr-1 -mt-0.5 text-accent" aria-hidden="true" />
            <b className="text-dark">{t('Garantía de soporte:', 'Support guarantee:')}</b> {promise}. {hours}
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-8 bg-white border-y border-gray-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-4 md:gap-8 text-center md:text-left">
        <Clock className="w-10 h-10 shrink-0 text-accent" aria-hidden="true" />
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            {t('Garantía de soporte · Respuesta en menos de 5 minutos', 'Support guarantee · Response in under 5 minutes')}
          </p>
          <h2 className="text-xl md:text-2xl font-bold text-dark">{promise}</h2>
          <p className="text-gray-600 text-sm mt-1">{hours}</p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 shrink-0 bg-primary text-white px-5 py-2.5 rounded-lg font-semibold hover:opacity-90 transition"
        >
          <WhatsAppIcon className="w-5 h-5" />
          {t('Escribir por WhatsApp', 'Write on WhatsApp')} {WA_RD_DISPLAY}
        </a>
      </div>
    </section>
  )
}
