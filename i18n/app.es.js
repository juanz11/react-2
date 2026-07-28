// App (auth · portal del cliente · administración) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.app = {
    auth: {
      signinT:'Inicie sesión en TR3SLOG', signinSub:'Acceda a sus envíos, cotizaciones y documentos.',
      email:'Correo electrónico', emailPh:'nombre@empresa.com', password:'Contraseña', passwordPh:'••••••••',
      remember:'Mantener sesión abierta', forgot:'¿Olvidó su contraseña?', signinBtn:'Iniciar sesión',
      noAccount:'¿Nuevo en TR3SLOG?', createLink:'Crear una cuenta',
      signupT:'Cree su cuenta', signupSub:'Configure su cuenta para solicitar envíos y seguir cada operación.',
      name:'Nombre completo', namePh:'Su nombre', company:'Empresa (opcional)', companyPh:'Comercial Bayamón LLC',
      phone:'Teléfono', phonePh:'+1 787 000 0000', confirm:'Confirmar contraseña',
      terms:'Acepto los Términos de servicio y la Política de privacidad', signupBtn:'Crear cuenta',
      haveAccount:'¿Ya tiene una cuenta?', signinLink:'Iniciar sesión',
      resetT:'Restablecer contraseña', resetSub:'Ingrese su correo y le enviaremos un enlace de restablecimiento.',
      resetBtn:'Enviar enlace', resetSent:'Enlace enviado. Revise su bandeja de entrada para continuar.',
      newPass:'Nueva contraseña', savePass:'Guardar nueva contraseña', back:'Volver a iniciar sesión',
      errEmail:'Ingrese un correo electrónico válido.', errPass:'La contraseña debe tener al menos 8 caracteres.',
      errMatch:'Las contraseñas no coinciden.', errTerms:'Debe aceptar los términos para continuar.',
      errCreds:'El correo o la contraseña son incorrectos.'
    },
    shell: { portal:'Portal del cliente', admin:'Operaciones', signout:'Cerrar sesión', viewSite:'Ver website', account:'Cuenta', role:'Corporativo · BIZ-0241', client:'Comercial Bayamón LLC', operator:'Operaciones · Hub San Juan', searchPh:'Buscar número de guía, cliente o ruta' },
    navC: { dashboard:'Panel', shipments:'Mis envíos', create:'Crear envío', payments:'Pagos y facturas', addresses:'Direcciones', support:'Soporte' },
    navA: { ops:'Panel de operaciones', dispatch:'Envíos y despacho', drivers:'Conductores', incidents:'Incidencias' },
    dash: {
      greeting:'Buenas tardes', title:'Su operación de un vistazo', newShipment:'Nuevo envío', range:'Últimos 30 días',
      kpis:[{l:'Envíos activos',v:'14',n:'3 en tránsito'},{l:'Entregados este mes',v:'248',n:'vs. mes anterior'},{l:'Puntualidad',v:'97.6%',n:'objetivo SLA 95%'},{l:'Cotizaciones pendientes',v:'3',n:'esperan su aprobación'}],
      activeT:'Envíos activos', seeAll:'Ver todos',
      quickT:'Acciones rápidas', quick:['Nuevo envío','Programar recogido','Rastrear envío','Contactar soporte'],
      activityT:'Actividad reciente',
      activity:[{t:'Entregado a Daniela Cruz',m:'TR3S-4587-8744 · hace 12 min'},{t:'Conductor recogió la carga',m:'TR3S-4587-8790 · hace 38 min'},{t:'Nuevo envío creado',m:'TR3S-4587-8821 · hace 1 h'},{t:'Factura INV-1042 pagada',m:'$1,240.00 · ayer'}],
      alertsT:'Alertas',
      alerts:[{t:'Cotización por aprobar',d:'La cotización QT-0091 vence en 2 días.'},{t:'Dirección por confirmar',d:'Falta el teléfono del receptor en TR3S-4587-8702.'}]
    },
    ship: {
      title:'Mis envíos', searchPh:'Buscar por guía, ciudad o receptor',
      filters:['Todos','En tránsito','En ruta de entrega','Entregados','Pendientes'],
      cols:['Guía','Ruta','Servicio','Estado','Entrega',''],
      empty:'Ningún envío coincide con esta búsqueda. Ajuste los filtros o limpie el campo.',
      view:'Ver', results:'envíos'
    },
    detail: {
      title:'Detalle del envío', back:'Volver a mis envíos',
      addressesT:'Direcciones', from:'Remitente', to:'Destinatario',
      fromVal:'Comercial Bayamón LLC\n1234 Logistics Way, Miami, FL 33101',
      toVal:'Daniela Cruz\nAve. Roosevelt 1204, San Juan, PR 00920',
      chargesT:'Cargos', charges:[{l:'Flete',v:'$860.00'},{l:'Consolidación',v:'$120.00'},{l:'Documentación',v:'$45.00'}],
      total:'Total', totalVal:'$1,025.00',
      docsT:'Documentos', docs:['Conocimiento de embarque','Factura comercial','Lista de empaque'], download:'Descargar',
      evidenceT:'Evidencia de entrega', timelineT:'Línea de tiempo completa'
    },
    create: {
      title:'Crear envío', steps:['Remitente','Destinatario','Paquete','Servicio y recogido','Pago'],
      next:'Continuar', back:'Atrás', submit:'Crear envío', success:'Envío creado. Se asignó la guía TR3S-4587-8830.',
      f:{name:'Nombre',company:'Empresa',address:'Dirección',city:'Ciudad',zip:'Código postal',phone:'Teléfono',email:'Correo',pieces:'Piezas',weight:'Peso',dims:'Dimensiones',contents:'Contenido',declared:'Valor declarado',service:'Servicio',date:'Fecha de recogido',window:'Ventana de horario',notes:'Notas',payment:'Método de pago',card:'Tarjeta terminada en 4242',invoiceMe:'Cargar a la cuenta'},
      review:'Revise antes de crear', summary:'Resumen'
    },
    pay: {
      title:'Pagos y facturas', pendingT:'Pagos pendientes', paidT:'Pagos completados',
      cols:['Factura','Envío','Emitida','Monto','Estado',''],
      payNow:'Pagar', receipt:'Recibo', invoice:'Factura', totalDue:'Total por pagar', paidLabel:'Pagada', pendingLabel:'Pendiente',
      empty:'Aún no hay facturas en esta sección.'
    },
    ops: {
      title:'Panel de operaciones', subtitle:'Vista en vivo de entregas, excepciones y capacidad de conductores.',
      kpis:[{l:'Entregas activas',v:'62',n:'18 en ruta de entrega'},{l:'Envíos retrasados',v:'5',n:'requieren seguimiento'},{l:'Órdenes sin asignar',v:'7',n:'esperan conductor'},{l:'Conductores en ruta',v:'12',n:'de 15 disponibles'}],
      delayedT:'Envíos retrasados', unassignedT:'Órdenes sin asignar', driversT:'Conductores', incidentsT:'Incidencias abiertas',
      driverCols:['Conductor','Vehículo','Paradas','Progreso','Estado'],
      incidentCols:['Caso','Envío','Tipo','Reportado','Estado'],
      assign:'Asignar'
    },
    disp: {
      title:'Envíos y despacho', subtitle:'Cree, edite y despache envíos en todos los corredores.',
      create:'Crear envío', edit:'Editar', assignDriver:'Asignar conductor', changeStatus:'Cambiar estado',
      scheduleRoute:'Programar ruta', reportIncident:'Reportar incidencia',
      cols:['Guía','Cliente','Ruta','Conductor','Estado','Acciones'],
      statuses:['Solicitud recibida','Pendiente de validación','Confirmada','Recogido programado','Mercancía recibida','En procesamiento','En tránsito','En ruta de entrega','Entregada','Incidencia','Cancelada'],
      saved:'Cambios guardados.', assigned:'Conductor asignado.', incidentSaved:'Incidencia reportada y caso abierto.',
      selectDriver:'Seleccione conductor', selectStatus:'Seleccione estado', unassigned:'Sin asignar', apply:'Aplicar', cancel:'Cancelar',
      incidentType:'Tipo de incidencia', incidentTypes:['Mercancía dañada','Intento de entrega fallido','Problema de dirección','Retraso','Pieza faltante'], incidentNotes:'Notas'
    },
    addr: {
      title:'Direcciones', add:'Agregar dirección', edit:'Editar', remove:'Quitar', primary:'Principal', setPrimary:'Marcar como principal',
      types:['Recogido','Entrega','Facturación'], cols:['Nombre','Dirección','Tipo','Contacto',''],
      empty:'Aún no hay direcciones guardadas.', saved:'Dirección guardada.',
      f:{name:'Nombre de la dirección',address:'Dirección',city:'Ciudad',zip:'Código postal',contact:'Contacto',phone:'Teléfono',instructions:'Instrucciones de entrega'},
      rows:[
        {n:'Almacén Bayamón Sur',a:'Carr. 167 Km 4.2, Bayamón, PR 00961',type:0,c:'R. Colón · +1 787 555 0142',primary:true},
        {n:'Tienda Caguas Centro',a:'Calle Betances 88, Caguas, PR 00725',type:1,c:'M. Díaz · +1 787 555 0177',primary:false},
        {n:'Oficina San Juan',a:'Ave. Roosevelt 1204, San Juan, PR 00920',type:1,c:'L. Ortiz · +1 787 555 0118',primary:false},
        {n:'Facturación · Bayamón',a:'Carr. 167 Km 4.2, Bayamón, PR 00961',type:2,c:'facturacion@bayamon.com',primary:false}
      ]
    },
    support: {
      title:'Soporte', sub:'Un coordinador responde dentro del próximo día hábil.',
      channelsT:'Canales de atención', hoursT:'Horario', hours:'Lun – Vie · 8:00 a.m. – 6:00 p.m. (AST)',
      channels:[{l:'WhatsApp Business',v:'+1 786 123 4567'},{l:'Teléfono',v:'+1 786 123 4567'},{l:'Correo',v:'info@tr3slog.com'},{l:'Telegram',v:'@TR3SLOG'},{l:'Discord',v:'discord.gg/tr3slog'}],
      formT:'Abrir un caso', f:{subject:'Asunto',subjectPh:'Reclamación, seguimiento, facturación…',ship:'Envío relacionado',shipPh:'TR3S-0000-0000',msg:'Mensaje',msgPh:'Describa su solicitud'},
      submit:'Enviar caso', sent:'Caso abierto. Recibirá el número de referencia por correo.',
      openT:'Casos abiertos', open:[{id:'CS-0231',t:'Mercancía dañada',st:'En revisión',when:'25 jul'}]
    },
    rows: [
      {id:'TR3S-4587-8821',client:'Comercial Bayamón LLC',route:'Miami → San Juan',svc:'Consolidado',status:6,eta:'31 jul',driver:'E. Rivera'},
      {id:'TR3S-4587-8790',client:'Farmacia Del Valle',route:'San Juan → Ponce',svc:'Última milla',status:7,eta:'27 jul',driver:'J. Mejía'},
      {id:'TR3S-4587-8744',client:'Tienda Caguas Centro',route:'Miami → Santo Domingo',svc:'Marítimo',status:8,eta:'22 jul',driver:'C. Núñez'},
      {id:'TR3S-4587-8702',client:'Almacén Bayamón Sur',route:'Bayamón → Caguas',svc:'Entrega local',status:0,eta:'—',driver:''},
      {id:'TR3S-4587-8698',client:'E-shop Isla Verde',route:'Miami → Orlando',svc:'Carga terrestre',status:9,eta:'26 jul',driver:'P. Rivas'}
    ],
    invoices: [
      {id:'INV-1044',ship:'TR3S-4587-8821',date:'24 jul, 2026',amount:'$1,025.00',paid:false},
      {id:'INV-1043',ship:'TR3S-4587-8790',date:'21 jul, 2026',amount:'$318.00',paid:false},
      {id:'INV-1042',ship:'TR3S-4587-8744',date:'14 jul, 2026',amount:'$1,240.00',paid:true},
      {id:'INV-1041',ship:'TR3S-4587-8698',date:'08 jul, 2026',amount:'$640.00',paid:true}
    ],
    drivers: [
      {n:'E. Rivera',v:'Van 04',s:'18',p:'11 / 18',st:'En ruta'},
      {n:'J. Mejía',v:'Van 07',s:'14',p:'9 / 14',st:'En ruta'},
      {n:'C. Núñez',v:'Camión 02',s:'6',p:'6 / 6',st:'Completado'},
      {n:'P. Rivas',v:'Van 11',s:'0',p:'—',st:'Disponible'}
    ],
    incidents: [
      {id:'CS-0231',ship:'TR3S-4587-8744',type:'Mercancía dañada',when:'25 jul · 10:12',st:'En revisión'},
      {id:'CS-0230',ship:'TR3S-4587-8790',type:'Intento de entrega fallido',when:'24 jul · 16:40',st:'Reprogramado'}
    ]
  };
})();
