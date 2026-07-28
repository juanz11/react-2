// Configuración de plataforma y salud del sistema (85–90) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.cfg = {
    shell: { portal:'Configuración de plataforma', account:'TR3SLOG · Administración del sistema', signout:'Cerrar sesión', searchPh:'Buscar mercado, zona, estado o ajuste',
      demo:'Cifras de referencia', section:{markets:'Mercados y operación',system:'Sistema'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error'},
      roles:{super:'Superadministrador',finance:'Gerente de finanzas',support:'Agente de soporte',compliance:'Revisor de cumplimiento',ops:'Gerente de operaciones'} },
    nav: { markets:'Países y mercados', zones:'Áreas y zonas de servicio', statuses:'Estados operativos', doctpl:'Plantillas de documentos', settings:'Ajustes generales', health:'Integraciones y salud del sistema' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste los filtros para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      deniedT:'No tiene acceso a esta sección', deniedHint:'La configuración del sistema está limitada a administradores técnicos. Solicite acceso a un superadministrador.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial de auditoría', auditNote:'Los registros de auditoría son inmutables y no pueden ser editados por administradores.',
      restricted:'Restringido a roles autorizados' },
    markets: {
      title:'Configuración de países y mercados', sub:'Mercados activos, servicios disponibles y formatos locales. Venezuela permanece como expansión futura.',
      filters:['Todos','Activos','Expansión futura'],
      list:{t:'Mercados',exp:true,cols:['País','Servicios','Moneda','Zona horaria','Formato de dirección','Formato telefónico','Estado de lanzamiento'],rows:[
        {c:['Estados Unidos','Paquetería · Carga completa · Consolidado · Almacenaje','USD','America/New_York','ZIP 5','+1 (###) ###-####'],st:'ok',pill:'Activo'},
        {c:['Puerto Rico','Paquetería · Consolidado · Almacenaje','USD','America/Puerto_Rico','ZIP 5','+1 (###) ###-####'],st:'ok',pill:'Activo'},
        {c:['República Dominicana','Paquetería · Consolidado','USD · DOP','America/Santo_Domingo','Sector + calle','+1 (###) ###-####'],st:'ok',pill:'Activo'},
        {c:['Venezuela','—','—','America/Caracas','—','—'],st:'warn',pill:'Expansión futura'}]},
      toggles:{t:'Servicios por mercado · República Dominicana',items:[
        {k:'Paquetería nacional',on:true},{k:'Internacional consolidado',on:true},{k:'Carga completa',on:false},
        {k:'Almacenaje',on:false},{k:'Pago contra entrega',on:false}]},
      panels:[{t:'Avisos legales',items:[{k:'Estados Unidos',v:'Términos v4 · EN · ES'},{k:'Puerto Rico',v:'Términos v4 · EN · ES'},{k:'República Dominicana',v:'Términos v3 · ES'},{k:'Venezuela',v:'No aplica'}]},
        {t:'Monedas y redondeo',items:[{k:'Moneda predeterminada',v:'USD'},{k:'Moneda secundaria',v:'DOP'},{k:'Redondeo',v:'2 decimales'},{k:'Fuente de tasa',v:'Manual · gestionada por finanzas'}]}],
      note:'Venezuela se muestra como expansión futura en toda la plataforma y no puede activarse desde esta pantalla.'
    },
    zones: {
      title:'Gestión de áreas y zonas de servicio', sub:'Zonas de recolección y entrega por código postal, con horarios y zona tarifaria.',
      stats:[{k:'Zonas activas',v:'——',d:'Referencia'},{k:'Códigos postales cubiertos',v:'——',d:'Referencia'},{k:'Áreas restringidas',v:'——',d:'Referencia'},{k:'Zonas por revisar',v:'——',d:'Referencia'}],
      filters:['Todas','Estados Unidos','Puerto Rico','República Dominicana','Áreas restringidas'],
      list:{t:'Zonas',exp:true,cols:['País','Región','Ciudad','Códigos postales','Zona','Horario de entrega','Zona tarifaria','Vigente desde','Estado'],rows:[
        {c:['Estados Unidos','Florida','Miami','33101 – 33199','MIA-01','Lun–Sáb','Zona A','2026-01-01'],st:'ok',pill:'Activa'},
        {c:['Estados Unidos','Florida','Doral','33122 – 33178','MIA-02','Lun–Vie','Zona A','2026-01-01'],st:'ok',pill:'Activa'},
        {c:['Puerto Rico','San Juan','San Juan','00901 – 00926','SJU-01','Lun–Vie','Zona B','2026-02-01'],st:'ok',pill:'Activa'},
        {c:['Puerto Rico','Bayamón','Bayamón','00956 – 00961','SJU-02','Lun–Vie','Zona B','2026-02-01'],st:'ok',pill:'Activa'},
        {c:['República Dominicana','Distrito Nacional','Santo Domingo','10100 – 10514','SDQ-01','Lun–Vie','Zona C','2026-03-15'],st:'ok',pill:'Activa'},
        {c:['República Dominicana','Santiago','Santiago','51000 – 51080','SDQ-02','Mar · Jue','Zona C','2026-05-01'],st:'warn',pill:'Servicio limitado'}]},
      form:{t:'Nueva zona',fields:[{l:'País',ph:'Estados Unidos, Puerto Rico, República Dominicana',span:1},{l:'Ciudad',ph:'Nombre de la ciudad',span:1},{l:'Rango de códigos postales',ph:'33101 – 33199',span:1},{l:'Zona tarifaria',ph:'Zona A, B o C',span:1},{l:'Horario de entrega',ph:'Lun–Vie, Lun–Sáb…',span:1},{l:'Vigente desde',ph:'AAAA-MM-DD',span:1}],submit:'Crear zona',ok:'Zona creada y disponible para cotizar desde su fecha de vigencia.'},
      panels:[{t:'Áreas restringidas',items:[{k:'Acceso restringido en puerto',v:'Requiere escolta'},{k:'Ruta rural · SDQ-02',v:'Dos días por semana'},{k:'Comunidades cerradas',v:'Autorización previa'}]}],
      note:'Las cotizaciones y recolecciones solo se ofrecen para códigos postales dentro de una zona activa.'
    },
    statuses: {
      title:'Configuración de estados operativos', sub:'Estados internos, para el cliente y para el conductor, con transiciones permitidas.',
      list:{t:'Estados',exp:true,cols:['Orden','Estado interno','Para el cliente','Para el conductor','Evidencia','Notificación','Color','Estado'],rows:[
        {c:['1','created','Envío registrado','—','—','Sí','Azul marino'],st:'ok',pill:'Activo'},
        {c:['2','pickup_scheduled','Recolección agendada','Recolección asignada','—','Sí','Azul'],st:'ok',pill:'Activo'},
        {c:['3','picked_up','Recolectado','Recolectado','Escaneo','Sí','Azul'],st:'ok',pill:'Activo'},
        {c:['4','in_transit','En tránsito','En tránsito','—','No','Azul'],st:'ok',pill:'Activo'},
        {c:['5','at_warehouse','En almacén','Entregado en almacén','Escaneo','No','Azul marino'],st:'ok',pill:'Activo'},
        {c:['6','out_for_delivery','En reparto','En reparto','—','Sí','Dorado'],st:'ok',pill:'Activo'},
        {c:['7','delivered','Entregado','Entregado','Firma · foto','Sí','Verde'],st:'ok',pill:'Activo'},
        {c:['8','failed_delivery','Intento de entrega','Entrega fallida','Motivo · foto','Sí','Rojo'],st:'ok',pill:'Activo'},
        {c:['9','returned','Devuelto al remitente','Devolución','Escaneo','Sí','Rojo'],st:'warn',pill:'Borrador'}]},
      toggles:{t:'Reglas',items:[
        {k:'Requerir evidencia antes de marcar como entregado',on:true},{k:'Requerir motivo en entrega fallida',on:true},
        {k:'Notificar al cliente en cada estado visible',on:true},{k:'Permitir que el conductor omita estados',on:false},
        {k:'Permitir cambio manual de estado por operaciones',on:true}]},
      panels:[{t:'Transiciones permitidas',items:[{k:'picked_up',v:'→ in_transit · at_warehouse'},{k:'in_transit',v:'→ at_warehouse · out_for_delivery'},{k:'out_for_delivery',v:'→ delivered · failed_delivery'},{k:'failed_delivery',v:'→ out_for_delivery · returned'},{k:'delivered',v:'Estado final'}]},
        {t:'Traducciones',items:[{k:'Inglés',v:'Completo'},{k:'Español',v:'Completo'},{k:'Chino simplificado',v:'Completo'}]}],
      note:'Las transiciones inválidas se rechazan: un envío no puede pasar a entregado sin haber estado en reparto.'
    },
    doctpl: {
      title:'Gestión de plantillas de documentos', sub:'Documentos operativos y financieros con versiones por idioma e historial.',
      filters:['Todos','Financieros','Operativos','Internacionales'],
      list:{t:'Plantillas',exp:true,cols:['Documento','Tipo','Idiomas','Formato','Versión','Actualizada','Estado'],rows:[
        {c:['Factura','Financiero','EN · ES · ZH','PDF','v6','2026-06-10'],st:'ok',pill:'Activa'},
        {c:['Recibo','Financiero','EN · ES · ZH','PDF','v3','2026-06-10'],st:'ok',pill:'Activa'},
        {c:['Estado de cuenta empresarial','Financiero','EN · ES','PDF · Excel','v4','2026-05-22'],st:'warn',pill:'Falta ZH'},
        {c:['Etiqueta de envío','Operativo','EN · ES','PDF · 4×6','v8','2026-07-02'],st:'ok',pill:'Activa'},
        {c:['Lista de empaque','Operativo','EN · ES · ZH','PDF','v2','2026-04-18'],st:'ok',pill:'Activa'},
        {c:['Prueba de entrega','Operativo','EN · ES · ZH','PDF','v5','2026-07-02'],st:'ok',pill:'Activa'},
        {c:['Decisión de reclamo','Financiero','EN · ES · ZH','PDF','v2','2026-07-20'],st:'neutral',pill:'Borrador'},
        {c:['Factura comercial internacional','Internacional','EN · ES','PDF','v3','2026-05-30'],st:'ok',pill:'Activa'}]},
      form:{t:'Detalles de la plantilla',fields:[{l:'Documento',ph:'Factura, etiqueta, prueba de entrega…',span:1},{l:'Idioma',ph:'EN · ES · ZH',span:1},{l:'Tamaño de papel',ph:'Carta, A4 o 4×6',span:1},{l:'Versión',ph:'v6',span:1},{l:'Texto legal del pie',ph:'Texto impreso al final de cada página',span:2}],submit:'Guardar versión',ok:'Versión de plantilla guardada. Previsualice antes de activarla.'},
      panels:[{t:'Previsualización e historial',items:[{k:'Versión actual',v:'v6 · 2026-06-10'},{k:'Versión anterior',v:'v5 · 2026-02-14'},{k:'Editor',v:'A. Peralta'},{k:'Idiomas completos',v:'EN · ES · ZH'},{k:'Última previsualización',v:'2026-06-10'}]}],
      note:'Los documentos enviados al cliente se generan en el idioma de su cuenta.'
    },
    settings: {
      title:'Ajustes generales del sistema', sub:'Información de la empresa, valores predeterminados y límites operativos.',
      company:{t:'Información de la empresa',fields:[{l:'Razón social',ph:'TR3SLOG',span:1},{l:'Correo de contacto',ph:'info@tr3slog.com',span:1},{l:'Teléfono',ph:'+1 786 123 4567',span:1},{l:'WhatsApp Business',ph:'No conectado',span:1},{l:'Dirección',ph:'1234 Logistics Way, Miami, FL 33101, USA',span:2}],submit:'Guardar información',ok:'Información de la empresa guardada.'},
      defaults:{t:'Valores predeterminados',fields:[{l:'Idioma predeterminado',ph:'Español',span:1},{l:'Idiomas soportados',ph:'Inglés · Español · Chino simplificado',span:1},{l:'Zona horaria',ph:'America/New_York',span:1},{l:'Formato de fecha',ph:'AAAA-MM-DD',span:1},{l:'Unidades de medida',ph:'Libras y pulgadas',span:1},{l:'Moneda predeterminada',ph:'USD',span:1},{l:'Formato de número de rastreo',ph:'TR3-######',span:1},{l:'Tamaño máximo de archivo',ph:'10 MB',span:1}],submit:'Guardar valores',ok:'Valores predeterminados guardados.'},
      panels:[{t:'Límites operativos',items:[{k:'Máximo de piezas por envío',v:'——'},{k:'Valor declarado máximo sin revisión',v:'$ ——'},{k:'Hora de corte de recolección',v:'16:00 local'},{k:'Intentos de entrega antes de devolver',v:'3'},{k:'Retención de documentos',v:'Según jurisdicción'}]},
        {t:'Tipos de archivo aceptados',items:[{k:'Documentos',v:'PDF · JPG · PNG'},{k:'Carga masiva',v:'CSV · XLSX'},{k:'Máximo por carga',v:'10 MB'},{k:'Almacenamiento',v:'Cifrado en reposo'}]}],
      note:'Cambiar el idioma predeterminado no altera la preferencia de idioma guardada por cada cliente.'
    },
    health: {
      title:'Integraciones y salud del sistema', sub:'Estado de proveedores, trabajos en segundo plano e historial de incidentes. Limitado a administradores técnicos.',
      stats:[{k:'Proveedor de pagos',v:'Operativo',d:'Referencia'},{k:'Proveedor de correo',v:'Operativo',d:'Referencia'},{k:'Proveedor de SMS',v:'Operativo',d:'Referencia'},{k:'Servicio de mapas',v:'Degradado',d:'Respuestas lentas'},{k:'Almacenamiento',v:'Operativo',d:'Referencia'},{k:'API pública',v:'Operativa',d:'Referencia'}],
      services:{t:'Servicios',cols:['Servicio','Tipo','Última sincronización','Latencia','Estado'],rows:[
        {c:['Procesador de pagos','Pagos','2026-07-27 09:40','—— ms'],st:'ok',pill:'Operativo'},
        {c:['Proveedor de correo','Notificaciones','2026-07-27 09:38','—— ms'],st:'ok',pill:'Operativo'},
        {c:['Proveedor de SMS','Notificaciones','2026-07-27 09:35','—— ms'],st:'ok',pill:'Operativo'},
        {c:['Servicio de mapas','Operaciones','2026-07-27 08:50','—— ms'],st:'warn',pill:'Degradado'},
        {c:['Almacenamiento de documentos','Almacenamiento','2026-07-27 09:41','—— ms'],st:'ok',pill:'Operativo'},
        {c:['WhatsApp Business','Notificaciones','—','—'],st:'neutral',pill:'No conectado'}]},
      jobs:{t:'Trabajos en segundo plano y fallos de webhook',exp:true,cols:['Trabajo o endpoint','Tipo','Última ejecución','Intentos','Resultado'],rows:[
        {c:['Generación nocturna de facturas','Trabajo','2026-07-27 02:00','1'],st:'ok',pill:'Completado'},
        {c:['Sincronización de estados','Trabajo','2026-07-27 09:30','1'],st:'ok',pill:'Completado'},
        {c:['Alertas de vencimiento de documentos','Trabajo','2026-07-27 06:00','1'],st:'ok',pill:'Completado'},
        {c:['https://api.—/tr3slog · shipment.delivered','Webhook','2026-07-27 09:12','3'],st:'bad',pill:'Fallido · 500'},
        {c:['https://api.—/tr3slog · payment.failed','Webhook','2026-07-27 08:44','2'],st:'warn',pill:'Reintentando'}]},
      panels:[{t:'Historial de incidentes',items:[{k:'2026-07-27 08:50',v:'Servicio de mapas degradado · en monitoreo'},{k:'2026-07-19 14:10',v:'Retrasos de correo · resuelto'},{k:'2026-07-04 22:05',v:'Mantenimiento de almacenamiento · planificado'}]},
        {t:'Acceso',items:[{k:'Visible para',v:'Administradores técnicos'},{k:'Canal de alertas',v:'Correo · interno'},{k:'Rotación de guardia',v:'Configurada externamente'}]}],
      note:'Los proveedores se muestran como proveedores configurados; ninguna integración se presenta como conectada si no es funcional.'
    }
  };
})();
