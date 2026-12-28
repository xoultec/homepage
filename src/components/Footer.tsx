'use client'

import Link from 'next/link'
import { useLanguage } from '~/lib/i18n'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="footer-gradient text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              {/* Mismo PNG de marca que el Navbar. */}
              <img
                src="/logo-xoultec.png"
                alt="XoulTec"
                width={900}
                height={220}
                className="h-9 w-auto"
              />
            </div>
            <p className="text-sm max-w-sm">
              {t(
                'Soluciones de software empresarial para Republica Dominicana y Estados Unidos.',
                'Enterprise software solutions for the Dominican Republic and the United States.'
              )}
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">{t('Productos', 'Products')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/productos/pventa" className="hover:text-white transition">PVenta</Link></li>
              <li><Link href="/productos/easypos" className="hover:text-white transition">EasyPOS</Link></li>
              <li><Link href="/productos/eclinic" className="hover:text-white transition">eClinic</Link></li>
              <li><Link href="/productos/dental" className="hover:text-white transition">eClinic Dental</Link></li>
              <li><Link href="/productos/autoshop" className="hover:text-white transition">AutoShop Pro</Link></li>
              <li><Link href="/nomina" className="hover:text-white transition">{t('Nómina', 'Payroll')}</Link></li>
              <li><Link href="/productos/eloan" className="hover:text-white transition">eLoan</Link></li>
              <li><Link href="/productos/eduapp" className="hover:text-white transition">EduApp</Link></li>
              <li><Link href="/productos/fri" className="hover:text-white transition">FRI</Link></li>
            </ul>
          </div>

          {/* Enlaces con texto descriptivo a las páginas clave (SEO, 13-dic-2026): el texto del
              enlace le dice a Google de qué trata la página destino. */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('Soluciones', 'Solutions')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/facturacion-electronica" className="hover:text-white transition">{t('Facturación electrónica e-CF', 'E-invoicing (e-CF)')}</Link></li>
              <li><Link href="/productos/pventa" className="hover:text-white transition">{t('Sistema ERP PVenta', 'PVenta ERP system')}</Link></li>
              <li><Link href="/nomina" className="hover:text-white transition">{t('Sistema de nómina RD y EE.UU.', 'DR and US payroll system')}</Link></li>
              <li><Link href="/servicios" className="hover:text-white transition">{t('Soporte técnico remoto', 'Remote tech support')}</Link></li>
              <li><Link href="/soporte-pventa" className="hover:text-white transition">{t('Planes y soporte de PVenta', 'PVenta plans and support')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">{t('Contacto', 'Contact')}</h4>
            <ul className="space-y-2 text-sm">
              <li>sales@xoultec.com</li>
              <li><img src="https://flagcdn.com/16x12/us.png" alt="USA" className="inline align-middle mr-1" />+1 (913) 413-6583 <span className="text-xs text-green-400">(Solo WhatsApp)</span></li>
              <li><img src="https://flagcdn.com/16x12/do.png" alt="RD" className="inline align-middle mr-1" />+1 (809) 252-4007</li>
              <li><a href="https://www.instagram.com/xoultec/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Instagram @xoultec</a></li>
              <li><a href="https://whatsapp.com/channel/0029VbDcsgj5kg72WOClq33W" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">{t('Canal de WhatsApp', 'WhatsApp Channel')}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm space-y-2">
          <p className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/politica-de-proteccion-de-datos" className="hover:text-white transition">
              {t('Política de Protección de Datos', 'Data Protection Policy')}
            </Link>
            <Link href="/soporte-pventa" className="hover:text-white transition">
              {t('Alcance del soporte de PVenta', 'PVenta support scope')}
            </Link>
            <Link href="/referidos" className="hover:text-white transition">
              {t('Programa de referidos', 'Referral program')}
            </Link>
          </p>
          <p>
            {t(
              'XoulTec, LLC (EE.UU.) · XoulTec, EIRL (República Dominicana), empresa del Grupo XoulTec',
              'XoulTec, LLC (USA) · XoulTec, EIRL (Dominican Republic), a XoulTec Group company'
            )}
          </p>
          <p>&copy; {new Date().getFullYear()} XoulTec. {t('Todos los derechos reservados.', 'All rights reserved.')}</p>
        </div>
      </div>
    </footer>
  )
}
