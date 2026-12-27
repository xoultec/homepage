'use client'

import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { Check, Copy, Download, Share2 } from 'lucide-react'
import { useLanguage } from '~/lib/i18n'

// Programa de referidos: cualquiera se registra, recibe su enlace /r?c=<codigo> y
// comparte. Se muestra el enlace y su código QR.
export default function ReferidosPage() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ nombre: '', cedula: '', whatsapp: '', email: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [link, setLink] = useState('')
  const [errMsg, setErrMsg] = useState('')
  const [copied, setCopied] = useState(false)
  const [qr, setQr] = useState('')

  useEffect(() => {
    if (!link) return
    let cancelled = false
    QRCode.toDataURL(link, { margin: 1, width: 320, color: { dark: '#0f172a', light: '#ffffff' } })
      .then(url => {
        if (!cancelled) setQr(url)
      })
      .catch(() => {
        if (!cancelled) setQr('')
      })
    return () => {
      cancelled = true
    }
  }, [link])

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const cedula = form.cedula.replace(/\D/g, '')
    if (cedula.length !== 11) {
      setStatus('error')
      setErrMsg(t('La cédula debe tener 11 dígitos.', 'The ID number (cédula) must have 11 digits.'))
      return
    }
    setStatus('sending')
    setErrMsg('')
    try {
      const body: Record<string, string> = {
        nombre: form.nombre.trim(),
        cedula,
        whatsapp: form.whatsapp.trim(),
      }
      if (form.email.trim()) body.email = form.email.trim()
      const res = await fetch('/api/referrers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && (data.link || data.codigo)) {
        setLink(data.link || `https://xoultec.com/r?c=${encodeURIComponent(data.codigo)}`)
        setStatus('done')
      } else {
        setStatus('error')
        setErrMsg(
          data.message ||
            data.error ||
            t('No se pudo registrar. Intenta de nuevo.', 'Could not register. Please try again.'),
        )
      }
    } catch {
      setStatus('error')
      setErrMsg(t('Error de conexión.', 'Connection error.'))
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
    } catch {
      /* clipboard bloqueado: el enlace queda visible para copiarlo a mano */
    }
  }

  async function share() {
    const text = t(
      'Prueba PVenta con XoulTec: al contratar recibes RD$2,500 de crédito en tu factura.',
      'Try PVenta from XoulTec: when you sign up you get RD$2,500 credit on your invoice.',
    )
    if (navigator.share) {
      try {
        await navigator.share({ title: 'XoulTec', text, url: link })
        return
      } catch {
        /* cancelado: no hacer nada */
        return
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${link}`)}`, '_blank', 'noopener,noreferrer')
  }

  const inputCls =
    'w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:border-secondary focus:outline-none'

  const rules = [
    t('Se paga una sola vez por negocio referido.', 'Paid once per referred business.'),
    t(
      'Se acredita cuando el negocio referido paga su segundo mes.',
      'Credited when the referred business pays its second month.',
    ),
    t('Si dos personas refieren al mismo negocio, gana el primer enlace.', 'If two people refer the same business, the first link wins.'),
    t(
      'Personas y vendedores reciben efectivo por transferencia; empresas clientes reciben crédito en su factura.',
      'Individuals and sellers are paid in cash by transfer; client companies get credit on their invoice.',
    ),
    t('Aplica la retención de impuestos correspondiente.', 'The applicable tax withholding applies.'),
  ]

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="hero-gradient text-white px-4 pt-24 pb-12 text-center">
        <h1 className="text-3xl font-extrabold mb-3">
          {t('Tú y el negocio que refieras reciben RD$2,500', 'You and the business you refer each get RD$2,500')}
        </h1>
        <p className="text-white/80 text-sm max-w-md mx-auto">
          {t(
            'Comparte tu enlace personal de PVenta. Cuando tu referido contrate, ambos ganan.',
            'Share your personal PVenta link. When your referral signs up, you both win.',
          )}
        </p>
      </section>

      <div className="max-w-xl mx-auto px-4 py-8 space-y-6">
        <section className="bg-white rounded-2xl p-6 shadow-md">
          <h2 className="font-bold text-lg text-dark mb-3">{t('Cómo funciona', 'How it works')}</h2>
          <ol className="list-decimal list-inside text-sm text-gray-600 space-y-1 mb-5">
            <li>{t('Regístrate y recibe tu enlace.', 'Sign up and get your link.')}</li>
            <li>{t('Compártelo con un negocio.', 'Share it with a business.')}</li>
            <li>
              {t(
                'El negocio recibe RD$2,500 de crédito en su factura y tú RD$2,500 cuando pague su segundo mes.',
                'The business gets RD$2,500 credit on its invoice and you get RD$2,500 when it pays its second month.',
              )}
            </li>
          </ol>
          <h2 className="font-bold text-lg text-dark mb-3">{t('Reglas', 'Rules')}</h2>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            {rules.map(r => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>

        {status === 'done' ? (
          <section className="bg-white rounded-2xl p-6 shadow-md text-center space-y-3">
            <h2 className="font-bold text-xl text-dark">{t('¡Listo! 🎉 Este es tu enlace', 'All set! 🎉 This is your link')}</h2>
            <p className="text-secondary font-semibold break-all select-all bg-secondary/10 rounded-xl py-3 px-2 text-sm">{link}</p>
            {qr && (
              <div className="space-y-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt={t('Código QR de tu enlace', 'QR code of your link')} className="w-56 h-56 mx-auto rounded-xl border border-gray-200" />
                <a
                  href={qr}
                  download="qr-referidos-xoultec.png"
                  className="inline-flex items-center justify-center gap-2 text-sm text-secondary font-semibold hover:underline"
                >
                  <Download className="w-4 h-4" />
                  {t('Descargar QR', 'Download QR')}
                </a>
              </div>
            )}
            <div className="flex gap-2">
              <button
                onClick={copy}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-secondary text-secondary font-semibold rounded-lg hover:bg-amber-50 transition"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? t('Copiado', 'Copied') : t('Copiar', 'Copy')}
              </button>
              <button
                onClick={share}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-secondary text-white font-bold rounded-lg hover:opacity-90 transition"
              >
                <Share2 className="w-4 h-4" />
                {t('Compartir', 'Share')}
              </button>
            </div>
          </section>
        ) : (
          <form onSubmit={submit} className="bg-white rounded-2xl p-6 shadow-md space-y-3">
            <h2 className="font-bold text-xl text-dark">{t('Obtén tu enlace', 'Get your link')}</h2>
            <input required value={form.nombre} onChange={set('nombre')} placeholder={t('Nombre completo', 'Full name')} className={inputCls} />
            <input
              required
              inputMode="numeric"
              value={form.cedula}
              onChange={set('cedula')}
              placeholder={t('Cédula (11 dígitos)', 'ID number / cédula (11 digits)')}
              className={inputCls}
            />
            <input required type="tel" value={form.whatsapp} onChange={set('whatsapp')} placeholder="WhatsApp" className={inputCls} />
            <input type="email" value={form.email} onChange={set('email')} placeholder={t('Correo (opcional)', 'Email (optional)')} className={inputCls} />
            {status === 'error' && <p className="text-red-600 text-xs">{errMsg}</p>}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full py-2.5 bg-secondary text-white font-bold rounded-lg hover:opacity-90 transition disabled:opacity-50"
            >
              {status === 'sending' ? t('Enviando...', 'Sending...') : t('Obtener mi enlace', 'Get my link')}
            </button>
          </form>
        )}
      </div>
    </main>
  )
}
