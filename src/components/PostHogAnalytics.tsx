'use client'

// PostHog: ver por dónde llegan los prospectos (campaña, Instagram, canal de WhatsApp)
// y en qué paso dejan el cuestionario. Se carga con el snippet oficial (sin paquete npm).
//
// Sin cookies ni almacenamiento: persistence 'memory' — cada visita cuenta sola y no
// se guarda nada en el navegador, así que no hace falta aviso de cookies. Tampoco se
// identifica a nadie ni se mandan datos de formularios (autocapture solo de clics).
//
// La clave phc_ del proyecto es pública por diseño (va en el navegador de cada visitante),
// por eso vive aquí y no en Vercel. Solo carga en producción, para no contar visitas locales.
import Script from 'next/script'

const KEY =
  process.env.NEXT_PUBLIC_POSTHOG_KEY ||
  (process.env.NODE_ENV === 'production' ? 'phc_sGor7oBrUviDoFdkAbuiDjyhvEopcJkAGagWKeoUDmYr' : '')
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com'

export function PostHogAnalytics() {
  if (!KEY) return null
  const config = JSON.stringify({
    api_host: HOST,
    persistence: 'memory',
    person_profiles: 'never',
    capture_pageview: 'history_change',
    autocapture: { dom_event_allowlist: ['click'], element_allowlist: ['a', 'button'] },
    mask_all_text: false,
    disable_session_recording: true,
  })
  return (
    <Script id="posthog" strategy="afterInteractive">
      {`!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
posthog.init(${JSON.stringify(KEY)}, ${config});`}
    </Script>
  )
}
