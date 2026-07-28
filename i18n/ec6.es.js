// Transportistas, facturación, analíticas y configuración (207–220) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.ec6 = {
    shell: { portal:'E-commerce · envíos y facturación', account:'TR3SLOG · Administración de fulfillment', signout:'Cerrar sesión', searchPh:'Buscar transportista, tracking, factura, incidencia o ajuste',
      demo:'Cifras de referencia', section:{shipping:'Envíos y seguimiento',commercial:'Facturación, analíticas y configuración'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{ecmgr:'Gerente de e-commerce',fmgr:'Gerente de fulfillment',selleradm:'Administrador de vendedores',selleruser:'Usuario vendedor',invctl:'Controlador de inventario',picker:'Preparador',packer:'Empacador',returns:'Especialista en devoluciones',finance:'Finanzas',support:'Soporte al cliente',opsadm:'Administrador de operaciones',sysadmin:'Administrador del sistema'} },
    nav: { carriers:'Transportistas de e-commerce', shipmethod:'Selección de método de envío', tracking:'Seguimiento de órdenes', notifications:'Notificaciones de órdenes', fbilling:'Facturación de fulfillment', srates:'Tarifas por vendedor', settlements:'Liquidaciones de vendedores', ecreports:'Reportes de e-commerce', analytics:'Analíticas de fulfillment', incidents:'Incidencias de e-commerce', disputes:'Disputas con vendedores', sla:'SLA de fulfillment', channelcfg:'Configuración por canal', fulfilcfg:'Configuración general de fulfillment' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste la tienda, el transportista o el período para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Los cambios se guardan y se sincronizan al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Este módulo está limitado a roles autorizados. Solicite acceso al administrador de operaciones.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial', auditNote:'Los cambios de tarifas, liquidaciones y configuración conservan un historial inmutable.',
      restricted:'Restringido a roles autorizados' },
    carriers: {
      title:'Transportistas de e-commerce', sub:'Servicios, cobertura, tarifas y rendimiento por transportista.',
      filters:['Todos','Conectados','Manuales','Suspendidos','Última milla','Terrestre','Aéreo'],
      list:{t:'Transportistas',exp:true,cols:['Transportista','Servicios','Cobertura','Tarifas','Tránsito estimado','Integración','Rendimiento','Errores','Preferencia del vendedor','Estado'],rows:[
        {c:['Flota propia','Estándar · mismo día','US · PR','Acordadas','1–3 días','Nativa','—— % a tiempo','0','Predeterminado'],st:'ok',pill:'Activo'},
        {c:['Última Milla PR','Última milla','PR','Por parada','Mismo día','Manual','—— % a tiempo','0','Retail Miami LLC'],st:'ok',pill:'Activo'},
        {c:['Caribe Freight Lines','Consolidado · terrestre','US · PR · DO','Por licitación','3–7 días','Manual','—— % a tiempo','1','Distribuidora Caribe'],st:'ok',pill:'Activo'},
        {c:['Antillas Air Cargo','Aéreo','US · PR · DO','Por kg','1–2 días','Manual','—— % a tiempo','0','Importadora RD'],st:'warn',pill:'Revisión pendiente'},
        {c:['API externa de etiquetas','—','—','—','—','No implementada','—','—','—'],st:'neutral',pill:'No implementada'}]},
      panels:[{t:'Estado de integración',items:[{k:'Nativa',v:'Flota propia · rastreo en la plataforma'},{k:'Manual',v:'Etiqueta y tracking ingresados por el equipo'},{k:'No implementada',v:'Aún sin compra automática de etiqueta'},{k:'Efecto',v:'Los transportistas manuales requieren ingresar tracking'}]}],
      note:'La compra automática de etiquetas con transportistas externos no está implementada; esos servicios nunca se muestran como conectados.'
    },
    shipmethod: {
      title:'Selección de método de envío', sub:'Opciones comparadas por costo, tránsito y restricciones, con el motivo de la recomendación.',
      list:{t:'Opciones · orden EC-10424',exp:true,cols:['Transportista','Servicio','Costo','Tránsito estimado','Cumple SLA','Restricciones','Inventario','Preferencia del vendedor','Preferencia del cliente','Recomendación'],rows:[
        {c:['Flota propia','Estándar','$ ——','2 días','Sí','—','Disponible','Predeterminado','Estándar'],st:'ok',pill:'Recomendado'},
        {c:['Flota propia','Mismo día','$ ——','Mismo día','Sí','Corte 12:00','Disponible','—','—'],st:'info',pill:'Alternativa'},
        {c:['Última Milla PR','Última milla','$ ——','Mismo día','Sí','Solo PR','Disponible','—','—'],st:'info',pill:'Alternativa'},
        {c:['Antillas Air Cargo','Aéreo','$ ——','1 día','Sí','Sin litio','Disponible','—','—'],st:'warn',pill:'Mayor costo'}]},
      panels:[{t:'Por qué esta recomendación',items:[{k:'Destino',v:'Dentro de la zona de cobertura estándar'},{k:'Peso y dimensiones',v:'Dentro de los límites del servicio'},{k:'Costo',v:'El más bajo entre las opciones que cumplen el SLA'},{k:'SLA',v:'Entrega dentro de la ventana prometida'},{k:'Restricciones',v:'La orden no incluye artículos restringidos'},{k:'Preferencias',v:'Se respetan la del vendedor y la del cliente'}]},
        {t:'Anulación',items:[{k:'Permitida',v:'Sí, con motivo registrado'},{k:'Se registra',v:'Usuario, motivo y diferencia de costo'},{k:'Efecto',v:'La etiqueta se genera para el servicio elegido'}]}],
      note:'El servicio elegido por el cliente siempre tiene prioridad cuando está disponible y cumple las restricciones.'
    },
    tracking: {
      title:'Seguimiento de órdenes', sub:'Estado de la orden, del fulfillment y del envío con eventos y prueba de entrega.',
      stats:[{k:'En tránsito',v:'——',d:'Referencia'},{k:'Entregadas hoy',v:'——',d:'Referencia'},{k:'Con excepción',v:'——',d:'Requiere acción'},{k:'Entrega a tiempo',v:'—— %',d:'Referencia'}],
      filters:['Todas','En tránsito','En reparto','Entregadas','Con excepción','Devueltas'],
      list:{t:'Envíos',exp:true,cols:['Orden','Tracking','Transportista','Servicio','Enviado','ETA','Último evento','Excepciones','Prueba de entrega','Notificaciones','Estado'],rows:[
        {c:['EC-10410','TR3-884590','Flota propia','Estándar','2026-07-26','2026-07-28','En reparto','—','—','3 enviadas'],st:'info',pill:'En reparto'},
        {c:['EC-10398','TR3-884570','Última Milla PR','Última milla','2026-07-25','2026-07-26','Entregado','—','Firma · foto','4 enviadas'],st:'ok',pill:'Entregada'},
        {c:['EC-10426','TR3-884608','Caribe Freight Lines','Consolidado','2026-07-27','2026-08-01','En tránsito','—','—','2 enviadas'],st:'info',pill:'En tránsito'},
        {c:['EC-10371','TR3-884520','Flota propia','Estándar','2026-07-24','2026-07-26','Entrega fallida','Destinatario ausente','—','5 enviadas'],st:'bad',pill:'Excepción'}]},
      timeline:{t:'Eventos · EC-10410',items:[
        {t:'Etiqueta generada',d:'2026-07-26 09:32'},
        {t:'Entregado al transportista',d:'2026-07-26 10:15 · flota propia'},
        {t:'En tránsito',d:'2026-07-27 06:40'},
        {t:'En reparto',d:'2026-07-28 07:50 · ruta RT-4419'},
        {t:'Entrega estimada',d:'2026-07-28 antes de 14:00'}]},
      note:'El rastreo de transportistas manuales muestra los eventos que registra el equipo; las actualizaciones automáticas requieren una integración implementada.'
    },
    notifications: {
      title:'Notificaciones de órdenes', sub:'Mensajes al cliente por evento en los tres idiomas soportados.',
      filters:['Todas','Correo','SMS','Push','Activas','Borradores'],
      list:{t:'Notificaciones',exp:true,cols:['Evento','Canal','Idiomas','Audiencia','Disparador','Último envío','Enviadas (mes)','Estado'],rows:[
        {c:['Orden recibida','Correo','EN · ES · ZH','Cliente','Orden importada','09:41','——'],st:'ok',pill:'Activa'},
        {c:['Pago confirmado','Correo','EN · ES · ZH','Cliente','Pago validado','09:41','——'],st:'ok',pill:'Activa'},
        {c:['Preparación iniciada','Correo','EN · ES · ZH','Cliente','Picking asignado','08:40','——'],st:'ok',pill:'Activa'},
        {c:['Enviada','Correo · SMS','EN · ES · ZH','Cliente','Etiqueta generada','09:32','——'],st:'ok',pill:'Activa'},
        {c:['En tránsito','Push','EN · ES · ZH','Cliente','Evento del transportista','06:40','——'],st:'ok',pill:'Activa'},
        {c:['Entregada','Correo · push','EN · ES · ZH','Cliente','Entrega confirmada','2026-07-26','——'],st:'ok',pill:'Activa'},
        {c:['Retrasada','Correo','EN · ES','Cliente','SLA en riesgo','2026-07-25','——'],st:'warn',pill:'Falta ZH'},
        {c:['Cancelada','Correo','EN · ES · ZH','Cliente','Orden cancelada','2026-07-25','——'],st:'ok',pill:'Activa'},
        {c:['Devolución aprobada','Correo','EN · ES · ZH','Cliente','RMA emitida','2026-07-26','——'],st:'ok',pill:'Activa'},
        {c:['Reembolso emitido','Correo','EN · ES · ZH','Cliente','Reembolso procesado','2026-07-26','——'],st:'ok',pill:'Activa'}]},
      panels:[{t:'Reglas',items:[{k:'Idioma',v:'De la tienda o del perfil del cliente'},{k:'Consentimiento',v:'SMS y push requieren autorización'},{k:'Traducción faltante',v:'La notificación queda como borrador'},{k:'Remitente',v:'En nombre del vendedor'},{k:'Historial',v:'Cada mensaje registrado por orden'}]}],
      note:'Una notificación se activa solo cuando sus tres versiones de idioma están completas.'
    },
    fbilling: {
      title:'Facturación de fulfillment', sub:'Tarifas por vendedor y período, calculadas desde las operaciones registradas.',
      stats:[{k:'Período',v:'2026-07',d:'Abierto'},{k:'Vendedores facturables',v:'——',d:'Referencia'},{k:'Total de fulfillment',v:'$ ——',d:'Referencia'},{k:'Ajustes',v:'$ ——',d:'Referencia'}],
      filters:['Período actual','Período anterior','Borrador','Facturado','En disputa'],
      list:{t:'Facturación',exp:true,cols:['Vendedor','Período','Recepción','Almacenaje','Picking','Packing','Materiales','Etiquetas','Envío','Devoluciones','Servicios especiales','Ajustes','Impuestos','Total','Estado'],rows:[
        {c:['Distribuidora Caribe','2026-07','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——'],st:'warn',pill:'Borrador'},
        {c:['Retail Miami LLC','2026-07','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——'],st:'warn',pill:'Borrador'},
        {c:['Importadora RD','2026-06','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——'],st:'ok',pill:'Facturado'},
        {c:['Textiles Santiago','2026-06','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——'],st:'info',pill:'En disputa'}]},
      panels:[{t:'Cómo se calcula cada tarifa',items:[{k:'Recepción',v:'Por unidad recibida y confirmada'},{k:'Almacenaje',v:'Por tarima o volumen por día'},{k:'Picking',v:'Por línea preparada'},{k:'Packing',v:'Por paquete empacado'},{k:'Materiales',v:'Por caja y protección utilizada'},{k:'Devoluciones',v:'Por devolución procesada'}]}],
      note:'Cada línea facturada enlaza a la operación que la generó, para que el vendedor pueda auditar cualquier cargo.'
    },
    srates: {
      title:'Tarifas por vendedor', sub:'Esquema de tarifas por vendedor con vigencia, aprobación e historial.',
      filters:['Todas','Estándar','Por vendedor','En espera de aprobación','Históricas'],
      list:{t:'Tarifas',exp:true,cols:['Tarifa','Base','Monto','Vendedor','Vigente desde','Aprobada por','Estado'],rows:[
        {c:['Tarifa por orden','Por orden','$ ——','Todos los vendedores','2026-01-01','Finanzas'],st:'ok',pill:'Activa'},
        {c:['Tarifa por unidad','Por unidad preparada','$ ——','Todos los vendedores','2026-01-01','Finanzas'],st:'ok',pill:'Activa'},
        {c:['Tarifa por SKU','Por SKU activo por mes','$ ——','Todos los vendedores','2026-01-01','Finanzas'],st:'ok',pill:'Activa'},
        {c:['Almacenaje','Por tarima por día','$ ——','Todos los vendedores','2026-01-01','Finanzas'],st:'ok',pill:'Activa'},
        {c:['Manejo de devoluciones','Por devolución','$ ——','Todos los vendedores','2026-01-01','Finanzas'],st:'ok',pill:'Activa'},
        {c:['Materiales de empaque','Por paquete','$ ——','Todos los vendedores','2026-01-01','Finanzas'],st:'ok',pill:'Activa'},
        {c:['Tarifa de integración','Por tienda por mes','$ ——','Todos los vendedores','2026-01-01','Finanzas'],st:'ok',pill:'Activa'},
        {c:['Servicio especial','Por hora','$ ——','Todos los vendedores','2026-01-01','Finanzas'],st:'ok',pill:'Activa'},
        {c:['Empaque de marca','Por paquete','$ ——','Distribuidora Caribe','2026-08-01','—'],st:'warn',pill:'En espera de aprobación'}]},
      form:{t:'Datos de la tarifa',fields:[{l:'Nombre de la tarifa',ph:'Tarifa por orden',span:1},{l:'Base',ph:'Orden, unidad, SKU, paquete, hora',span:1},{l:'Monto',ph:'$ ——',span:1},{l:'Vendedor',ph:'Todos o una cuenta',span:1},{l:'Vigente desde',ph:'AAAA-MM-DD',span:1},{l:'Motivo del cambio',ph:'Obligatorio para aprobación',span:1}],submit:'Enviar a aprobación',ok:'Tarifa enviada para aprobación de finanzas.'},
      note:'Una tarifa aplica desde su vigencia solo tras la aprobación de finanzas; la anterior queda registrada.'
    },
    settlements: {
      title:'Liquidaciones de vendedores', sub:'Solo aplica cuando TR3SLOG administra fondos en nombre del vendedor.',
      stats:[{k:'Período',v:'2026-07',d:'Abierto'},{k:'Vendedores con liquidación',v:'——',d:'Referencia'},{k:'Balance por pagar',v:'$ ——',d:'Referencia'},{k:'Disputas abiertas',v:'——',d:'Requiere revisión'}],
      filters:['Período actual','Período anterior','En espera de aprobación','Pagadas','En disputa'],
      list:{t:'Liquidaciones',exp:true,cols:['Liquidación','Vendedor','Período','Ventas','Costo de fulfillment','Costo de envío','Devoluciones','Reembolsos','Ajustes','Comisión','Balance','Pago','Estado'],rows:[
        {c:['ST-EC-4412','Distribuidora Caribe','2026-07','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','Pendiente'],st:'warn',pill:'En preparación'},
        {c:['ST-EC-4410','Retail Miami LLC','2026-06','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','Pagada'],st:'ok',pill:'Pagada'},
        {c:['ST-EC-4407','Importadora RD','2026-06','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','En espera'],st:'bad',pill:'En disputa'}]},
      panels:[{t:'Alcance',items:[{k:'Aplica cuando',v:'TR3SLOG cobra en nombre del vendedor'},{k:'No aplica cuando',v:'La tienda cobra directamente'},{k:'Configuración actual',v:'Las tiendas cobran directo · liquidación limitada a tarifas'},{k:'Aprobación',v:'Finanzas antes del pago'},{k:'Evidencia',v:'Cada línea enlaza a sus registros'}]}],
      note:'Cuando la tienda cobra directamente, esta página liquida solo tarifas de TR3SLOG, nunca fondos del cliente.'
    },
    ecreports: {
      title:'Reportes de e-commerce', sub:'Reportes operativos y comerciales, exportables por roles permitidos.',
      filters:['Hoy','Esta semana','Este mes','Trimestre','Rango personalizado'],
      cards:{t:'Reportes disponibles',items:[
        {t:'Órdenes por canal',s:'Volumen y valor por canal de venta'},{t:'Órdenes por vendedor',s:'Volumen, valor e incidencias'},
        {t:'Tiempo de fulfillment',s:'Desde la orden hasta el despacho'},{t:'Órdenes atrasadas',s:'Incumplimientos y causas'},
        {t:'Órdenes canceladas',s:'Motivos y etapa al cancelar'},{t:'Productos más procesados',s:'Ranking por unidades'},
        {t:'Inventario',s:'Stock por vendedor, estado y almacén'},{t:'Sobreventa',s:'Casos detectados y resultados'},
        {t:'Backorders',s:'Abiertos, liberados y cancelados'},{t:'Devoluciones',s:'Tasa, motivos y disposiciones'},
        {t:'Costos',s:'Costo de fulfillment y envío por orden'},{t:'Rendimiento por almacén',s:'Comparación por instalación'},
        {t:'Rendimiento por tienda',s:'Comparación por tienda'}]},
      note:'Los reportes indican el período y la hora exacta de los datos; cada exportación se audita con el usuario solicitante.'
    },
    analytics: {
      title:'Analíticas de fulfillment', sub:'Tiempos de ciclo, cumplimiento de SLA y costo por orden.',
      stats:[{k:'Orden a picking',v:'—— h',d:'Referencia'},{k:'Tiempo de picking',v:'—— min',d:'Referencia'},{k:'Tiempo de packing',v:'—— min',d:'Referencia'},{k:'Orden a despacho',v:'—— h',d:'Referencia'},{k:'Cumplimiento de SLA',v:'—— %',d:'Referencia'},{k:'Costo por orden',v:'$ ——',d:'Referencia'}],
      filters:['Hoy','Esta semana','Este mes','Por almacén','Por vendedor','Por turno'],
      list:{t:'Tiempos de ciclo',exp:true,cols:['Período','Almacén','Orden → picking','Picking','Packing','Orden → despacho','SLA','Tasa de errores','Tasa de devolución','Costo por orden','Costo por unidad','Productividad'],rows:[
        {c:['2026-07-27','Hub Miami','—— h','—— min','—— min','—— h','—— %','—— %','—— %','$ ——','$ ——','—— / h']},
        {c:['2026-07-26','Hub Miami','—— h','—— min','—— min','—— h','—— %','—— %','—— %','$ ——','$ ——','—— / h']},
        {c:['2026-07-27','Santo Domingo','—— h','—— min','—— min','—— h','—— %','—— %','—— %','$ ——','$ ——','—— / h']},
        {c:['Semana 30','Todos','—— h','—— min','—— min','—— h','—— %','—— %','—— %','$ ——','$ ——','—— / h']}]},
      panels:[{t:'Cómo se leen las métricas',items:[{k:'Tiempo de ciclo',v:'Desde las horas registradas, no estimaciones'},{k:'SLA',v:'Solo órdenes con ventana comprometida'},{k:'Costo por orden',v:'Fulfillment más materiales y envío'},{k:'Tasa de errores',v:'Picks incorrectos y diferencias de packing'},{k:'Datos individuales',v:'Se revisan con la carga, nunca solos'}]}],
      note:'Las analíticas usan horas registradas; los períodos con pocas órdenes se muestran como datos insuficientes.'
    },
    incidents: {
      title:'Incidencias de e-commerce', sub:'Incidencias categorizadas con responsable, causa y resolución.',
      stats:[{k:'Incidencias abiertas',v:'——',d:'Requiere acción'},{k:'Críticas',v:'——',d:'Referencia'},{k:'Resueltas hoy',v:'——',d:'Referencia'},{k:'Resolución promedio',v:'—— h',d:'Referencia'}],
      filters:['Todas','Orden duplicada','Pago no confirmado','Dirección inválida','Inventario insuficiente','SKU desconocido','Producto no localizado','Error de etiqueta','Error del transportista','Pedido incompleto','Producto incorrecto','Daño','Retraso'],
      list:{t:'Incidencias',exp:true,cols:['Incidencia','Categoría','Orden','Vendedor','Detección','Responsable','Causa','Acción','Cliente notificado','Estado'],rows:[
        {c:['INC-EC-4412','Inventario insuficiente','EC-10421','Distribuidora Caribe','07:16','Gerente de e-commerce','Sobreventa en Shopify','Backorder creado','Sí'],st:'bad',pill:'Abierta'},
        {c:['INC-EC-4410','Producto no localizado','EC-10421','Distribuidora Caribe','09:19','Supervisor de almacén','SKU sin ubicación confirmada','Alerta de inventario abierta','Sí'],st:'warn',pill:'En proceso'},
        {c:['INC-EC-4407','Error de etiqueta','EC-10410','Distribuidora Caribe','2026-07-26','Gerente de fulfillment','Servicio incorrecto seleccionado','Etiqueta reimpresa','No'],st:'ok',pill:'Resuelta'},
        {c:['INC-EC-4403','Dirección inválida','EC-10388','Retail Miami LLC','2026-07-24','Soporte','Dirección incompleta de la tienda','Orden cancelada · reembolso','Sí'],st:'ok',pill:'Cerrada'},
        {c:['INC-EC-4398','Orden duplicada','EC-10382','Caribe Store','2026-07-23','Sistema','Webhook repetido','Duplicado bloqueado','No'],st:'ok',pill:'Cerrada'}]},
      panels:[{t:'Escalación',items:[{k:'Crítica',v:'Inmediata · gerente de fulfillment'},{k:'Sin resolver en 4 h',v:'Gerente de e-commerce'},{k:'Impacto al vendedor',v:'Se notifica al administrador de vendedores'},{k:'Impacto al cliente',v:'Soporte contacta al cliente'},{k:'Cierre',v:'Causa y acción registradas'}]}],
      note:'Una incidencia se cierra solo con causa y acción registradas; las causas recurrentes alimentan el plan de mejora.'
    },
    disputes: {
      title:'Disputas con vendedores', sub:'Desacuerdos por tarifas, daños o responsabilidad, con evidencia y resolución.',
      filters:['Todas','Tarifas','Daño','Producto perdido','Despacho tardío','Devolución','En espera de aprobación'],
      list:{t:'Disputas',exp:true,cols:['Disputa','Vendedor','Orden','Motivo','Monto','Evidencia','Responsabilidad','Responsable','Comunicación','Resolución','Aprobación','Estado'],rows:[
        {c:['DSP-EC-2210','Textiles Santiago','EC-10344','Tarifas cobradas','$ ——','Factura · registros','En revisión','Finanzas','2 mensajes','—','Pendiente'],st:'warn',pill:'En revisión'},
        {c:['DSP-EC-2208','Importadora RD','EC-10331','Daño en almacén','$ ——','Fotos · inspección','TR3SLOG','Fulfillment','3 mensajes','Crédito emitido','Aprobada'],st:'ok',pill:'Resuelta'},
        {c:['DSP-EC-2204','Retail Miami LLC','EC-10310','Producto no localizado','$ ——','Investigación LST-0209','En revisión','Operaciones','1 mensaje','—','Pendiente'],st:'warn',pill:'En revisión'},
        {c:['DSP-EC-2199','Distribuidora Caribe','EC-10298','Despacho tardío','$ ——','Registro de fulfillment','Vendedor · stock tardío','Fulfillment','2 mensajes','Rechazada con evidencia','Aprobada'],st:'neutral',pill:'Cerrada'}]},
      form:{t:'Resolución de la disputa',fields:[{l:'Responsabilidad',ph:'TR3SLOG, vendedor, transportista o compartida',span:1},{l:'Resolución',ph:'Crédito, rechazo, ajuste parcial',span:1},{l:'Monto',ph:'$ ——',span:1},{l:'Aprobación',ph:'Finanzas sobre el límite',span:1},{l:'Explicación al vendedor',ph:'Razonamiento basado en evidencia',span:2}],submit:'Registrar resolución',ok:'Resolución registrada y enviada al vendedor con su evidencia.'},
      note:'La responsabilidad se asigna con evidencia registrada: registros de fulfillment, inspecciones y cadena de custodia.'
    },
    sla: {
      title:'SLA de fulfillment', sub:'Límites de tiempo por etapa con alertas, escalación y créditos.',
      list:{t:'SLA',exp:true,cols:['Compromiso','Límite','Días laborables','Excepciones','Alerta','Escalación','Crédito o penalidad','Vigente desde','Estado'],rows:[
        {c:['Aceptar orden','En —— h','Lun–Sáb','Caída de la tienda','Al 80 % del límite','Gerente de fulfillment','—','2026-01-01'],st:'ok',pill:'Activo'},
        {c:['Picking','Antes de 12:00','Lun–Sáb','Backorder','Al 80 % del límite','Supervisor de almacén','—','2026-01-01'],st:'ok',pill:'Activo'},
        {c:['Packing','Antes de 14:00','Lun–Sáb','Diferencia en revisión','Al 80 % del límite','Supervisor de almacén','—','2026-01-01'],st:'ok',pill:'Activo'},
        {c:['Hora límite de despacho','16:00','Lun–Sáb','Retraso del transportista','A las 15:00','Gerente de fulfillment','Crédito según política del vendedor','2026-01-01'],st:'ok',pill:'Activo'},
        {c:['Procesar devolución','En —— días','Lun–Vie','RMA faltante','Al 80 % del límite','Especialista en devoluciones','—','2026-01-01'],st:'ok',pill:'Activo'},
        {c:['Emitir reembolso','En —— días','Lun–Vie','Aprobación pendiente','Al 80 % del límite','Finanzas','Crédito según política del vendedor','2026-08-01'],st:'warn',pill:'En espera de aprobación'}]},
      toggles:{t:'Comportamiento',items:[
        {k:'Alertar al 80 % del límite',on:true},{k:'Escalar automáticamente al incumplir',on:true},
        {k:'Excluir excepciones declaradas de la medición',on:true},{k:'Aplicar créditos automáticamente',on:false},
        {k:'Publicar el cumplimiento de SLA en el portal del vendedor',on:true}]},
      note:'Los créditos nunca se aplican automáticamente: finanzas aprueba cada crédito antes de que llegue a una factura del vendedor.'
    },
    channelcfg: {
      title:'Configuración por canal de venta', sub:'Mapeo de estados, impuestos, devoluciones y notificaciones por canal.',
      filters:['Todos','Shopify','WooCommerce','API personalizada'],
      list:{t:'Configuración por canal',exp:true,cols:['Canal','Mapeo de estados','Reglas de importación','Impuestos','Moneda','Cancelaciones','Devoluciones','Inventario','Métodos de envío','Etiquetas','Notificaciones','Idioma','Estado'],rows:[
        {c:['Shopify','Completo','Solo órdenes pagadas','De la tienda','USD','Importadas','Importadas','Se envía de vuelta','Estándar · mismo día','Nativa','Activas','ES · EN'],st:'ok',pill:'Configurado'},
        {c:['WooCommerce','Completo','Solo órdenes pagadas','De la tienda','USD','Importadas','Importadas','Se envía de vuelta','Estándar','Nativa','Activas','EN · ES'],st:'ok',pill:'Configurado'},
        {c:['API personalizada','Parcial','Todas las órdenes','Enviados por la API','USD','Importadas','Manual','Se envía de vuelta','Estándar','Nativa','Activas','ES'],st:'warn',pill:'Revisión pendiente'}]},
      panels:[{t:'Estados sin mapeo',items:[{k:'API personalizada · on_hold',v:'Pasa a revisión manual'},{k:'API personalizada · partially_refunded',v:'Pasa a revisión manual'},{k:'Efecto',v:'La orden se importa pero no se libera'},{k:'Responsable',v:'Gerente de e-commerce'}]}],
      note:'Un estado sin mapeo nunca se interpreta por aproximación: la orden pasa a revisión manual.'
    },
    fulfilcfg: {
      title:'Configuración general de fulfillment', sub:'Valores predeterminados, políticas y límites operativos del módulo.',
      form:{t:'Valores predeterminados',fields:[{l:'Almacén predeterminado',ph:'Hub Miami',span:1},{l:'Estrategia de asignación',ph:'Preferencia del vendedor y luego cercanía',span:1},{l:'Método de reserva',ph:'Al validar · descuento en picking',span:1},{l:'Ventana de reserva',ph:'—— h',span:1},{l:'Hora límite de despacho',ph:'16:00',span:1},{l:'Formato de etiqueta',ph:'Térmica 4×6',span:1},{l:'Política de división',ph:'Proponer división con autorización del vendedor',span:1},{l:'Política de consolidación',ph:'Mismo cliente y dirección',span:1},{l:'Plazo de devoluciones',ph:'30 días',span:1},{l:'Inventario de seguridad',ph:'—— unidades por SKU',span:1}],submit:'Guardar configuración',ok:'Configuración guardada y registrada en el historial de auditoría.'},
      toggles:{t:'Políticas',items:[
        {k:'Permitir envío parcial con autorización del vendedor',on:true},{k:'Permitir división de órdenes',on:true},
        {k:'Permitir consolidación de órdenes',on:true},{k:'Permitir sustituciones con autorización',on:false},
        {k:'Bloquear despacho cuando hay diferencias',on:true},{k:'Exigir fotos en órdenes de alto valor',on:true},
        {k:'Publicar el cumplimiento de SLA a los vendedores',on:true}]},
      panels:[{t:'Límites operativos',items:[{k:'Máximo de unidades por orden',v:'——'},{k:'Máximo de paquetes por orden',v:'——'},{k:'Peso máximo por paquete',v:'—— lbs'},{k:'Retención de documentos',v:'Según jurisdicción'},{k:'Alertas',v:'Sobreventa, backorder, SLA en riesgo'}]},
        {t:'Integraciones',items:[{k:'Tiendas',v:'Shopify · WooCommerce · API personalizada'},{k:'Transportistas',v:'Flota propia nativa · otros manuales'},{k:'Marketplaces',v:'No implementados'},{k:'Webhooks',v:'Órdenes, cancelaciones, devoluciones'}]}],
      note:'Cambiar una política afecta solo a órdenes nuevas; las órdenes ya en flujo mantienen la política con la que iniciaron.'
    }
  };
})();
