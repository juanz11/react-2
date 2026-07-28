// Reservas, reabastecimiento, preparación, picking y packing (185–191) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.ec3 = {
    shell: { portal:'E-commerce · preparación', account:'TR3SLOG · Administración de fulfillment', signout:'Cerrar sesión', searchPh:'Escanear o buscar orden, SKU, ubicación o reserva',
      demo:'Cifras de referencia', section:{inventory:'Control de inventario',prep:'Preparación de pedidos'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{ecmgr:'Gerente de e-commerce',fmgr:'Gerente de fulfillment',selleradm:'Administrador de vendedores',selleruser:'Usuario vendedor',invctl:'Controlador de inventario',picker:'Preparador',packer:'Empacador',returns:'Especialista en devoluciones',finance:'Finanzas',support:'Soporte al cliente',opsadm:'Administrador de operaciones',sysadmin:'Administrador del sistema'} },
    nav: { reserves:'Reservas de inventario', replenish:'Reabastecimiento', alerts:'Alertas de inventario', queue:'Cola de preparación', pick:'Picking de e-commerce', pack:'Packing de órdenes', packrules:'Reglas de empaque' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste el almacén, el vendedor o el estado para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Los escaneos se guardan en el dispositivo y se sincronizan al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'La preparación está limitada a roles autorizados. Solicite acceso al gerente de fulfillment.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial', auditNote:'El historial de reservas y preparación es inmutable.',
      restricted:'Restringido a roles autorizados' },
    reserves: {
      title:'Reservas de inventario', sub:'Stock apartado para una orden sin descontarlo definitivamente hasta cumplir la política configurada.',
      stats:[{k:'Reservas activas',v:'——',d:'Referencia'},{k:'Expiran en 2 h',v:'——',d:'Requiere acción'},{k:'Liberadas hoy',v:'——',d:'Referencia'},{k:'Ventana de reserva',v:'—— h',d:'Configurable'}],
      filters:['Todas','Activas','Por expirar','Liberadas','Consumidas','Expiradas'],
      list:{t:'Reservas',exp:true,cols:['Reserva','Orden','SKU','Variante','Cantidad','Almacén','Creada','Expira','Motivo de liberación','Estado'],rows:[
        {c:['RSV-9021','EC-10421','SKU-2201','BL10','——','Hub Miami','07:16','19:16','—'],st:'ok',pill:'Activa'},
        {c:['RSV-9020','EC-10421','SKU-1190','Paquete de 10','——','Hub Miami','07:16','19:16','—'],st:'ok',pill:'Activa'},
        {c:['RSV-9018','EC-10418','SKU-2201','BL20','——','Hub Miami','06:40','18:40','—'],st:'info',pill:'Consumida en picking'},
        {c:['RSV-9012','EC-10409','SKU-3310','—','——','Santo Domingo','2026-07-26','—','Orden retenida · pago'],st:'warn',pill:'Liberada'},
        {c:['RSV-9005','EC-10398','SKU-4102','—','——','Hub Miami','2026-07-25','—','Ventana expirada'],st:'bad',pill:'Expirada'}]},
      toggles:{t:'Política de reserva',items:[
        {k:'Reservar al validar la orden',on:true},{k:'Descontar inventario al confirmar el picking',on:true},
        {k:'Descontar inventario al despachar en su lugar',on:false},{k:'Liberar automáticamente al expirar la ventana',on:true},
        {k:'Liberar cuando la orden se retiene o cancela',on:true},{k:'Permitir reservar stock aún no recibido',on:false}]},
      panels:[{t:'Qué significa cada estado',items:[{k:'Activa',v:'Stock no disponible para otras órdenes'},{k:'Consumida',v:'Descontada tras confirmar el picking'},{k:'Liberada',v:'Vuelve a disponible con motivo'},{k:'Expirada',v:'Ventana vencida · stock devuelto'},{k:'Historial',v:'Se conserva por reserva'}]}],
      note:'El inventario nunca se descuenta definitivamente al reservar: el descuento ocurre en picking o despacho según la política configurada.'
    },
    replenish: {
      title:'Reabastecimiento', sub:'Sugerencias de reorden por producto con proveedor y tiempo estimado.',
      stats:[{k:'Bajo punto de reorden',v:'——',d:'Requiere acción'},{k:'Órdenes sugeridas',v:'——',d:'Referencia'},{k:'Órdenes abiertas',v:'——',d:'Referencia'},{k:'Tiempo estimado promedio',v:'—— días',d:'Referencia'}],
      filters:['Todos','Bajo punto de reorden','Sin inventario','Con órdenes abiertas','Prioridad alta'],
      list:{t:'Reabastecimiento',exp:true,cols:['SKU','Variante','Vendedor','Inventario actual','Punto de reorden','Cantidad sugerida','Proveedor','Tiempo estimado','Órdenes abiertas','Prioridad','Responsable','Estado'],rows:[
        {c:['SKU-4102','—','Distribuidora Caribe','0','——','——','Metal DO','—— días','1','Alta','L. Rosario'],st:'bad',pill:'Sin inventario'},
        {c:['SKU-2201','RD10','Retail Miami LLC','0','——','——','Textil MX','—— días','—','Alta','L. Rosario'],st:'bad',pill:'Sin inventario'},
        {c:['SKU-2201','BL10','Retail Miami LLC','——','——','——','Textil MX','—— días','—','Media','L. Rosario'],st:'warn',pill:'Bajo punto de reorden'},
        {c:['SKU-3310','—','Importadora RD','——','——','——','Alimentos DO','—— días','1','Media','L. Rosario'],st:'warn',pill:'Bajo punto de reorden'},
        {c:['SKU-1190','Paquete de 10','Retail Miami LLC','——','——','—','—','—','—','Baja','—'],st:'ok',pill:'Suficiente'}]},
      form:{t:'Solicitud de reabastecimiento',fields:[{l:'SKU',ph:'SKU-4102',span:1},{l:'Cantidad',ph:'Sugerida o ajustada',span:1},{l:'Proveedor',ph:'Nombre del proveedor',span:1},{l:'Fecha estimada',ph:'AAAA-MM-DD',span:1},{l:'Prioridad',ph:'Alta, media, baja',span:1},{l:'Responsable',ph:'Persona a cargo',span:1},{l:'Nota al vendedor',ph:'Por qué se necesita el reabastecimiento',span:2}],submit:'Enviar solicitud',ok:'Solicitud enviada al vendedor y registrada en el historial.'},
      note:'Las cantidades de reabastecimiento son sugerencias basadas en la demanda reciente; el vendedor confirma qué envía al almacén.'
    },
    alerts: {
      title:'Alertas de inventario', sub:'Alertas operacionales con responsable y acción requerida.',
      stats:[{k:'Alertas abiertas',v:'——',d:'Requiere acción'},{k:'Críticas',v:'——',d:'Referencia'},{k:'Resueltas hoy',v:'——',d:'Referencia'},{k:'Resolución promedio',v:'—— h',d:'Referencia'}],
      filters:['Todas','Bajo inventario','Sin inventario','Sobreventa','Inmovilizado','Próximo a vencer','Dañado','Diferencia de sincronización','Negativo','Sin ubicación'],
      list:{t:'Alertas',exp:true,cols:['Alerta','Tipo','SKU','Vendedor','Almacén','Detección','Responsable','Acción requerida','Estado'],rows:[
        {c:['ALR-4412','Sobreventa','SKU-4102','Distribuidora Caribe','Hub Miami','07:16','Gerente de e-commerce','Retener orden · backorder o cancelar'],st:'bad',pill:'Crítica'},
        {c:['ALR-4410','Sin inventario','SKU-2201 · RD10','Retail Miami LLC','Hub Miami','06:50','Controlador de inventario','Despublicar variante · reabastecer'],st:'bad',pill:'Crítica'},
        {c:['ALR-4407','Diferencia de sincronización','SKU-2201 · BL20','Retail Miami LLC','Hub Miami','09:35','Controlador de inventario','Comparar tienda y almacén'],st:'warn',pill:'Abierta'},
        {c:['ALR-4403','Próximo a vencer','SKU-3310','Importadora RD','Santo Domingo','08:40','Controlador de inventario','Notificar al vendedor · priorizar despacho'],st:'warn',pill:'Abierta'},
        {c:['ALR-4398','Sin ubicación','SKU-5008','Distribuidora Caribe','Hub Miami','2026-07-26','Supervisor de almacén','Asignar una ubicación'],st:'warn',pill:'Abierta'},
        {c:['ALR-4390','Inmovilizado','SKU-1190','Retail Miami LLC','Hub Miami','2026-07-20','Administrador de vendedores','Revisar con el vendedor'],st:'info',pill:'En monitoreo'}]},
      panels:[{t:'Escalación',items:[{k:'Sobreventa',v:'Inmediata · gerente de e-commerce'},{k:'Inventario negativo',v:'Bloquea ventas · controlador de inventario'},{k:'Sin inventario',v:'Variante despublicada de la tienda'},{k:'Diferencia de sincronización',v:'Prevalece la cantidad del almacén'},{k:'Sin resolver en 24 h',v:'Gerente de fulfillment'}]}],
      note:'Una alerta se cierra solo cuando su acción requerida queda registrada; el historial de alertas permanece con el SKU.'
    },
    queue: {
      title:'Cola de preparación', sub:'Órdenes listas para preparar, ordenadas por prioridad y hora límite de despacho.',
      stats:[{k:'En cola',v:'——',d:'Referencia'},{k:'Dentro de SLA',v:'—— %',d:'Referencia'},{k:'En riesgo',v:'——',d:'Requiere acción'},{k:'Hora límite',v:'16:00',d:'Hora local'}],
      filters:['Todas','Prioridad alta','En riesgo','Un artículo','Varios artículos','Por almacén','Wave'],
      list:{t:'Cola',exp:true,cols:['Orden','Vendedor','Artículos','Unidades','Almacén','Método de picking','Prioridad','Hora límite','SLA','Responsable','Incidencias','Estado'],rows:[
        {c:['EC-10421','Distribuidora Caribe','3','——','Hub Miami','Por orden','Alta','16:00','—— h restantes','L. Rosario','1 backorder'],st:'warn',pill:'En riesgo'},
        {c:['EC-10424','Retail Miami LLC','1','——','Hub Miami','Wave','Normal','16:00','—— h restantes','—','—'],st:'ok',pill:'En cola'},
        {c:['EC-10425','Retail Miami LLC','2','——','Hub Miami','Wave','Normal','16:00','—— h restantes','—','—'],st:'ok',pill:'En cola'},
        {c:['EC-10426','Importadora RD','4','——','Santo Domingo','Por zona','Normal','15:00','—— h restantes','M. Peña','—'],st:'info',pill:'En picking'},
        {c:['EC-10419','Textiles Santiago','1','——','Santo Domingo','Por orden','Baja','15:00','Vencida','—','—'],st:'bad',pill:'Vencida'}]},
      panels:[{t:'Reglas de la cola',items:[{k:'Orden',v:'Prioridad y luego hora límite'},{k:'Waves',v:'Órdenes de un artículo agrupadas'},{k:'Backorder',v:'La orden espera o se divide'},{k:'En riesgo',v:'Menos de 2 h para la hora límite'},{k:'Vencida',v:'Se escala al gerente de fulfillment'}]}],
      note:'Una orden con backorder sin resolver no se libera a picking salvo que se divida o el vendedor autorice envío parcial.'
    },
    pick: {
      title:'Picking de e-commerce', sub:'Picking a nivel de variante con confirmación por escaneo y manejo de diferencias.',
      stats:[{k:'Líneas por preparar',v:'——',d:'Referencia'},{k:'Preparadas',v:'——',d:'Referencia'},{k:'No localizadas',v:'——',d:'Requiere acción'},{k:'Picks por hora',v:'——',d:'Referencia'}],
      filters:['Todas','Por orden','Por wave','Por zona','Con diferencias'],
      scan:{t:'Confirmar pick por escaneo',hint:'Escanee la ubicación y luego el código de la variante',ph:'Escanee ubicación o código',action:'Confirmar escaneo',ok:'Pick confirmado',okLabel:'Confirmado',failLabel:'Variante incorrecta',empty:'Escanee primero la ubicación.',now:'ahora',
        recent:[{code:'A-01-03 → 8412-1',at:'09:22',ok:true},{code:'B-04-14 → 8402-1',at:'09:21',ok:true},{code:'C-02-07 → 8422-1',at:'09:19',ok:false}]},
      list:{t:'Lista de picking · EC-10421',exp:true,cols:['Línea','SKU','Variante','Ubicación','Solicitado','Preparado','Diferencia','Sustitución','Preparador','Inicio','Fin','Estado'],rows:[
        {c:['1','SKU-2201','BL10','A-01-03','——','——','—','—','L. Rosario','09:20','09:22'],st:'ok',pill:'Preparada'},
        {c:['2','SKU-1190','Paquete de 10','B-04-14','——','——','—','—','L. Rosario','09:20','09:21'],st:'ok',pill:'Preparada'},
        {c:['3','SKU-4102','—','C-02-07','——','0','—— faltantes','No autorizada','L. Rosario','09:19','—'],st:'bad',pill:'No localizada'}]},
      panels:[{t:'Ruta interna',items:[{k:'Orden',v:'A → B → C'},{k:'Motivo',v:'Ruta más corta entre las zonas asignadas'},{k:'Tiempo estimado',v:'—— min'},{k:'Anulación',v:'Permitida · registrada'}]},
        {t:'Diferencias',items:[{k:'No localizada',v:'Abre una alerta de inventario'},{k:'Sustitución',v:'Solo con autorización del vendedor'},{k:'Pick parcial',v:'La orden se divide o espera'},{k:'Reconteo',v:'Se solicita en la ubicación'}]}],
      steps:{t:'Flujo de picking',items:['Asignada','En proceso','Preparada','Diferencias revisadas','Enviada a packing'],action:'Avanzar picking',ok:'Picking avanzado y registrado en el historial de la orden.'},
      note:'El escaneo valida el código de la variante, no solo el producto, para que no se prepare un artículo parecido por error.'
    },
    pack: {
      title:'Packing de órdenes', sub:'Confirmación de artículos, empaque por reglas, peso final y etiqueta de envío.',
      scan:{t:'Confirmar artículos por escaneo',hint:'Escanee cada artículo antes de cerrar el paquete',ph:'Escanee código',action:'Confirmar artículo',ok:'Artículo confirmado',okLabel:'Confirmado',failLabel:'No está en la orden',empty:'Escanee primero un artículo.',now:'ahora',
        recent:[{code:'8412-1',at:'09:31',ok:true},{code:'8402-1',at:'09:30',ok:true},{code:'8419-1',at:'09:29',ok:false}]},
      form:{t:'Packing · EC-10424',fields:[{l:'Empaque',ph:'Sugerido por reglas · caja M',span:1},{l:'Material de protección',ph:'Burbuja, esquineros…',span:1},{l:'Peso final',ph:'—— lbs',span:1},{l:'Dimensiones finales',ph:'L × A × H',span:1},{l:'Documentos incluidos',ph:'Factura, lista de empaque, inserción del vendedor',span:1},{l:'Fotografías',ph:'2 fotos adjuntas',span:1},{l:'Empacador',ph:'Nombre',span:2}],submit:'Confirmar packing',ok:'Packing confirmado. La etiqueta de envío está lista para imprimir.'},
      list:{t:'Órdenes en packing',exp:true,cols:['Orden','Vendedor','Artículos','Paquetes','Empaque','Peso final','Etiqueta','Diferencias','Empacador','Estado'],rows:[
        {c:['EC-10424','Retail Miami LLC','1','1','Caja S','—— lbs','Pendiente','—','M. Rivas'],st:'info',pill:'En proceso'},
        {c:['EC-10418','Retail Miami LLC','2','1','Caja M','—— lbs','Impresa','—','M. Rivas'],st:'ok',pill:'Lista'},
        {c:['EC-10426','Importadora RD','4','2','Caja L + caja M','—— lbs','Impresa','—','J. Peña'],st:'ok',pill:'Lista'},
        {c:['EC-10421','Distribuidora Caribe','2 de 3','1','Caja M','—— lbs','Bloqueada','1 línea faltante','M. Rivas'],st:'warn',pill:'Bloqueada por diferencia'}]},
      panels:[{t:'Verificaciones finales',items:[{k:'Artículos escaneados',v:'Deben coincidir con la orden'},{k:'Empaque',v:'Sugerido por las reglas de empaque'},{k:'Peso',v:'Capturado desde la balanza'},{k:'Documentos',v:'Según canal y destino'},{k:'Inserción del vendedor',v:'Si está configurada'}]},
        {t:'Diferencias',items:[{k:'Orden EC-10421',v:'1 línea faltante · SKU-4102'},{k:'Efecto',v:'Despacho bloqueado'},{k:'Aprobación',v:'Gerente de fulfillment'},{k:'Aviso al cliente',v:'Obligatorio antes de enviar'}]}],
      steps:{t:'Flujo de packing',items:['Artículos recibidos','Confirmados por escaneo','Empacado','Etiqueta impresa','Listo para despacho'],action:'Avanzar packing',ok:'Packing avanzado y registrado en el historial de la orden.'},
      note:'Una orden con diferencias no puede despacharse sin aprobación y aviso al cliente y al vendedor.'
    },
    packrules: {
      title:'Reglas de empaque', sub:'Selección de caja, protección y empaque específico por vendedor.',
      filters:['Todas','Por caja','Por tipo de producto','Por vendedor','Empaque de marca'],
      list:{t:'Reglas',exp:true,cols:['Regla','Aplica a','Condición','Caja','Peso máximo','Dimensiones','Protección','Incompatible con','Prioridad','Estado'],rows:[
        {c:['Paquete pequeño','Todos los vendedores','Menos de 5 lbs','Caja S','5 lbs','—— in','Burbuja','—','1'],st:'ok',pill:'Activa'},
        {c:['Paquete estándar','Todos los vendedores','5 – 20 lbs','Caja M','20 lbs','—— in','Burbuja','—','2'],st:'ok',pill:'Activa'},
        {c:['Paquete grande','Todos los vendedores','Más de 20 lbs','Caja L','50 lbs','—— in','Esquineros','—','3'],st:'ok',pill:'Activa'},
        {c:['Frágil','Todos los vendedores','Marcado como frágil','Caja M','20 lbs','—— in','Doble burbuja · etiqueta frágil','Artículos pesados','1'],st:'ok',pill:'Activa'},
        {c:['Alto valor','Todos los vendedores','Sobre $ ——','Caja M','20 lbs','—— in','Sellada · opaca','—','1'],st:'ok',pill:'Activa'},
        {c:['Alimentos y químicos','Todos los vendedores','Ambos presentes','Paquetes separados','—','—','Bolsa sellada','Entre sí','1'],st:'ok',pill:'Activa'},
        {c:['Empaque de marca · Caribe Store','Distribuidora Caribe','Todas las órdenes','Caja de marca','20 lbs','—— in','Papel de marca','—','1'],st:'warn',pill:'En espera de materiales'}]},
      toggles:{t:'Comportamiento',items:[
        {k:'Sugerir la caja automáticamente',on:true},{k:'Permitir al empacador cambiar la caja con motivo',on:true},
        {k:'Dividir paquetes cuando hay artículos incompatibles',on:true},{k:'Incluir inserciones promocionales cuando estén configuradas',on:true},
        {k:'Exigir fotografías en órdenes de alto valor',on:true}]},
      note:'Las reglas sugieren el empaque y dividen paquetes cuando los artículos son incompatibles; el empacador puede anular con motivo registrado.'
    }
  };
})();
