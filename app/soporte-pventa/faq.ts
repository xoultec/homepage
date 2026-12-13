// Preguntas frecuentes de /soporte-pventa. Una sola lista para la página y para su FAQPage en
// JSON-LD (app/soporte-pventa/layout.tsx): Google exige que el marcado diga exactamente lo que
// se ve, y con dos copias tarde o temprano se separan.
type Txt = { es: string; en: string }
const t = (es: string, en: string): Txt => ({ es, en })

export const SOPORTE_FAQ: [Txt, Txt][] = [
  [
    t('¿Me cobran por reportar un error del sistema?', 'Do you charge me for reporting a system error?'),
    t('No. Las fallas de PVenta se atienden siempre, sin costo y sin límite.', 'No. PVenta failures are always handled, at no cost and without limit.'),
  ],
  [
    t('¿Qué hago si no sé dónde se hace algo en PVenta?', "What do I do if I don't know where to do something in PVenta?"),
    t(
      'Escríbanos. Las preguntas cortas no tienen límite en ningún plan; si necesita una sesión guiada, usa las horas de acompañamiento de su plan. También puede consultar los manuales en la opción Ayuda, dentro de PVenta.',
      "Write to us. Short questions are unlimited on every plan; if you need a guided session, it uses your plan's guided support hours. You can also check the manuals under the Help option, inside PVenta.",
    ),
  ],
  [
    t('¿Pueden ayudarme con un asiento contable?', 'Can you help me with a journal entry?'),
    t(
      'Le mostramos dónde se registra en PVenta. Decidir cómo se contabiliza lo hace su contador, o nuestro servicio de Asesoría Financiera si lo contrata.',
      'We show you where it is recorded in PVenta. Deciding how it is accounted for is done by your accountant, or by our Financial Advisory service if you hire it.',
    ),
  ],
  [
    t('¿La contabilidad automática sustituye a mi contador?', 'Does automatic accounting replace my accountant?'),
    t(
      'No. La contabilidad automática registra los asientos por usted, pero su contador sigue siendo el responsable: audita, revisa, decide los criterios contables y presenta sus declaraciones. Lo que se elimina es la digitación, no el contador.',
      'No. Automatic accounting records the entries for you, but your accountant remains responsible: they audit, review, decide the accounting criteria and file your returns. What goes away is the data entry, not the accountant.',
    ),
  ],
  [
    t('No tengo contador. ¿Qué hago?', "I don't have an accountant. What should I do?"),
    t(
      'Puede contratar nuestra Asesoría Financiera y Contable como servicio aparte. Se la cotizamos.',
      'You can hire our Financial and Accounting Advisory as a separate service. We will send you a quote.',
    ),
  ],
  [
    t('Contraté a una persona nueva. ¿La capacitan?', 'I hired a new person. Will you train them?'),
    t(
      'La entrena su persona de contacto. Si prefiere que lo hagamos nosotros, es una sesión con costo.',
      'Your contact person trains them. If you would rather we do it, it is a paid session.',
    ),
  ],
  [
    t('¿Las horas que no uso pasan al mes siguiente?', 'Do the hours I do not use carry over to the next month?'),
    t(
      'No. Las horas de acompañamiento de cada mes no se acumulan; si necesita más, un paquete prepagado le dura 12 meses.',
      "No. Each month's guided support hours do not accumulate; if you need more, a prepaid package lasts you 12 months.",
    ),
  ],
  [
    t('¿Por qué tienen estas reglas?', 'Why do you have these rules?'),
    t(
      'Para que el soporte llegue a tiempo a todos nuestros clientes y la mensualidad se mantenga accesible. El trabajo extra que algunas empresas necesitan se cobra aparte, y así no sube el precio para todos.',
      'So that support reaches all our customers on time and the monthly fee stays affordable. The extra work some companies need is charged separately, so the price does not go up for everyone.',
    ),
  ],
]
