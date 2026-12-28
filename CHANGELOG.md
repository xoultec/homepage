# Changelog

## [1.45.0] - 2026-12-28
- feat(referidos): enlace "Referidos" en el menú (escritorio y móvil)

## [1.44.0] - 2026-12-27
- feat(referidos): página /referidos para registrarse como referidor sin cuenta y obtener su enlace personal con QR; /r guarda el código del referidor en el lead

## [1.43.0] - 2026-12-13
- feat(seo): la portada deja de repetir entera la página de facturación electrónica; conserva el hero, la franja y el formulario, y en lugar de las secciones de fondo muestra "Conozca más" con enlaces descriptivos a e-CF, PVenta, nómina y soporte remoto
- feat(seo): columna "Soluciones" en el pie y bloque "Otras soluciones de XoulTec" en cada página de producto, con enlaces descriptivos
- feat(seo): datos estructurados: Organization con @id y sameAs, WebSite y SoftwareApplication enlazados a ella, FAQPage en /soporte-pventa desde la misma lista que se ve en la página
- fix(seo): el SoftwareApplication de la página dental se llamaba "eClinic", igual que el producto eClinic; ahora "eClinic Dental" (y "PVenta ERP")
- feat(seo): títulos y descripciones de eLoan y de eClinic Dental (periodontograma); la tarjeta "Examen Periodontal" pasa a "Periodontograma"
- feat(seo): descripciones de /facturacion-electronica, /nomina, /servicios y /soporte-pventa recortadas a 155 caracteres o menos, para que Google no las corte
- feat(seo): una sola página de Nómina: /productos/nomina redirige 301 a la landing /nomina y sale del sitemap; el pie, las promos, el catálogo y el chat enlazan a /nomina (regla general: un producto con landing propia no tiene página /productos/[slug])

## [1.42.1] - 2026-12-13
- fix(soporte): la garantía de soporte muestra los dos WhatsApp, RD (809) 252-4007 y USA (913) 413-6583, en la portada, la página de soporte y el chat; la franja de la portada pasa debajo de los precios.

## [1.42.0] - 2026-12-13
- feat(soporte): garantía de soporte "Respondemos en menos de 5 minutos, en horario de soporte" (lunes a viernes 8:00 a. m.–6:00 p. m., sábados 8:00 a. m.–2:00 p. m., hora de República Dominicana, por WhatsApp) en la portada, en las páginas de producto, en la página de alcance del soporte de PVenta y en las respuestas del chat; siempre junto al horario.

## [1.41.1] - 2026-12-06
- fix(ecf): se retira la oferta de homologación e-CF sin costo de la página de Facturación Electrónica y del chat; la tarjeta vuelve a decir que hacemos el trámite completo.

## [1.41.0] - 2026-11-30
- feat(analytics): medición anónima de visitas con PostHog, sin cookies, solo en producción.
- docs(privacidad): la política de protección de datos explica la medición anónima (Vercel Analytics y PostHog).
- feat(footer): el pie muestra XoulTec, LLC y XoulTec, EIRL como empresas del Grupo XoulTec.
- feat(ecf): la homologación sin costo para clientes nuevos vale hasta el 31 de diciembre de 2026, en la página de Facturación Electrónica y en el chat.

## [1.40.0] - 2026-11-24
- feat(footer): el pie de página enlaza a Instagram @xoultec y al canal de WhatsApp "XoulTec – Facturación y Ventas".

## [1.39.1] - 2026-11-24
- fix(ecf): la homologación e-CF sin costo se aclara como oferta para clientes nuevos, en la página de Facturación Electrónica y en el chat.

## [1.39.0] - 2026-11-24
- feat(ecf): la homologación ante la DGII como emisor de e-CF aparece como sin costo con XoulTec en la página de Facturación Electrónica (tarjeta "Te dejamos listo ante la DGII") y en las respuestas del chat, con la misma frase que la campaña de correos.

## [1.38.1] - 2026-11-23
- fix(seo): la descripción para buscadores y redes de Facturación Electrónica ya no dice "antes del 15 de noviembre de 2026", un plazo que ya venció; se redacta sin fecha.

## [1.38.0] - 2026-11-21
- feat(ratings): las calificaciones de los clientes pesan más en el sitio: en la portada, un bloque a la derecha del titular con el promedio y los testimonios desplazándose solos; en todas las páginas, la misma columna flotante a la derecha (encima del chat), de alto completo en pantallas anchas y como botón "★ 5.0 · N clientes" en pantallas chicas y móvil, minimizable. Se quitó la sección completa de la portada.
- fix(home): los enlaces Inicio, Contacto y Nosotros ya no dejan el título debajo de la barra fija; la columna de testimonios ya no muestra un hueco en blanco.

## [1.37.0] - 2026-11-19
- feat(ratings): sección "Lo que dicen nuestros clientes" en la portada y en cada producto, con la calificación del 1 al 5 que dan los clientes al cerrar sus casos de soporte, leída en vivo de PVenta (se actualiza cada hora): promedio, cantidad y los testimonios que el cliente permitió publicar y XoulTec aprobó, firmados con el nombre del negocio. Si no hay datos, la sección no se muestra.

## [1.36.0] - 2026-11-19
- feat(products): PVenta muestra Centros de Costo y Presupuesto (resultado y margen por obra, proyecto o departamento, y presupuesto contra lo real) y Liquidación de Importación (costo real por producto del embarque y precio sugerido). Nueva sección "Pruébalo en línea" con el enlace a la demo de PVenta (comercial, clínica y constructora), y el chat la ofrece cuando preguntan por PVenta, constructoras, centros de costo o presupuestos.

## [1.35.0] - 2026-11-18
- feat(pricing): sección "Nosotros lo hacemos por usted" (contabilidad automática con cierres y 606/607, conciliación de bancos, compras desde la factura del suplidor con orden, recepción y factura); la tarjeta Todo Incluido, la tabla de planes y el chat lo destacan. Aclara que no sustituye al contador de la empresa: él sigue auditando, revisando y presentando. El aviso "La contabilidad automática NO sustituye al contador" va destacado al inicio de la sección, en la tarjeta Todo Incluido, en la tabla de planes, en las preguntas frecuentes de Soporte PVenta y en la ficha de Contabilidad Automática.

## [1.34.0] - 2026-11-17
- feat(pricing): Enterprise pasa a "desde US$299" y su tarjeta parte de "Todo lo del Todo Incluido, y además" (varias empresas y sucursales con consolidado, usuarios y bodegas ilimitados, alto volumen, 8 h de acompañamiento, soporte prioritario); tabla de planes y chat actualizados.

## [1.33.2] - 2026-11-17
- fix(pricing): vendedores, comisiones y app móvil se muestran en Todo Incluido (tarjetas, tabla de planes, nota de la app y chat), igual que en PVenta.

## [1.33.1] - 2026-11-17
- fix(pricing): la tarjeta de Todo Incluido parte de "Todo lo del Comercial, y además" (contabilidad automática y bancos, cuentas por pagar y 606, hasta 3 bodegas, dashboard y perfiles) en vez de listar menos renglones que el Comercial.

## [1.33.0] - 2026-11-17
- feat(pricing): el plan Comercial de PVenta incluye órdenes de compra y recepción de mercancía junto con el inventario; cuentas por pagar y pagos a suplidores siguen en Todo Incluido (tabla de planes, tarjeta del Comercial y chat).

## [1.32.1] - 2026-11-15
- fix(products): el texto de Contabilidad Automática de PVenta describe lo que hace la herramienta, sin garantías de resultado, y aclara que la revisión contable de nuestro equipo es un servicio aparte.

## [1.32.0] - 2026-11-15
- feat(products): PVenta muestra la contabilidad automática entre sus módulos: postea cada noche ventas, compras, cobros y pagos, completa las cuentas del catálogo, cierra cada mes y el año, con revisión del equipo financiero de XoulTec.

## [1.31.2] - 2026-11-15
- fix(cuestionario-constructoras): textos iguales al documento: "¿Cuántos años tiene la empresa operando?", unos 20 minutos y nota de confidencialidad.
- fix(cuestionario-empresas): la presentación y la descripción de la página recomiendan "el plan de PVenta que más le conviene", sin limitarlo a la facturación electrónica; nota de confidencialidad.

## [1.31.1] - 2026-11-15
- fix(cuestionario-empresas): el aviso de `/facturacion-electronica` y `/soporte-pventa` invita a adquirir un plan ("¿Desea adquirir uno de nuestros planes?"), no solo a facturar electrónicamente.

## [1.31.0] - 2026-11-15
- feat(cuestionario-empresas): página nueva `/cuestionario-empresas` con el cuestionario para todas las empresas que no son constructoras (18 preguntas en 7 secciones, más "2. Su rubro"), para recomendarles el plan de PVenta para la facturación electrónica. Como el de constructoras: se empieza por el RNC, el nombre sale de la DGII y las respuestas se guardan en PVenta por RNC (tipo `business`), con borrador en el navegador y enlace de edición por correo.
- feat(cuestionario-empresas): la pregunta 1 (a qué se dedica la empresa) es obligatoria y decide qué bloque de "Su rubro" se ve: solo el de su tipo. "Constructora" muestra un enlace a `/cuestionario-constructoras`; "Otro" pide especificar y abre el bloque "Otro tipo de empresa", con sus tres preguntas obligatorias. Elegir "Otro" en el tipo de lo que distribuye, vende o presta obliga a especificarlo. Solo se envían las respuestas del bloque que se ve, y el resumen que llega a ventas las incluye.
- feat(cuestionario-empresas): ruta `/api/cuestionario-empresas` hacia PVenta con la clave del servidor y el mismo límite por IP que el de constructoras. La página entra en el sitemap, y `/soporte-pventa` y `/facturacion-electronica` la enlazan ("¿Necesita facturar electrónicamente? Complete el cuestionario y le recomendamos su plan").
- refactor(cuestionario-constructoras): el cuestionario por RNC pasa a un componente común que usan las dos páginas. El de constructoras no cambia: mismas preguntas, claves, borrador y resumen.

## [1.30.0] - 2026-11-15
- feat(cuestionario-constructoras): nueva sección "9. Lo que hoy les cuesta" (5 preguntas sobre sus puntos débiles: tiempo, pérdidas de dinero o control, información que no tienen a tiempo, errores que se repiten y lo que cambiarían). Prioridades pasa a ser la sección 10; el cuestionario queda en 44 preguntas.

## [1.29.0] - 2026-11-15
- feat(cuestionario-constructoras): página nueva `/cuestionario-constructoras` con el cuestionario para constructoras (39 preguntas en 9 secciones). Se empieza por el RNC y el nombre de la empresa sale de la DGII. Las respuestas se guardan en PVenta por RNC: volver a entrar con el mismo RNC en el mismo navegador, o con el enlace que llega al correo del contacto, carga lo enviado para actualizarlo. Lo que se va escribiendo queda como borrador en el navegador hasta pulsar Enviar. Español por defecto, con inglés.
- feat(cuestionario-constructoras): ruta `/api/cuestionario-constructoras` que pasa las peticiones a PVenta con la clave del servidor (`LEADS_API_KEY`, la misma de los leads), con límite por IP. La página entra en el sitemap y `/soporte-pventa` la enlaza ("¿Es constructora? Complete el cuestionario").

## [1.28.5] - 2026-11-14
- fix(chat): el prompt de XoulBot lleva los productos solo en el idioma de la página (unos 4 mil tokens en vez de 8 mil). Con el plan gratis de Groq (8 mil tokens por minuto, contando la respuesta) cada pregunta se rechazaba con 413 y el chat contestaba "hubo un error".

## [1.28.4] - 2026-11-14
- fix(chat): XoulBot volvía a responder "hubo un error" a todo porque Groq retiró el modelo llama-3.3-70b-versatile. Ahora usa openai/gpt-oss-120b, que se puede cambiar con la variable GROQ_MODEL.

## [1.28.3] - 2026-11-14
- fix(soporte-pventa): la tabla de horario muestra también la hora Central de EE. UU. (6:00 a. m. a 4:00 p. m. y sábados 6:00 a. m. a 12:00 p. m.) y una nota con el horario de verano de EE. UU.

## [1.28.2] - 2026-11-14
- fix(soporte-pventa): la página de alcance del soporte muestra los dos WhatsApp, 809-252-4007 (RD) y +1 913-413-6583 (EE. UU.).

## [1.28.1] - 2026-11-14
- fix(chat): la sección de planes de PVenta del prompt queda corta.

## [1.28.0] - 2026-11-14
- feat(chat): XoulBot conoce los planes de PVenta (precios, usuarios y módulos principales) y envía a `/soporte-pventa` para el alcance del soporte. Ya no responde que el precio de PVenta "depende de las necesidades".

## [1.27.0] - 2026-11-14
- feat(pventa): nueva página `/soporte-pventa`, "Alcance del soporte de PVenta", vigente desde el 14 de noviembre de 2026, en español y en inglés. Muestra los planes con precios y lo que incluye cada uno, los opcionales, lo que no incluye la mensualidad, la asesoría financiera y contable, los servicios adicionales y los paquetes de horas prepagados, las personas de contacto, las sesiones con costo, el horario y los canales (WhatsApp y correo con enlace), los tiempos de respuesta, nuestro compromiso con el cliente y las preguntas frecuentes. Las tablas se desplazan de lado dentro de su caja en el celular. Se enlaza desde la página de PVenta y el pie de página, y entra al sitemap.
- feat(ecf): los precios de `/facturacion-electronica` coinciden con los planes de `/soporte-pventa`: entra el plan Comercial (US$59, 3 usuarios), Enterprise pasa de "A cotizar" a "Desde US$249" al mes y Todo Incluido dice "Llevar toda la empresa en PVenta" en vez de "sin límites". En la comparación, inventario, CxC/CxP y bancos "se activan al subir de plan, sin migrar". Enlace a todos los módulos de cada plan. El formulario de apertura reconoce el plan Comercial.

## [1.26.3] - 2026-11-14
- fix(servicios): el subtítulo del soporte remoto ya no menciona países.

## [1.26.2] - 2026-11-14
- fix(servicios): la tarjeta de Videojuegos ya no dice "RD y Estados Unidos"; muestra "Tarifa única", igual que el soporte remoto.

## [1.26.1] - 2026-11-14
- fix(servicios): el soporte técnico remoto pasa a tarifa única de US$50/h para cualquier país, para empresas y personas. Antes tenía precio por país: US$40 en RD y US$75 en EE. UU. Videojuegos sigue en US$60/h.

## [1.26.0] - 2026-11-14
- feat(servicios): nueva página `/servicios` con el soporte técnico remoto para empresas (RD US$40/h, EE. UU. US$75/h) y la unidad de Videojuegos (US$60/h). Explica cómo funciona: escribes por WhatsApp, autorizas el acceso temporal, pagas la primera hora con Stripe y retiras el acceso al terminar. Muestra el horario de atención. "Servicios" entra al menú y al sitemap, y el chat conoce estos servicios, sus precios y el horario.

## [1.25.0] - 2026-11-06
- feat(seo): el sitio publica `sitemap.xml` y `robots.txt`, usa `www` como dirección oficial con canonical por página, y agrega datos estructurados de la empresa, del sitio y de cada producto.
- feat(seo): cada producto publica su propio título y descripción, que estaban en el catálogo pero no salían; `/ofertas` y la política de datos estrenan los suyos, y la portada tiene un título orientado a lo que se busca.
- fix(seo): las landings ya no repiten la marca en el título, y el pie de página muestra el año actual.

## [1.24.0] - 2026-10-20
- feat(facturacion-electronica): el plan Todo Incluido pasa de US$49 (2 usuarios incluidos + US$3 c/u) a **US$125 base + US$4 por usuario, hasta 8** — a US$49 no era rentable y no todas las empresas aplicaban
- fix(facturacion-electronica): fuera la promesa de "sin tope de ingresos" de la tarjeta del plan, de la tabla comparativa y de la descripción SEO/Open Graph

## [1.23.1] - 2026-09-18
- fix(api): `/api/chat`, `/api/leads` y `/api/signup` ahora limitan por IP, topan el tamaño del cuerpo y `/api/chat` acepta solo turnos `user`/`assistant` de largo acotado (ya no se puede inyectar un rol `system` ni gastar la cuota de Groq con mensajes gigantes)
- chore(security): el repo deja de versionar `marketing/`, `.claude/tareas/` y `.claude/settings.local.json` (material interno; quedan en `.gitignore`)

## [1.23.0] - 2026-09-17
- feat(checkout): el sitio **ya puede cobrar** — las tarjetas de precio de `/facturacion-electronica` y `/nomina` estrenan botón de suscripción contra Stripe Payment Links, que hasta ahora eran texto sin salida: el 16-sep alguien intentó comprar la membresía y el único camino era un formulario que espera aprobación manual
- feat(checkout): mientras un Payment Link no esté configurado, **el botón no promete un pago que no existe** — baja al formulario de la misma página, así que el sitio se puede desplegar antes o después de crear los links
- feat(checkout): quien vuelve del pago con `?paid=1` ve **"Pago recibido"** en `/solicitar-apertura` y se le pide el **mismo correo** con el que pago — se cobra primero y se aprovisiona después, y el correo es el puente entre el cobro y la solicitud
- fix(monitoreo): el guardián de Chrome **miraba procesos, no navegadores** — diez procesos `--headless` colgados desde el 2-sep lo hacian dar Chrome por abierto, y un Chrome headless no carga extensiones: cinco pasadas seguidas del chequeo de IG murieron así
- fix(monitoreo): el chequeo de IG **abre Chrome el mismo** si no hay ninguno, en vez de depender de que alguien se acuerde — cuatro pasadas programadas seguidas no revisaron la bandeja porque la PC reinició y nadie volvio a abrirlo
- fix(monitoreo): un `select_browser` fallido **ya no aborta el chequeo** — esas herramientas no reportan el emparejamiento de forma fiable y el juez es `tabs_context_mcp`: si conecta, hay navegador
- fix(monitoreo): la salida de la sesión hija **se lee en UTF-8** — sin `-Encoding UTF8` el log se llenaba de caracteres rotos
- feat(marketing): las tres gráficas del **sector Construcción** (protocolo, unidades, obras en proceso), con sus fuentes re-renderizables y sello de SIMULACIÓN — no hay ninguna obra real corriendo
- docs(marketing): campaña del sector Construcción publicada y programada en IG, con el riesgo aceptado por escrito (el modulo de obras no esta desplegado, así que el copy habla del rubro y nunca de clientes)
- docs(marketing): queda documentado que **un post programado por Instagram no sella el latido ni saca los estados de WhatsApp** — la alarma POST MUDO del 8-sep era falsa por eso

## [1.22.1] - 2026-08-25
- fix(monitoreo): el chequeo de IG **se colgaba al elegir PowerShell** — hacía la revisión completa y se congelaba al sellar el latido, porque el allowlist solo cubre `Bash(node:*)`; el prompt ahora exige Bash para todo comando de consola
- docs(monitoreo): el chequeo **deja de vivir en un loop de sesión** y pasa a la tarea programada de Windows, verificada con un disparo manual y dos automáticos seguidos

## [1.22.0] - 2026-08-24
- feat(monitoreo): el chequeo de DMs de **@xoultec queda anclado a una tarea programada de Windows** (`XoulTec - Chequeo IG`, 8:00am y 4:00pm) — ya no depende de que haya una ventana de Claude abierta, que es como se perdieron 20 días de revisión en julio
- feat(monitoreo): el wrapper **compara el sello del latido antes y después** de cada corrida; si el chequeo no se hizo, avisa por Telegram en vez de fallar en silencio
- fix(monitoreo): el prompt del chequeo **llegaba partido en palabras** — `Start-Process -ArgumentList` con un array une con espacios y no entrecomilla, así que la sesión recibía solo `Lee`

## [1.21.1] - 2026-08-23
- fix(móvil): las **seis capacidades del Agente caben también en el teléfono** — se apilaban en seis filas (~690px) y ahora van en dos columnas solo con el título (~250px); la descripción aparece de `sm` en adelante. Escritorio sin cambios

## [1.21.0] - 2026-08-23
- feat(portada): **todo lo que decide la compra cabe en la primera pantalla** — de 843px a 699px hasta el final del bloque del Agente: titular, promesa, los dos protagonistas, los botones de WhatsApp, las seis capacidades y el call center, sin scroll
- feat(portada): la franja pasa a **tres columnas** — Agente, app móvil y **contacto**; quien se convence leyendo las dos primeras tiene los botones de WhatsApp al lado
- feat(portada): botones de WhatsApp de verdad (verde sólido) con la bandera del país y el **glifo real de WhatsApp** — se agrega `WhatsAppIcon`, porque lucide no trae iconos de marca y se venía usando un bocadillo genérico
- feat(portada): la lista del Agente suma las **dos capacidades que faltaban** — "te dice qué poner en oferta" y "completa los datos que faltan"; la consola tiene seis pestañas y la página contaba cuatro
- fix(portada): fuera los dos botones del hero, que competían entre sí justo encima de lo que hay que leer (uno de ellos parpadeando)
- fix(hero): **el titular quedaba parcialmente debajo de la barra de navegación** en `/`, `/ofertas`, `/r` y `/solicitar-apertura` — la navbar es fija y ocupa 104px, y el hero solo dejaba 80px de margen; tres de esas páginas ya venían rotas
- refactor(portada): el call center pasa de caja a una línea, y los textos de franja y tarjetas se aprietan a 3 y 2 líneas sin perder contenido

## [1.20.1] - 2026-08-23
- refactor(ecf): la sección del Agente de Marketing sube por encima de precios — se ve qué hace el sistema antes de ver cuánto cuesta, y encadena directo con la franja que plantea el problema

## [1.20.0] - 2026-08-23
- feat(ecf): **el Agente de Marketing pasa al frente** — el h1 deja de decir "y todo tu negocio en un sistema" (que dice cualquier ERP) y pasa a "y un ERP que además sale a trabajar tu cartera"; el cintillo del hero, que es el sitio de más peso, deja la certificación DGII y pasa al Agente
- feat(ecf): **la franja de la fecha límite se elimina entera** — obligación, plazo y multas de 5 a 50 salarios mínimos. La DGII ya insiste bastante con los clientes; esa franja ahora dice "Tu cartera es más grande de lo que tus vendedores alcanzan a atender"
- fix(ecf): fuera las afirmaciones comparativas públicas — "Ningún otro ERP hace esto" pasa a "No solo factura:"; la página habla de lo que hace este producto, no de lo que no hacen los demás
- fix(ecf): fuera "— incluida" de la app móvil, misma línea que el mes gratis
- fix(ecf): la certificación DGII vuelve a la parrilla de capacidades, donde ya no queda duplicada con el cintillo

## [1.19.0] - 2026-08-23
- feat(ecf): entra el **Agente de Marketing**, que no aparecía en la landing y es lo que diferencia a PVenta de cualquier ERP — reorden por historial, persecución de cobros, recuperación del cliente dormido, piezas de redes con IA y la **cola del call center**, donde el Agente asigna el canal y la pantalla explica por qué hay que llamar
- feat(ecf): se dice explícitamente que el Agente se cobra por uso y no va en la mensualidad
- fix(ecf): fuera el banner "Promo de lanzamiento: 1 mes gratis", que iba justo debajo del título "Precios claros, sin letra chica"
- fix(ecf): fuera "Te certificamos ante la DGII — gratis", su badge y el "sin costo"; el argumento es que el trámite lo hacemos nosotros
- fix(ecf): fuera "y descuento" del botón y del formulario, y la etiqueta "PRECIO DE LANZAMIENTO" sobre los US$49
- fix(ecf): se elimina el duplicado — la tarjeta "Te dejamos listo ante la DGII" repetía el cintillo del hero casi palabra por palabra
- fix(ecf): la app móvil estaba descrita como "toman pedidos y cotizaciones"; son 48 pantallas — facturar, cobrar, depositar el efectivo de la calle, inventario físico, visita y carga de factura de compra por foto
- chore(public): se eliminan cinco assets sobrantes de la plantilla original (dos hexágonos, una captura de "SIC - Accounts Payable" y dos duplicados)

## [1.18.0] - 2026-08-23
- fix(contacto): **el WhatsApp de la web apuntaba a un número muerto desde 2024** — el formulario de la portada y el traspaso a ventas del chat mandaban a un Google Voice que nunca pudo tener WhatsApp; quien pulsaba "escríbenos" veía "este número no está en WhatsApp"
- fix(contacto): los números viven ahora en `src/lib/contact.ts` en vez de copiados en tres componentes, que fue la causa de que uno se quedara dos años atrás
- feat(contacto): la persona **elige entre RD y USA**, y hay un camino directo de un toque sin llenar el formulario
- fix(contacto): se quita la redirección automática a `mailto:` que secuestraba la pantalla justo cuando WhatsApp intentaba abrir
- fix(marca): **el favicon era un hexágono de otra plantilla**, y la X del navbar y el footer era una letra en peso 700 en vez de la marca; ahora usan el PNG exacto del avatar de Instagram/WhatsApp
- feat(marca): se agrega la **imagen de enlace (Open Graph)**, que no existía — compartir xoultec.com por WhatsApp salía sin logo
- feat(cta): `/r` y `/ofertas` pasan de promoción a contacto ("Hablemos de tu negocio"); el "primer mes GRATIS" sale de las dos páginas
- feat(cta): cada clic de contacto registra canal y referidor en Vercel Analytics, para que la atribución no dependa de que la persona mande el mensaje
- fix(ofertas): se elimina la sección "Ofertas", que repetía los mismos productos de la parrilla de abajo
- docs(marketing): el enfoque pasa al motor de referidos e Instagram queda en mantenimiento; se agrega el paquete de envío de la Semana 1

## [1.17.0] - 2026-08-21
- feat(marketing): gráfica "El acuerdo que vive en la memoria de alguien"
- docs(marketing): publicado el carrusel verde de la segunda mitad (`DcTJmXlFk5o`) y el estado del WhatsApp 913; queda registrada la receta del **upload de imágenes locales a estados**, que sí se puede automatizar
- docs(marketing): el estado del 809 también salió — el bloqueo era la ventana de Chrome, no la sesión
- docs(marketing): chequeos de monitoreo del 21-ago — los cuatro buzones vacíos, cero comentarios nuevos desde el 6-jul y el carrusel del día sin engagement en sus primeras 2h
- docs(marketing): el HANDOFF ahora documenta los **dos** latidos del centinela (`--latido-ig` tras chequear, `--latido-post` tras publicar); solo estaba el primero, y eso disparó una falsa alarma de "lleva días sin publicar"
- chore(claude): permisos acumulados de la sesión en `settings.local.json`

## [1.16.0] - 2026-08-21
- feat(marketing): campaña **go green** completa — lanzamiento, pieza de referido y la serie "antes/hoy" (digitalizar = conservar), con guía de tono en `marketing/instagram/enfoque-verde.md`
- feat(marketing): tanda **fuerza de ventas** — comisiones, ruta del vendedor, TV simulado del GPS y la gráfica "Cartera que se apaga" con plazas simuladas
- feat(marketing): reel del GPS generado **desde el TV simulado**, sin grabar pantalla
- feat(marketing): sector **farma** — pieza de "lote que vence" y listas de prospección
- feat(marketing): lámina 6 de cierre verde en el carrusel e-CF
- feat(marketing): catálogo de WhatsApp con los 9 productos, cargado en los dos números (RD 809 y USA 913)
- feat(marketing): foto de perfil unificada entre Instagram y WhatsApp
- chore(claude): hook de `SessionStart`/`PostCompact` que reanuncia el monitoreo de Instagram cuando el loop muere con un `/clear` o `/compact`
- docs(marketing): registro continuo del monitoreo de @xoultec — bienvenidas, follows, chequeos y las reglas que salieron de ellos (verificar zona antes de seguir, distinguir cliente de prospecto, regla de corte tras una explicación clara, y el DM personalizado como default)

## [1.15.0] - 2026-08-09
- feat(analytics): integra Vercel Web Analytics para medir visitas por página (tráfico por URL, países, dispositivos y referrers)
- feat(facturacion-electronica): destaca la app móvil para la fuerza de ventas — callout "incluida" y nueva fila en la comparativa

## [1.14.0] - 2026-07-04
- feat(email): el banner del footer de los correos (factura, estado de cuenta, cotización) pasa de branding a **CTA de referido** — "¿Necesitas un ERP así? · 🌱 Digital, menos papel más planeta · 1er mes GRATIS" (ES/EN), enlazando a `/ofertas` con UTM. Enciende el motor de boca en boca (P1) en cada correo que ya envía la cartera activa.

## [1.13.2] - 2026-07-02
- fix(referidos): el título de `/r` ahora dice "…te recomendó **PVenta ERP**" (marca consistente con la campaña)

## [1.13.1] - 2026-07-02
- fix(leads): el CTA de `/r` y `/ofertas` ya no obliga a usar Instagram — ahora ofrece **WhatsApp RD + USA** (principal, con el mensaje/referido pre-cargado) e Instagram DM como opción, para no perder a quien no tenga IG

## [1.13.0] - 2026-07-02
- feat(leads): mientras el form de captura está fuera (falta `LEADS_API_KEY` en Vercel), `/r` (referido de la app móvil "Referir a cliente") y `/ofertas` redirigen al **DM de Instagram** (`ig.me/m/xoultec`) con un mensaje copiable que incluye al vendedor referidor, en vez del formulario roto — nuevo componente `DmCta`; WhatsApp como respaldo. Se revierte a `<LeadForm />` cuando se configure `LEADS_API_KEY`

## [1.12.0] - 2026-07-02
- fix(referidos): la landing `/r` ahora captura un **lead** (para que el equipo de ventas contacte al prospecto) en vez de una solicitud de apertura — así un referido no genera la apertura de una empresa sin negociación previa; el vendedor referidor viaja con el lead para su atribución

## [1.11.0] - 2026-07-02
- feat(referidos): landing `/r` que captura al vendedor referidor (t=RNC, u=usuario) del QR de la app móvil de PVenta y lo reenvía por el formulario de apertura para atribuir la comisión

## [1.10.1] - 2026-07-01
- chore: usar webpack en `next dev`; ignorar `Thumbs.db`; documentación de marketing (guías de WhatsApp, brief del banner de email y assets de campaña)

## [1.10.0] - 2026-07-01
- feat(email): banners de agradecimiento para el pie de los correos de PVenta (ES/EN), 1200×300 (~18 KB), en ubicación fija `public/email/campana-{es,en}.png` (servidos en `xoultec.com/email/`); incluye HTML fuente re-renderizable en `marketing/email-banner-src/`

## [1.9.0] - 2026-06-30
- feat(solicitar-apertura): nueva página pública `/solicitar-apertura` para que un prospecto solicite la apertura de su empresa (empresa, país DO/US, estado, RNC/EIN, tipo comercial/clínica, contacto), bilingüe es/en; proxy server-side `/api/signup` que reenvía la solicitud al portal operador (`OPERATOR_SIGNUP_URL`) para revisión/aprobación

## [1.8.2] - 2026-06-21
- feat(facturacion-electronica): plan Enterprise (a cotizar) para empresas grandes / alto volumen; Todo Incluido limitado a hasta 3 bodegas y hasta 8 usuarios (más → Enterprise); nueva sección con los módulos del ERP; hero más conciso para móvil

## [1.8.1] - 2026-06-21
- fix(landing): hero de la landing e-CF más conciso para móvil (titular más corto, sin el párrafo extra)

## [1.8.0] - 2026-06-21
- feat(facturacion-electronica): planes competitivos — Emprendedor US$19 (solo e-CF) y Todo Incluido US$49 (precio de lanzamiento) + US$3 por usuario adicional (2 incluidos), ERP completo, bodegas ilimitadas y sin tope de ingresos; banner "1 mes gratis" y comparativa actualizada (usuarios US$3, bodegas ilimitadas)
- feat(nomina): nueva landing de campaña `/nomina` (RD + USA, US$4 por empleado sin cuota base, comparativa por capacidad, cross-sell a PVenta) integrada al catálogo de productos vía `Product.landingPath`

## [1.7.0] - 2026-06-21
- feat(facturacion-electronica): nueva landing `/facturacion-electronica` (Ley 32-23 / e-CF) con hero de urgencia (15-nov-2026), precios (Emprendedor US$35 / Todo Abierto US$125 + US$6 por usuario), comparativa "una suscripción, no cuatro", cómo funciona, features e-CF reales y captura de leads (`source=ecf_campaign`); incluye el plus "certificación como emisor electrónico ante la DGII gratis"
- feat(home): la página de inicio ahora lidera con la landing e-CF (info + registro directo), conservando Productos, Nosotros y Contacto debajo
- fix(home): corrige anchors anidados en la tarjeta de PVenta (botones de tienda) que causaban error de hidratación

## [1.6.1] - 2026-06-18
- fix(ofertas): el formulario de leads registra el canal real (`utm_source`: pventa_login, instagram, facebook…) en vez de un valor fijo, para medir de dónde viene cada lead

## [1.6.0] - 2026-06-18
- feat(ofertas): mobile landing at /ofertas (products, offers, contact CTA) reachable from the QR on the PVenta login, with a lead-capture form that returns a unique discount code via the PVenta leads API

## [1.5.0] - 2026-04-25
- feat(home): add country flags and e-invoicing badge to hero

## [1.4.0] - 2026-04-25
- feat(privacy): add site-wide privacy banner and redesign policy page hero with multi-jurisdiction legal framework

## [1.3.0] - 2026-04-25
- feat(legal): add Política de Protección de Datos page and footer link

## [1.2.5] - 2026-03-07
- fix(chat): clarify both numbers available on WhatsApp

## [1.2.4] - 2026-03-07
- fix(chat): improve bot contact info with clickable links and correct WhatsApp label

## [1.2.3] - 2026-03-07
- fix(contact): label USA number as WhatsApp-only and simplify portal URL in chat prompt

## [1.2.2] - 2026-03-07
- fix(contact): update USA phone number to +1 (913) 413-6583

## [1.2.1] - 2026-03-07
- fix(auth): improve login page mobile layout and compact promo carousel

## [1.2.0] - 2026-03-07
- feat(promos): add promos API, data and carousel component
- feat(auth): add SSO login page with app-themed branding
- feat(chat): add CORS headers to chat API
- chore(deps): pin lucide-react and typescript versions

## [1.1.4] - 2026-03-02
- fix(contact): add missing eLoan and eClinic Dental to product dropdown

## [1.1.3] - 2026-03-02
- fix(footer): add missing eLoan and eClinic Dental products

## [1.1.2] - 2026-03-02
- fix(i18n): correct typo "Anos" → "Años" in homepage

## [1.1.1] - 2026-03-01
- ci: remove old Remix README causing Vercel framework misdetection

## [1.1.0] - 2026-03-01
- feat(seo): add Open Graph metadata, favicon, and title template

## [1.0.0] - 2026-03-01
- feat: migrate website from TanStack Start to Next.js 16
- Dynamic product routing with [slug] pattern (9 products)
- API route for AI chat (Groq)
- Bilingual (ES/EN) with custom i18n context
- Tailwind CSS v4
- Conventional commits and changelog workflow
- chore: remove legacy Remix files from remote history
- Vercel deployment ready
