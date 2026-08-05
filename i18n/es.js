(function(){ var root = window.TR3S_I18N = window.TR3S_I18N || {}; root.es = Object.assign(root.es || {}, {
  code:'es', label:'ES', name:'Español',
  common:{ close:'Cerrar', required:'Complete los campos requeridos.', invalidEmail:'Ingrese un correo electrónico válido.', loading:'Consultando…', success:'Solicitud recibida', submit:'Enviar', explore:'Ver servicio', viewAll:'Ver todo', placeholderNote:'Cifras de referencia — pendientes de confirmación operacional.', signin:'Iniciar sesión', quote:'Solicitar cotización', track:'Rastrear envío', lang:'Idioma' },
  nav:{ home:'Inicio', services:'Servicios', track:'Rastreo', quote:'Cotización', pickup:'Recogido', coverage:'Cobertura', how:'Cómo funciona', about:'Nosotros', contact:'Contacto', faq:'Preguntas', login:'Iniciar sesión' },
  home:{
    eyebrow:'Logistics Solutions · EE. UU. · Puerto Rico · República Dominicana',
    title:'Cada ruta bajo control', sub:'Coordinamos, transportamos y confirmamos sus envíos con visibilidad completa en cada etapa.',
    trackTitle:'Rastree su envío', trackPh:'TR3S-0000-0000', trackBtn:'Rastrear envío', quoteBtn:'Solicitar cotización',
    heroSlot:'Operación logística — carga, rutas o distribución',
    trust:['Envíos gestionados','Entregas puntuales','Rutas activas','Mercados atendidos'],
    svcEyebrow:'Servicios', svcTitle:'Una operación completa, no solo entregas', svcSub:'Del recogido a la confirmación final, con un coordinador asignado a su cuenta.',
    howEyebrow:'Cómo funciona', howTitle:'Cuatro etapas, una sola trayectoria',
    covEyebrow:'Cobertura', covTitle:'Corredores activos y expansión planificada',
    segEyebrow:'Soluciones', segTitle:'Diseñadas según su operación',
    seg:[
      {t:'Personas',d:'Reciba, envíe y coordine paquetes con seguimiento y confirmación de entrega.'},
      {t:'Pequeños negocios',d:'Rutas recurrentes, entregas programadas y apoyo logístico continuo.'},
      {t:'Comercio electrónico',d:'Integración de órdenes, última milla y evidencia de entrega automática.'},
      {t:'Clientes corporativos',d:'Transporte de carga, transferencias entre almacenes y distribución regional.'}
    ],
    techEyebrow:'Tecnología', techTitle:'Visibilidad en cada movimiento',
    tech:['Seguimiento en tiempo real','Optimización de rutas','Confirmación de entrega','Prueba con foto y firma','Notificaciones automáticas','Panel del cliente'],
    ctaTitle:'Mueva sus envíos con mayor visibilidad y control.', ctaSub:'Un coordinador responde en 24 horas hábiles con rutas y tiempos reales.',
    ctaBtn1:'Solicitar cotización', ctaBtn2:'Contactar a TR3SLOG'
  },
  svc:{
    title:'Servicios logísticos', sub:'Seis líneas operativas que funcionan de forma independiente o integrada.',
    items:[
      {t:'Entregas locales',d:'Entregas el mismo día y programadas, con recogido, verificación y confirmación documentada.',b:['Mismo día y programadas','Recogido y entrega','Confirmación con evidencia']},
      {t:'Última milla',d:'Rutas optimizadas y notificaciones automáticas hasta la puerta del destinatario.',b:['Ventanas de entrega','Notificación al receptor','Foto y firma']},
      {t:'Logística comercial',d:'Distribución para comercios con rutas recurrentes y gestión de órdenes.',b:['Rutas recurrentes','Gestión de órdenes','Reposición de inventario']},
      {t:'Transporte de carga',d:'Transporte terrestre, transferencias entre almacenes y distribución regional.',b:['Carga completa y parcial','Transferencias entre almacenes','Distribución regional']},
      {t:'Consolidación de paquetes',d:'Recepción de compras en Estados Unidos, consolidación y despacho hacia el Caribe.',b:['Dirección en EE. UU.','Consolidación de paquetes','Despacho programado']},
      {t:'Logística internacional',d:'Coordinación marítima y aérea con gestión documental entre mercados.',b:['Marítimo y aéreo','Gestión documental','Coordinación aduanal']}
    ]
  },
  trk:{
    title:'Rastrear envío', sub:'Ingrese su número de guía para ver el estado, la ubicación y la evidencia de entrega.',
    ph:'TR3S-0000-0000', btn:'Consultar', errEmpty:'Ingrese un número de guía para continuar.', errFormat:'Formato inválido. Use TR3S-0000-0000.',
    empty:'Aún no hay consulta activa. Ingrese un número de guía para ver el detalle del envío.',
    notFound:'No encontramos ese número de guía. Verifique el dato o contacte a soporte.',
    guide:'Número de guía', status:'Estado actual', statusVal:'En tránsito',
    location:'Última ubicación', locationVal:'Centro de consolidación, Miami, FL',
    eta:'Entrega estimada', etaVal:'31 jul, 2026', service:'Servicio', serviceVal:'Carga consolidada · Marítimo',
    timelineTitle:'Línea de tiempo',
    timeline:[
      {label:'Solicitud recibida',time:'23 jul · 08:20',place:'Portal del cliente'},
      {label:'Mercancía recibida',time:'24 jul · 09:14',place:'Miami, FL'},
      {label:'En procesamiento',time:'25 jul · 11:02',place:'Centro de consolidación'},
      {label:'En tránsito',time:'26 jul · 18:40',place:'En ruta a San Juan, PR'},
      {label:'En ruta de entrega',time:'Pendiente',place:'San Juan, PR'},
      {label:'Entregada',time:'Pendiente',place:'—'}
    ],
    proofTitle:'Evidencia de entrega', proofPhoto:'Fotografía de entrega', proofSign:'Firma del receptor', proofDoc:'Documento de entrega',
    proofPending:'Disponible al completarse la entrega.'
  },
  quo:{
    title:'Solicitar cotización', sub:'Comparta el detalle de su operación y recibirá rutas disponibles, tiempos y costo estimado.',
    f:{origin:'Origen',originPh:'Miami, FL',dest:'Destino',destPh:'San Juan, PR',type:'Tipo de servicio',weight:'Peso estimado',weightPh:'450 lbs',dims:'Dimensiones',dimsPh:'48 x 40 x 60 in',pieces:'Piezas',piecesPh:'12',name:'Nombre / Empresa',namePh:'Comercial Bayamón LLC',email:'Correo electrónico',emailPh:'operaciones@empresa.com',phone:'Teléfono',phonePh:'+1 787 000 0000',details:'Detalles de la operación',detailsPh:'Frecuencia, requisitos especiales, fechas…'},
    types:['Entrega local','Última milla','Carga terrestre','Consolidación','Internacional'],
    btn:'Enviar solicitud', sent:'Solicitud enviada',
    toast:'Solicitud recibida. Un coordinador le contactará en 24 horas hábiles.'
  },
  pick:{
    title:'Programar recogido', sub:'Indique dónde recogemos, dónde entregamos y cuándo debe ocurrir.',
    f:{from:'Dirección de recogido',fromPh:'1234 Logistics Way, Miami, FL',to:'Dirección de entrega',toPh:'Ave. Roosevelt 1204, San Juan, PR',date:'Fecha',time:'Ventana de horario',pkg:'Información del paquete',pkgPh:'Cantidad, peso y contenido general',contact:'Contacto en sitio',contactPh:'Nombre y teléfono'},
    windows:['08:00 – 11:00','11:00 – 14:00','14:00 – 17:00'],
    btn:'Programar recogido', sent:'Recogido programado',
    toast:'Recogido programado. Recibirá la confirmación con el número de guía asignado.'
  },
  cov:{
    title:'Cobertura', sub:'Operación activa en tres mercados y expansión planificada hacia Venezuela.',
    active:'Activo', future:'Expansión futura', legend:'Corredores', mapAlt:'Mapa de corredores TR3SLOG: Estados Unidos, Puerto Rico, República Dominicana y expansión futura a Venezuela.',
    ctaT:'Conectamos mercados. Acercamos oportunidades.', ctaSub:'Soluciones logísticas confiables, con visibilidad y control en cada etapa.',
    rows:[
      {n:'Estados Unidos',d:'Recepción de compras, consolidación y transporte terrestre.',c:'Miami · Orlando · Nueva York'},
      {n:'Puerto Rico',d:'Última milla, distribución comercial y entregas programadas.',c:'San Juan · Bayamón · Ponce · Caguas'},
      {n:'República Dominicana',d:'Coordinación marítima y aérea con gestión documental.',c:'Santo Domingo · Santiago · La Romana'},
      {n:'Venezuela',d:'Mercado en evaluación. Sin operación activa por el momento.',c:'Caracas · Valencia'}
    ],
    stats:[{v:'3',l:'Mercados activos'},{v:'2',l:'Hubs de consolidación'},{v:'48h',l:'Tránsito promedio'}]
  },
  how:{
    title:'Cómo funciona', sub:'Un proceso documentado de principio a fin.',
    steps:[
      {t:'Solicitud',d:'Envía los detalles de su carga y recibe una cotización con tiempos reales.'},
      {t:'Recogido',d:'Coordinamos el recogido, verificamos la mercancía y registramos cada pieza.'},
      {t:'Transporte',d:'El envío avanza por la ruta asignada con seguimiento y actualizaciones.'},
      {t:'Confirmación de entrega',d:'Cierre con foto, firma y documento disponible en su portal.'}
    ]
  },
  about:{
    title:'Sobre TR3SLOG', sub:'Una empresa de soluciones logísticas orientada al transporte, la coordinación de entregas y la distribución entre mercados.',
    missionT:'Misión', missionB:'Simplificar el movimiento de productos y mercancías mediante soluciones logísticas organizadas, seguras y adaptadas a las necesidades de cada cliente.',
    promiseT:'Promesa', promiseB:'Coordinar cada movimiento con precisión, visibilidad y responsabilidad.',
    valuesT:'Valores',
    values:[
      {t:'Confiable',d:'Cumplimos compromisos y mantenemos informado al cliente.'},
      {t:'Estratégica',d:'Planificamos rutas, tiempos y recursos.'},
      {t:'Segura',d:'Protegemos la mercancía y documentamos cada operación.'},
      {t:'Tecnológica',d:'Seguimiento, datos y automatización aplicados a la logística.'}
    ],
    teamT:'Liderazgo',
    team:[{n:'Edwin Pérez-Montalvo',r:'CEO / Founder'},{n:'Dirección de Operaciones',r:'Rutas y despacho'},{n:'Dirección Comercial',r:'Clientes y cuentas'}]
  },
  cont:{
    title:'Contacto', sub:'Escríbanos y un coordinador dará seguimiento a su solicitud.',
    phoneT:'Teléfono', emailT:'Correo', waT:'WhatsApp Business', hoursT:'Horario',
    hours:'Lun – Vie · 8:00 a.m. – 6:00 p.m. (AST)\nSáb · 9:00 a.m. – 1:00 p.m.',
    addressT:'Oficina', address:'1234 Logistics Way\nMiami, FL 33101, USA',
    f:{name:'Nombre',namePh:'Su nombre',email:'Correo electrónico',emailPh:'nombre@empresa.com',subject:'Asunto',subjectPh:'Cotización, reclamación, seguimiento…',msg:'Mensaje',msgPh:'Describa su solicitud'},
    btn:'Enviar mensaje', sent:'Mensaje enviado', toast:'Mensaje recibido. Le responderemos dentro del próximo día hábil.'
  },
  faq:{
    title:'Preguntas frecuentes', sub:'Entregas, rastreo, tarifas, reclamaciones y artículos restringidos.',
    groups:[
      {t:'Entregas',items:[
        {q:'¿Cuánto tarda una entrega local?',a:'Las entregas locales se completan el mismo día o en la ventana programada que se confirma al asignar la ruta.'},
        {q:'¿Puedo cambiar la dirección de entrega?',a:'Sí, mientras el envío no esté en ruta de entrega. Solicite el cambio desde el portal o con su coordinador.'}
      ]},
      {t:'Rastreo',items:[
        {q:'¿Cómo obtengo mi número de guía?',a:'Se asigna al confirmar el recogido y se envía por correo, además de aparecer en su portal.'},
        {q:'¿Por qué mi envío no muestra movimiento?',a:'Entre etapas puede pasar tiempo sin actualizaciones. Si supera 24 horas, contacte a soporte.'}
      ]},
      {t:'Tarifas',items:[
        {q:'¿Cómo se calcula el costo?',a:'Según origen, destino, peso, volumen, tipo de servicio y frecuencia de la operación.'},
        {q:'¿Ofrecen tarifas por volumen?',a:'Sí, para rutas recurrentes y clientes con operación continua.'}
      ]},
      {t:'Reclamaciones',items:[
        {q:'¿Qué hago si mi mercancía llegó con daño?',a:'Reporte la incidencia dentro de 48 horas con fotos y el número de guía; se abre un caso documentado.'},
        {q:'¿Cuánto tarda una reclamación?',a:'El proceso de revisión toma entre 5 y 10 días hábiles según el tipo de incidencia.'}
      ]},
      {t:'Artículos restringidos',items:[
        {q:'¿Qué no puedo enviar?',a:'Materiales peligrosos, sustancias ilegales, dinero en efectivo y artículos prohibidos por la regulación de cada mercado.'},
        {q:'¿Puedo enviar productos perecederos?',a:'Solo en rutas y condiciones aprobadas previamente por el equipo de operaciones.'}
      ]}
    ]
  },
  log:{
    title:'Iniciar sesión', sub:'Acceda a su cuenta para gestionar envíos, rutas y documentos.',
    email:'Correo electrónico', emailPh:'nombre@empresa.com',
    password:'Contraseña', passwordPh:'••••••••',
    remember:'Recordarme', forgot:'¿Olvidó su contraseña?',
    signinBtn:'Iniciar sesión', noAccount:'¿No tiene cuenta?', createLink:'Crear cuenta',
    errEmail:'Ingrese un correo electrónico válido.', errPass:'La contraseña debe tener al menos 8 caracteres.',
    success:'Sesión iniciada. Bienvenido a TR3SLOG.'
  },
  foot:{
    tagline:'TR3SLOG conecta rutas, mercancías y destinos mediante soluciones logísticas seguras, visibles y eficientes.',
    colNav:'Website', colServices:'Servicios', colContact:'Contacto',
    privacy:'Política de privacidad', terms:'Términos de servicio',
    rights:'© 2026 TR3SLOG Logistics Solutions. Todos los derechos reservados.'
  },
  legal:{
    terms:{t:'Términos de servicio',b:'El uso de los servicios de TR3SLOG está sujeto a la confirmación de cada operación, la exactitud de la información suministrada por el cliente y las condiciones de transporte aplicables en cada mercado. Los tiempos de tránsito son estimados y se confirman al asignar la ruta.'},
    privacy:{t:'Política de privacidad',b:'Recopilamos únicamente la información necesaria para coordinar, transportar y confirmar sus envíos: datos de contacto, direcciones, documentos de carga y evidencia de entrega. La información no se comparte con terceros ajenos a la operación logística.'}
  }
});
})();
