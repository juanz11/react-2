// Etiquetas, cumplimiento, división y cancelaciones (192–199) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.ec4 = {
    shell: { portal:'E-commerce · cumplimiento', account:'TR3SLOG · Administración de fulfillment', signout:'Cerrar sesión', searchPh:'Buscar orden, etiqueta, división o backorder',
      demo:'Cifras de referencia', section:{labels:'Etiquetas',flow:'Flujo de cumplimiento'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{ecmgr:'Gerente de e-commerce',fmgr:'Gerente de fulfillment',selleradm:'Administrador de vendedores',selleruser:'Usuario vendedor',invctl:'Controlador de inventario',picker:'Preparador',packer:'Empacador',returns:'Especialista en devoluciones',finance:'Finanzas',support:'Soporte al cliente',opsadm:'Administrador de operaciones',sysadmin:'Administrador del sistema'} },
    nav: { shiplabels:'Etiquetas de envío', prodlabels:'Etiquetas de producto y almacén', fulfil:'Cumplimiento de órdenes', frules:'Reglas de fulfillment', split:'División de órdenes', consolidate:'Consolidación de órdenes', backorders:'Backorders', cancelled:'Órdenes canceladas' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste la tienda, el almacén o el estado para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Los trabajos de etiqueta se guardan y se imprimen al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Este módulo está limitado a roles autorizados. Solicite acceso al gerente de fulfillment.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial', auditNote:'El historial de etiquetas y cumplimiento es inmutable.',
      restricted:'Restringido a roles autorizados' },
    shiplabels: {
      title:'Etiquetas de envío', sub:'Generar, reimprimir e imprimir por lote con tracking, QR y código de barras.',
      stats:[{k:'Etiquetas de hoy',v:'——',d:'Referencia'},{k:'Pendientes',v:'——',d:'Referencia'},{k:'Reimpresas',v:'——',d:'Referencia'},{k:'Errores',v:'——',d:'Requiere acción'}],
      filters:['Todas','Pendientes','Impresas','Reimpresas','Invalidadas','Con error'],
      form:{t:'Generar etiquetas',fields:[{l:'Orden o lote',ph:'EC-10424 o wave W-0412',span:1},{l:'Transportista y servicio',ph:'Flota propia · estándar',span:1},{l:'Formato',ph:'Térmica 4×6 o PDF carta',span:1},{l:'Copias',ph:'1',span:1},{l:'Instrucciones especiales',ph:'Frágil, dejar en conserjería…',span:2},{l:'Motivo de reimpresión',ph:'Obligatorio al reimprimir',span:2}],submit:'Generar e imprimir',ok:'Etiquetas generadas. Las etiquetas anteriores de estas órdenes quedan inválidas.'},
      list:{t:'Etiquetas',exp:true,cols:['Etiqueta','Orden','Transportista','Servicio','Tracking','Formato','QR','Código de barras','Impresa por','Hora','Estado'],rows:[
        {c:['SLB-7712','EC-10418','Flota propia','Estándar','TR3-884610','4×6','Sí','Sí','M. Rivas','09:32'],st:'ok',pill:'Impresa'},
        {c:['SLB-7710','EC-10426','Caribe Freight Lines','Consolidado','TR3-884608','4×6','Sí','Sí','J. Peña','09:20'],st:'ok',pill:'Impresa'},
        {c:['SLB-7708','EC-10424','Flota propia','Estándar','—','4×6','Sí','Sí','—','—'],st:'info',pill:'Pendiente'},
        {c:['SLB-7702','EC-10410','Última Milla PR','Última milla','TR3-884590','4×6','Sí','Sí','M. Rivas','2026-07-26'],st:'bad',pill:'Invalidada'}]},
      panels:[{t:'Contenido de la etiqueta',items:[{k:'Remitente',v:'TR3SLOG en nombre del vendedor'},{k:'Destinatario',v:'De la dirección de la orden'},{k:'Tracking',v:'Código de barras y QR'},{k:'Instrucciones',v:'Se imprimen cuando existen'},{k:'Impresión por lote',v:'Por wave o por despacho'}]}],
      note:'Reimprimir invalida la etiqueta anterior: el tracking antiguo se conserva en el historial y se rechaza al escanear.'
    },
    prodlabels: {
      title:'Etiquetas de producto y almacén', sub:'Etiquetas de SKU, ubicación, pallet, lote, devolución y manejo especial.',
      filters:['Todas','SKU','Ubicación','Pallet','Lote','Devolución','Manejo especial'],
      form:{t:'Imprimir etiquetas',fields:[{l:'Tipo de etiqueta',ph:'SKU, ubicación, pallet, lote, devolución',span:1},{l:'Plantilla',ph:'Estándar 2×1 o 4×6',span:1},{l:'Referencia',ph:'SKU-2201-BL10, B-04-14, PLT-0412…',span:1},{l:'Copias',ph:'1',span:1},{l:'Texto adicional',ph:'Nota de manejo impresa en la etiqueta',span:2}],submit:'Imprimir',ok:'Trabajo de impresión enviado y registrado en el historial.'},
      list:{t:'Plantillas',exp:true,cols:['Plantilla','Tipo','Tamaño','Contenido','Impresora','Último uso','Estado'],rows:[
        {c:['TPL-SKU-01','SKU','2×1','SKU · variante · código de barras','PR-01','09:15'],st:'ok',pill:'Activa'},
        {c:['TPL-LOC-01','Ubicación','4×2','Código · zona · capacidad','PR-01','07:55'],st:'ok',pill:'Activa'},
        {c:['TPL-PLT-01','Pallet','4×6','Pallet · vendedor · peso','PR-02','2026-07-26'],st:'ok',pill:'Activa'},
        {c:['TPL-LOT-01','Lote','2×1','Lote · vencimiento','PR-01','2026-07-24'],st:'ok',pill:'Activa'},
        {c:['TPL-RET-01','Devolución','4×6','RMA · orden · dirección de retorno','PR-02','2026-07-25'],st:'ok',pill:'Activa'},
        {c:['TPL-SPC-01','Manejo especial','4×2','Frágil · cadena de frío · peligroso','PR-01','2026-07-23'],st:'warn',pill:'Revisión pendiente'}]},
      hist:{t:'Historial de impresión',cols:['Fecha','Plantilla','Referencia','Copias','Usuario'],rows:[
        {c:['2026-07-27 09:15','TPL-SKU-01','SKU-2201-BL10','——','R. Soto']},
        {c:['2026-07-27 07:55','TPL-LOC-01','B-04-14','1','C. Méndez']},
        {c:['2026-07-26 16:40','TPL-PLT-01','PLT-0412','1','C. Méndez']}]},
      note:'Las plantillas son configurables por tipo de etiqueta; cada impresión se registra con usuario, referencia y copias.'
    },
    fulfil: {
      title:'Cumplimiento de órdenes', sub:'El flujo completo con responsable, SLA y hora de cada evento.',
      stats:[{k:'Órdenes en flujo',v:'——',d:'Referencia'},{k:'Dentro de SLA',v:'—— %',d:'Referencia'},{k:'Con incidencias',v:'——',d:'Requiere acción'},{k:'Cerradas hoy',v:'——',d:'Referencia'}],
      filters:['Todas','En preparación','Listas','Enviadas','Entregadas','Con incidencia','Cerradas'],
      steps:{t:'Flujo · EC-10424',items:['Orden recibida','Pago validado','Inventario reservado','Picking asignado','Picking completado','Packing completado','Etiqueta generada','Lista para despacho','Transportista asignado','Enviada','Entregada','Cerrada'],action:'Avanzar etapa',ok:'Etapa avanzada y registrada en el historial de la orden.'},
      events:{t:'Eventos',exp:true,cols:['Etapa','Responsable','Hora','SLA','Incidencia','Aprobación','Estado'],rows:[
        {c:['Orden recibida','Webhook de Shopify','07:12','—','—','—'],st:'ok',pill:'Completa'},
        {c:['Pago validado','Tienda','07:12','—','—','—'],st:'ok',pill:'Completa'},
        {c:['Inventario reservado','Sistema','07:16','—','—','—'],st:'ok',pill:'Completa'},
        {c:['Picking asignado','L. Rosario','08:40','Antes de 12:00','—','—'],st:'ok',pill:'Completa'},
        {c:['Picking completado','L. Rosario','09:22','Antes de 12:00','—','—'],st:'ok',pill:'Completa'},
        {c:['Packing completado','M. Rivas','—','Antes de 14:00','—','—'],st:'info',pill:'En proceso'},
        {c:['Etiqueta generada','—','—','Antes de 15:00','—','—'],st:'neutral',pill:'Pendiente'},
        {c:['Transportista asignado','—','—','Antes de 16:00','—','—'],st:'neutral',pill:'Pendiente'}]},
      panels:[{t:'SLA',items:[{k:'Aceptar orden',v:'En —— h'},{k:'Picking',v:'Antes de 12:00'},{k:'Packing',v:'Antes de 14:00'},{k:'Despacho',v:'Antes de 16:00'},{k:'Incumplimiento',v:'Se escala al gerente de fulfillment'}]},
        {t:'Incidencias y aprobaciones',items:[{k:'Diferencia',v:'Bloquea el despacho'},{k:'Envío parcial',v:'Autorización del vendedor'},{k:'Sustitución',v:'Autorización del vendedor'},{k:'Despacho tardío',v:'Se registra con motivo'}]}],
      note:'Cada etapa registra quién la ejecutó y cuándo; ninguna etapa puede omitirse sin una aprobación registrada.'
    },
    frules: {
      title:'Reglas de fulfillment', sub:'Cómo se elige el almacén y el método de envío de cada orden.',
      filters:['Todas','Almacén','Costo','Capacidad','División','Por vendedor'],
      list:{t:'Reglas',exp:true,cols:['Prioridad','Regla','Condición','Efecto','Aplica a','Anulación','Estado'],rows:[
        {c:['1','Almacén preferido','El vendedor tiene almacén asignado','Asignar ese almacén','Todas las órdenes','No permitida'],st:'ok',pill:'Activa'},
        {c:['2','Inventario disponible','El stock cubre la orden completa','Mantener la orden junta','Todas las órdenes','Permitida con motivo'],st:'ok',pill:'Activa'},
        {c:['3','Cercanía al cliente','Almacén más cercano con stock','Asignar ese almacén','Vendedores multi-almacén','Permitida con motivo'],st:'ok',pill:'Activa'},
        {c:['4','Costo','Menor costo total de envío','Elegir servicio','Todas las órdenes','Permitida con motivo'],st:'ok',pill:'Activa'},
        {c:['5','Capacidad','Almacén bajo su límite diario','Reasignar si está saturado','Todas las órdenes','Permitida con motivo'],st:'ok',pill:'Activa'},
        {c:['6','Hora límite','Después de 16:00','Programar para el día siguiente','Todas las órdenes','Permitida con motivo'],st:'ok',pill:'Activa'},
        {c:['7','Producto restringido','Hay producto restringido','Retener para aprobación','Todas las órdenes','No permitida'],st:'ok',pill:'Activa'},
        {c:['8','División','Stock en distintos almacenes','Proponer división','Vendedores multi-almacén','Permitida con motivo'],st:'warn',pill:'Borrador'}]},
      panels:[{t:'Por qué se asignó la orden',items:[{k:'Almacén',v:'Hub Miami'},{k:'Motivo',v:'Preferencia del vendedor y stock completo'},{k:'Servicio',v:'Estándar · menor costo dentro del SLA'},{k:'Alternativa',v:'Santo Domingo · stock parcial'},{k:'Anulación',v:'Permitida con motivo registrado'}]}],
      note:'Cada asignación muestra la regla que la produjo, para que una anulación manual quede justificada y registrada.'
    },
    split: {
      title:'División de órdenes', sub:'Las subórdenes conservan la referencia a la orden original.',
      filters:['Todas','Almacenes distintos','Inventario parcial','Envíos distintos','Producto restringido','Entrega parcial'],
      list:{t:'Divisiones',exp:true,cols:['Orden original','Suborden','Motivo','Artículos','Almacén','Método de envío','Autorización del vendedor','Aviso al cliente','Estado'],rows:[
        {c:['EC-10421','EC-10421-A','Inventario parcial','2 de 3','Hub Miami','Estándar','Autorizada','Enviado'],st:'ok',pill:'Lista'},
        {c:['EC-10421','EC-10421-B','Backorder','1 de 3','Hub Miami','Estándar','Autorizada','Enviado'],st:'warn',pill:'Esperando stock'},
        {c:['EC-10426','EC-10426-A','Almacenes distintos','3 de 4','Santo Domingo','Estándar','Autorizada','Enviado'],st:'ok',pill:'Enviada'},
        {c:['EC-10426','EC-10426-B','Producto restringido','1 de 4','Santo Domingo','Retenido','Pendiente','—'],st:'bad',pill:'Retenida'}]},
      form:{t:'Dividir orden',fields:[{l:'Orden',ph:'EC-10421',span:1},{l:'Motivo',ph:'Inventario parcial, almacenes distintos…',span:1},{l:'Líneas en suborden A',ph:'Seleccionar líneas',span:1},{l:'Líneas en suborden B',ph:'Seleccionar líneas',span:1},{l:'Autorización del vendedor',ph:'Obligatoria para envío parcial',span:2}],submit:'Crear división',ok:'División creada. Las subórdenes conservan la referencia a la orden original.'},
      panels:[{t:'Reglas',items:[{k:'Referencia',v:'Las subórdenes enlazan a la original'},{k:'Inventario',v:'Las reservas pasan a la suborden'},{k:'Envío',v:'Una etiqueta por suborden'},{k:'Costo',v:'Aplica el acuerdo con el vendedor'},{k:'Aviso',v:'El cliente conoce cada envío'}]}],
      note:'Una división nunca oculta la orden original: ambas referencias viajan juntas en el rastreo y la facturación.'
    },
    consolidate: {
      title:'Consolidación de órdenes', sub:'Combinar órdenes del mismo cliente y dirección, con validación antes del despacho.',
      filters:['Todas','Mismo cliente','Misma dirección','Mismo período','En espera de validación'],
      list:{t:'Candidatas a consolidación',exp:true,cols:['Grupo','Órdenes','Cliente','Dirección','Período','Compatibilidad','Permiso del vendedor','Ahorro estimado','Validación','Estado'],rows:[
        {c:['CG-0412','EC-10424 · EC-10425','J. Medina','Miami, FL','Mismo día','Compatible','Permitida','$ ——','Pendiente'],st:'warn',pill:'En espera de validación'},
        {c:['CG-0410','EC-10418 · EC-10419','P. Almonte','Santo Domingo','Mismo día','Vendedores distintos','No permitida','—','—'],st:'bad',pill:'No elegible'},
        {c:['CG-0407','EC-10402 · EC-10403','R. Salas','San Juan, PR','Mismo día','Compatible','Permitida','$ ——','Validada'],st:'ok',pill:'Consolidada'}]},
      panels:[{t:'Condiciones',items:[{k:'Cliente',v:'El mismo cliente'},{k:'Dirección',v:'Dirección de entrega idéntica'},{k:'Período',v:'Dentro de la misma ventana de despacho'},{k:'Productos',v:'Reglas de empaque compatibles'},{k:'Vendedor',v:'Consolidación permitida'},{k:'Costo',v:'La consolidación reduce el costo de envío'}]},
        {t:'Validación',items:[{k:'Requerida antes del despacho',v:'Sí'},{k:'Validada por',v:'Gerente de fulfillment'},{k:'Efecto',v:'Un paquete y una etiqueta'},{k:'Aviso al cliente',v:'Un solo número de rastreo'}]}],
      steps:{t:'Flujo de consolidación',items:['Candidatas detectadas','Compatibilidad verificada','Permiso del vendedor','Validada','Consolidada'],action:'Avanzar consolidación',ok:'Consolidación avanzada y registrada en el historial de la orden.'},
      note:'Nunca se consolidan órdenes de vendedores distintos; cada envío permanece atribuible a su vendedor.'
    },
    backorders: {
      title:'Backorders', sub:'Artículos pendientes con fecha estimada, alternativas y comunicación al cliente.',
      stats:[{k:'Backorders abiertos',v:'——',d:'Referencia'},{k:'Con fecha estimada',v:'——',d:'Referencia'},{k:'Más de 7 días',v:'——',d:'Requiere acción'},{k:'Liberados hoy',v:'——',d:'Referencia'}],
      filters:['Todos','Con fecha estimada','Sin fecha','Más de 7 días','Liberados','Cancelados'],
      list:{t:'Backorders',exp:true,cols:['Backorder','Orden','SKU','Variante','Cantidad','Cliente','Fecha estimada','Prioridad','Comunicación','Alternativas','Estado'],rows:[
        {c:['BO-2210','EC-10421-B','SKU-4102','—','——','M. Batista','2026-08-04','Alta','Enviada 07:20','SKU similar ofrecido'],st:'warn',pill:'Esperando stock'},
        {c:['BO-2208','EC-10419','SKU-2201','RD10','——','P. Almonte','2026-08-06','Normal','Enviada 2026-07-26','—'],st:'warn',pill:'Esperando stock'},
        {c:['BO-2204','EC-10398','SKU-3310','—','——','L. Ortega','—','Normal','Enviada 2026-07-25','Cancelación ofrecida'],st:'bad',pill:'Sin fecha'},
        {c:['BO-2199','EC-10390','SKU-1190','Paquete de 10','——','J. Medina','2026-07-27','Normal','Enviada 2026-07-24','—'],st:'ok',pill:'Liberado'}]},
      panels:[{t:'Manejo',items:[{k:'Fecha estimada',v:'De la orden de reabastecimiento'},{k:'Comunicación',v:'Automática al crear y al cambiar'},{k:'Alternativas',v:'SKU similar o envío parcial'},{k:'Sin fecha tras 7 días',v:'Se ofrece cancelación'},{k:'Liberación',v:'Automática al recibir el inventario'}]}],
      note:'Un backorder se libera automáticamente cuando el reabastecimiento se recibe y se confirma en el almacén.'
    },
    cancelled: {
      title:'Órdenes canceladas', sub:'Motivo, estado de preparación al cancelar, inventario liberado y reembolso.',
      stats:[{k:'Canceladas hoy',v:'——',d:'Referencia'},{k:'Canceladas tras picking',v:'——',d:'Referencia'},{k:'Reembolso pendiente',v:'——',d:'Requiere acción'},{k:'Etiquetas invalidadas',v:'——',d:'Referencia'}],
      filters:['Todas','Solicitud del cliente','Sin inventario','Pago fallido','Dirección inválida','Cancelación en la tienda'],
      list:{t:'Cancelaciones',exp:true,cols:['Orden','Tienda','Motivo','Momento','Estado de preparación','Inventario liberado','Etiqueta','Reembolso','Cliente notificado','Responsable','Estado'],rows:[
        {c:['EC-10402','Miami Retail','Solicitud del cliente','2026-07-25 10:12','Antes del picking','Sí','No generada','Emitido','Sí','Soporte'],st:'ok',pill:'Cerrada'},
        {c:['EC-10399','Caribe Store','Pago fallido','2026-07-25 08:40','Antes del picking','Sí','No generada','No aplica','Sí','Sistema'],st:'ok',pill:'Cerrada'},
        {c:['EC-10394','RD Import','Sin inventario','2026-07-24 16:20','Después del picking','Sí · devuelto a ubicación','Invalidada','Emitido','Sí','Fulfillment'],st:'ok',pill:'Cerrada'},
        {c:['EC-10388','Miami Retail','Dirección inválida','2026-07-24 09:05','Después del packing','Pendiente','Invalidada','Pendiente','Sí','Soporte'],st:'warn',pill:'Reembolso pendiente'}]},
      panels:[{t:'Efectos según el estado',items:[{k:'Antes del picking',v:'Reserva liberada · sin etiqueta'},{k:'Después del picking',v:'Artículos devueltos a sus ubicaciones'},{k:'Después del packing',v:'Se abre el paquete y se devuelven los artículos'},{k:'Después del despacho',v:'Se maneja como devolución'},{k:'Etiqueta',v:'Invalidada y rechazada al escanear'}]}],
      note:'Una cancelación después del packing exige abrir el paquete y escanear cada artículo de vuelta a su ubicación.'
    }
  };
})();
