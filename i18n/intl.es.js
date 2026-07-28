// Internacional, integraciones y administración (51–60) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.intl = {
    shell: { portal:'Internacional y administración', account:'TR3SLOG · Administración', signout:'Cerrar sesión', searchPh:'Buscar envío, país o integración',
      section:{intl:'Logística internacional',integ:'Integraciones',admin:'Administración'} },
    nav: { req:'Solicitud internacional', customs:'Documentación aduanal', cons:'Consolidación', track:'Rastreo internacional', rates:'Tarifas y restricciones', integ:'Centro de integraciones', api:'Credenciales API', hooks:'Webhooks y eventos', pricing:'Tarifas y precios', analytics:'Reportes y analítica' },
    common: { save:'Guardar', cancel:'Cancelar', submit:'Enviar', back:'Atrás', next:'Continuar', view:'Ver', download:'Descargar', add:'Agregar', edit:'Editar', remove:'Quitar', active:'Activo', inactive:'Inactivo', pending:'Pendiente', approved:'Aprobado', rejected:'Rechazado', review:'En revisión', empty:'Sin datos para mostrar.', required:'Complete los campos requeridos.', audit:'Registro de auditoría', version:'Versión', effective:'Vigencia', export:'Exportar', restricted:'Acceso limitado a administradores autorizados.', future:'Expansión futura', test:'Probar', connect:'Conectar', disconnect:'Desconectar', lastSync:'Última sincronización', status:'Estado', revoke:'Revocar', copy:'Copiar', created:'Creada', expires:'Vence', lastUsed:'Último uso', notImplemented:'No implementada' },
    req: {
      title:'Solicitud de envío internacional', sub:'Mercados activos: Estados Unidos, Puerto Rico y República Dominicana.',
      originT:'País de origen', destT:'País de destino',
      countries:[{n:'Estados Unidos',future:false},{n:'Puerto Rico',future:false},{n:'República Dominicana',future:false},{n:'Venezuela',future:true}],
      f:{sender:'Remitente',senderPh:'Nombre y dirección completa',recipient:'Destinatario',recipientPh:'Nombre y dirección completa',cargo:'Detalle de paquete o carga',cargoPh:'Piezas, peso, dimensiones',value:'Valor declarado',valuePh:'$0.00',purpose:'Propósito del envío',service:'Tipo de servicio',mode:'Preferencia de transporte'},
      purposes:['Venta comercial','Muestra','Uso personal','Devolución'],
      services:['Consolidado','Carga completa','Paquete individual'],
      modes:['Marítimo','Aéreo'],
      docsT:'Documentos requeridos', docs:['Factura comercial','Lista de empaque','Identificación del remitente','Autorización del destinatario'],
      quote:'Solicitar cotización', quoted:'Solicitud recibida. Un coordinador enviará la cotización internacional.',
      futureNote:'Venezuela figura como expansión futura y no acepta solicitudes por el momento.'
    },
    customs: {
      title:'Documentación aduanal', sub:'La clasificación final se confirma con revisión humana; el sistema no la determina automáticamente.',
      docsT:'Documentos del expediente', docs:[{n:'Factura comercial',st:'approved'},{n:'Lista de empaque',st:'review'},{n:'Identificación del remitente',st:'pending'}],
      lineT:'Descripción de la mercancía',
      f:{desc:'Descripción del producto',descPh:'Ej. piezas de repuesto de aluminio',qty:'Cantidad',qtyPh:'120',value:'Valor',valuePh:'$4,800.00',origin:'País de origen',originPh:'Estados Unidos',hs:'Código armonizado',hsPh:'7616.99'},
      attachT:'Documentos adjuntos', attach:['factura-comercial.pdf','lista-empaque.pdf'],
      reviewT:'Estado de revisión', reviewNote:'Un revisor de cumplimiento valida cada expediente antes del despacho.',
      submit:'Enviar a revisión', submitted:'Expediente enviado a revisión de cumplimiento.'
    },
    cons: {
      title:'Solicitudes de consolidación', incomingT:'Paquetes recibidos en almacén',
      incoming:[
        {id:'PKG-88412',desc:'Caja · electrónicos',w:'12 lbs',st:'Recibido'},
        {id:'PKG-88407',desc:'Sobre · documentos',w:'1 lb',st:'Recibido'},
        {id:'PKG-88395',desc:'Caja · repuestos',w:'34 lbs',st:'Recibido'},
        {id:'PKG-88377',desc:'Paleta parcial · textiles',w:'96 lbs',st:'En verificación'}
      ],
      selectNote:'Seleccione los paquetes que se consolidarán en un solo envío.', selected:'seleccionados',
      prefsT:'Preferencias de consolidación', prefs:['Consolidar al completar 4 paquetes','Consolidar por fecha límite','Consolidar de inmediato'],
      repackT:'Reempaque', repack:['Mantener empaque original','Reempacar y reducir volumen'],
      measuresT:'Peso y dimensiones', weight:'Peso total estimado', weightVal:'47 lbs', dims:'Dimensiones estimadas', dimsVal:'24 x 20 x 18 in',
      chargesT:'Cargos estimados', charges:[{l:'Consolidación',v:'$45.00'},{l:'Reempaque',v:'$18.00'},{l:'Flete marítimo',v:'$196.00'}], total:'Total estimado', totalVal:'$259.00',
      approve:'Aprobar consolidación', approved:'Consolidación aprobada. Envío CN-0421 creado.', createShipment:'Crear envío final'
    },
    track: {
      title:'Rastreo internacional', guide:'CN-0421 · TR3S-4587-8821',
      stagesT:'Etapas del envío',
      stages:['Recibido en origen','Procesamiento en almacén','Consolidado','Documentación de exportación','Salida de origen','En tránsito','Llegada a destino','Revisión aduanal','Liberado','Entrega local','Entregado'],
      currentT:'Etapa actual', locationT:'Ubicación actual', location:'Puerto de San Juan, PR', etaT:'Fecha estimada', eta:'02 ago, 2026',
      docsT:'Documentos', docs:['Factura comercial','Lista de empaque','Declaración de exportación'],
      chargesT:'Cargos', charges:[{l:'Flete internacional',v:'$196.00'},{l:'Manejo en destino',v:'$62.00'},{l:'Documentación',v:'$45.00'}],
      excT:'Excepciones', exc:[{t:'Revisión aduanal extendida',d:'Documento de valor solicitado por la autoridad · 27 jul'}]
    },
    rates: {
      title:'Tarifas y restricciones internacionales', sub:'Disponibilidad por mercado, límites de servicio y artículos restringidos.',
      cols:['País','Servicios','Tránsito estimado','Disponibilidad'],
      rows:[
        {n:'Estados Unidos',svc:'Marítimo · Aéreo · Terrestre',transit:'2 – 5 días',av:'active'},
        {n:'Puerto Rico',svc:'Marítimo · Aéreo · Última milla',transit:'3 – 6 días',av:'active'},
        {n:'República Dominicana',svc:'Marítimo · Aéreo',transit:'5 – 9 días',av:'active'},
        {n:'Venezuela',svc:'—',transit:'—',av:'future'}
      ],
      limitsT:'Límites de servicio', limits:[{l:'Peso máximo por pieza',v:'150 lbs'},{l:'Dimensión máxima',v:'48 x 40 x 60 in'},{l:'Valor declarado sin revisión',v:'$5,000.00'}],
      restrictedT:'Artículos restringidos', restricted:['Baterías de litio','Productos perecederos','Medicamentos con receta','Equipos electrónicos usados'],
      prohibitedT:'Artículos prohibidos', prohibited:['Materiales peligrosos','Sustancias ilegales','Dinero en efectivo','Armas y municiones'],
      docsT:'Documentación requerida', docsList:['Factura comercial','Lista de empaque','Identificación válida'],
      disclaimer:'Los tiempos y cargos son estimados. La autoridad aduanal de cada mercado puede requerir revisión adicional.'
    },
    integ: {
      title:'Centro de integraciones', note:'Solo se muestran integraciones implementadas. Las demás aparecen como no implementadas y no pueden conectarse.',
      cols:['Integración','Categoría','Estado','Última sincronización',''],
      items:[
        {n:'Exportación CSV / Excel',cat:'Datos',st:'connected',sync:'Hoy · 09:12'},
        {n:'Webhooks TR3SLOG',cat:'Eventos',st:'connected',sync:'Hoy · 08:47'},
        {n:'API TR3SLOG',cat:'Plataforma',st:'connected',sync:'Hoy · 09:20'},
        {n:'Plataformas de comercio electrónico',cat:'Ventas',st:'notImplemented',sync:'—'},
        {n:'Sistemas de contabilidad',cat:'Finanzas',st:'notImplemented',sync:'—'}
      ],
      statuses:{connected:'Conectada',error:'Con error',notImplemented:'No implementada'},
      setup:'Instrucciones de configuración'
    },
    api: {
      title:'Credenciales API', note:'Página limitada a administradores autorizados de la cuenta empresarial.',
      create:'Crear clave', envT:'Ambiente', envs:['Pruebas','Producción'],
      scopesT:'Permisos de la clave', scopes:['Leer envíos','Crear envíos','Leer facturas','Leer rastreo','Administrar webhooks'],
      cols:['Clave','Ambiente','Permisos','Creada','Último uso',''],
      keys:[
        {id:'tr3s_live_••••4f8a',env:'Producción',scopes:'3 permisos',created:'12 jun, 2026',used:'Hoy · 09:20'},
        {id:'tr3s_test_••••91c2',env:'Pruebas',scopes:'5 permisos',created:'02 may, 2026',used:'24 jul · 16:02'}
      ],
      secretOnce:'El secreto se muestra una sola vez al crear la clave. Guárdelo en un lugar seguro.',
      created:'Clave creada. Copie el secreto ahora; no volverá a mostrarse.',
      warning:'No comparta credenciales por correo ni mensajería. Revoque cualquier clave comprometida.',
      revoked:'Clave revocada.', auditT:'Historial de auditoría',
      audit:[{t:'Clave creada · tr3s_live',m:'L. Ortiz · 12 jun, 2026 · 10:04'},{t:'Permisos actualizados · tr3s_test',m:'L. Ortiz · 18 jun, 2026 · 14:22'}]
    },
    hooks: {
      title:'Webhooks y notificaciones de eventos',
      urlT:'URL del webhook', urlPh:'https://api.suempresa.com/tr3slog', urlErr:'Ingrese una URL válida que comience con https://',
      eventsT:'Eventos', events:['Envío creado','Recogido completado','Envío en tránsito','Envío entregado','Entrega fallida','Pago completado','Reclamación actualizada'],
      secretT:'Secreto de firma', secret:'whsec_••••7d31', activeT:'Estado del endpoint',
      test:'Enviar prueba', tested:'Evento de prueba enviado al endpoint.', saved:'Configuración de webhook guardada.',
      attemptsT:'Intentos de entrega', cols:['Evento','Fecha','Código','Estado'],
      attempts:[
        {e:'Envío entregado',d:'27 jul · 09:14',code:'200',st:'ok'},
        {e:'Pago completado',d:'26 jul · 18:02',code:'500',st:'fail'},
        {e:'Envío en tránsito',d:'26 jul · 17:41',code:'200',st:'ok'}
      ],
      states:{ok:'Entregado',fail:'Fallido',retry:'Reintentando'},
      retryNote:'Los eventos fallidos se reintentan 5 veces con espera creciente.'
    },
    pricing: {
      title:'Gestión de tarifas y precios', sub:'Todo cambio de tarifa requiere aprobación y queda auditado.',
      cols:['Servicio','Base','Por milla','Por libra','Zona','Recargos','Vigencia','Estado'],
      rows:[
        {svc:'Entrega local',base:'$12.00',dist:'$0.85',weight:'$0.34',zone:'PR-Metro',sur:'Combustible 6%',eff:'01 jul, 2026',st:'approved'},
        {svc:'Última milla',base:'$9.50',dist:'$0.72',weight:'$0.28',zone:'PR-Isla',sur:'Combustible 6%',eff:'01 jul, 2026',st:'approved'},
        {svc:'Carga terrestre',base:'$140.00',dist:'$1.90',weight:'$0.22',zone:'US-Sureste',sur:'Combustible 8%',eff:'01 jul, 2026',st:'approved'},
        {svc:'Consolidación',base:'$45.00',dist:'—',weight:'$0.40',zone:'US → PR',sur:'Internacional 4%',eff:'01 ago, 2026',st:'pending'},
        {svc:'Marítimo internacional',base:'$196.00',dist:'—',weight:'$0.51',zone:'US → RD',sur:'Internacional 6%',eff:'01 ago, 2026',st:'pending'}
      ],
      contractT:'Tarifas por contrato', contracts:[{n:'Comercial Bayamón LLC',d:'Descuento 12% · rutas recurrentes',eff:'01 jun, 2026 – 31 may, 2027'}],
      approvalT:'Flujo de aprobación', approvalSteps:['Creada por operaciones','Revisión de finanzas','Aprobación de dirección'],
      submitApproval:'Enviar a aprobación', submitted:'Cambio enviado a aprobación de finanzas.',
      versionsT:'Historial de versiones',
      versions:[{v:'v12',d:'01 jul, 2026',who:'Finanzas · aprobada'},{v:'v11',d:'01 abr, 2026',who:'Finanzas · aprobada'},{v:'v10',d:'01 ene, 2026',who:'Finanzas · aprobada'}]
    },
    analytics: {
      title:'Centro de reportes y analítica', sub:'La disponibilidad de cada reporte depende de los permisos de exportación del rol.',
      groups:[
        {t:'Operaciones',items:['Entregas por periodo','Cumplimiento de rutas','Excepciones por causa']},
        {t:'Finanzas',items:['Ingresos por servicio','Cuentas por cobrar','Reembolsos y ajustes']},
        {t:'Clientes y cuentas',items:['Volumen por cuenta','Desempeño por cliente','Reclamaciones abiertas']},
        {t:'Internacional',items:['Actividad por mercado','Tiempos de aduana','Consolidaciones por mes']}
      ],
      scheduledT:'Reportes programados',
      scheduled:[{n:'Ingresos por servicio',f:'Mensual · día 1',who:'Finanzas'},{n:'Excepciones por causa',f:'Semanal · lunes',who:'Operaciones'}],
      permsT:'Permisos de exportación', perms:[{r:'Finanzas',v:'PDF · Excel'},{r:'Operaciones',v:'PDF'},{r:'Consulta',v:'Sin exportación'}],
      exported:'Reporte generado según sus permisos.'
    }
  };
})();
