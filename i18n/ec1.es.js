// Integraciones de tiendas y órdenes (171–177) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.ec1 = {
    shell: { portal:'E-commerce · órdenes', account:'TR3SLOG · Administración de fulfillment', signout:'Cerrar sesión', searchPh:'Buscar orden, tienda, SKU o cliente',
      demo:'Cifras de referencia', section:{integrations:'Tiendas y sincronización',orders:'Órdenes'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{ecmgr:'Gerente de e-commerce',fmgr:'Gerente de fulfillment',selleradm:'Administrador de vendedores',selleruser:'Usuario vendedor',invctl:'Controlador de inventario',picker:'Preparador',packer:'Empacador',returns:'Especialista en devoluciones',finance:'Finanzas',support:'Soporte al cliente',opsadm:'Administrador de operaciones',sysadmin:'Administrador del sistema'} },
    nav: { ecdash:'Panel de fulfillment', stores:'Integraciones de tiendas', cfg:'Configuración de integración', sync:'Sincronización de órdenes', inbox:'Bandeja unificada', order:'Detalle de orden', validate:'Validación de órdenes' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste la tienda, el canal o la fecha para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Los escaneos y cambios se guardan y se sincronizan al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Este módulo está limitado a roles autorizados. Solicite acceso al administrador de operaciones.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial', auditNote:'El historial de órdenes y sincronización es inmutable.',
      restricted:'Restringido a roles autorizados' },
    ecdash: {
      title:'Panel de e-commerce y fulfillment', sub:'Flujo de órdenes por tienda, vendedor y almacén.',
      stats:[{k:'Órdenes recibidas hoy',v:'——',d:'Referencia'},{k:'Pendientes',v:'——',d:'Referencia'},{k:'En preparación',v:'——',d:'Referencia'},{k:'Listas para despacho',v:'——',d:'Referencia'},{k:'Enviadas',v:'——',d:'Referencia'},{k:'Con incidencias',v:'——',d:'Requiere acción'}],
      filters:['Todas las tiendas','Shopify','WooCommerce','API personalizada','Hub Miami','Hoy','Esta semana'],
      stores:{t:'Rendimiento por tienda',exp:true,cols:['Tienda','Canal','Vendedor','Órdenes','En preparación','Enviadas','Devueltas','Fulfillment promedio','Estado'],rows:[
        {c:['Caribe Store','Shopify','Distribuidora Caribe','——','——','——','——','—— h'],st:'ok',pill:'Conectada'},
        {c:['Miami Retail','WooCommerce','Retail Miami LLC','——','——','——','——','—— h'],st:'ok',pill:'Conectada'},
        {c:['RD Import','API personalizada','Importadora RD','——','——','——','——','—— h'],st:'warn',pill:'Errores de sincronización'},
        {c:['Santiago Textil','API personalizada','Textiles Santiago','——','——','——','——','—— h'],st:'ok',pill:'Conectada'}]},
      inv:{t:'Alertas de inventario',cols:['SKU','Vendedor','Disponible','Reservado','Punto de reorden','Alerta'],rows:[
        {c:['SKU-2201','Retail Miami LLC','——','——','——'],st:'warn',pill:'Bajo inventario'},
        {c:['SKU-4102','Distribuidora Caribe','0','——','——'],st:'bad',pill:'Sin inventario'},
        {c:['SKU-3310','Importadora RD','——','——','——'],st:'warn',pill:'Próximo a vencer'},
        {c:['SKU-5008','Distribuidora Caribe','——','——','——'],st:'info',pill:'Retenido'}]},
      note:'Las cifras son de referencia hasta que cada integración de tienda esté autorizada y sincronizando.'
    },
    stores: {
      title:'Centro de integraciones de tiendas', sub:'Solo se muestran como conectadas las integraciones implementadas y funcionales.',
      filters:['Todas','Conectadas','Con errores','No implementadas'],
      list:{t:'Integraciones',exp:true,cols:['Plataforma','Tienda','Vendedor','Conexión','Última sincronización','Errores','Órdenes importadas','Productos sincronizados','Inventario sincronizado','Estado'],rows:[
        {c:['Shopify','Caribe Store','Distribuidora Caribe','2026-03-12','2026-07-27 09:40','0','——','——','——'],st:'ok',pill:'Conectada'},
        {c:['WooCommerce','Miami Retail','Retail Miami LLC','2026-04-02','2026-07-27 09:38','0','——','——','——'],st:'ok',pill:'Conectada'},
        {c:['API personalizada','RD Import','Importadora RD','2026-05-20','2026-07-27 08:10','3','——','——','——'],st:'warn',pill:'Errores de sincronización'},
        {c:['Amazon','—','—','—','—','—','—','—','—'],st:'neutral',pill:'No implementada'},
        {c:['eBay','—','—','—','—','—','—','—','—'],st:'neutral',pill:'No implementada'},
        {c:['Etsy','—','—','—','—','—','—','—','—'],st:'neutral',pill:'No implementada'},
        {c:['Walmart Marketplace','—','—','—','—','—','—','—','—'],st:'neutral',pill:'No implementada'}]},
      panels:[{t:'Qué significa cada estado',items:[{k:'Conectada',v:'Credenciales válidas y sincronizando'},{k:'Errores de sincronización',v:'Conectada con operaciones fallidas'},{k:'No implementada',v:'Aún no existe integración'},{k:'Desconectar',v:'Detiene importaciones · se conserva el historial'}]}],
      note:'Amazon, eBay, Etsy y Walmart figuran como no implementadas: nunca se muestran activas hasta que la integración exista y funcione.'
    },
    cfg: {
      title:'Configuración de integración · Caribe Store', sub:'Credenciales, almacén asignado y reglas de importación por tienda.',
      form:{t:'Conexión',fields:[{l:'Nombre de la tienda',ph:'Caribe Store',span:1},{l:'Plataforma',ph:'Shopify',span:1},{l:'URL o dominio',ph:'tienda.ejemplo.com',span:2},{l:'Credenciales de API',ph:'Se guardan cifradas · nunca se muestran',span:2},{l:'Ambiente',ph:'Producción o sandbox',span:1},{l:'Moneda',ph:'USD',span:1},{l:'Idioma',ph:'Español',span:1},{l:'Almacén asignado',ph:'Hub Miami',span:1}],submit:'Guardar y probar conexión',ok:'Configuración guardada. Prueba de conexión ejecutada en el ambiente configurado.'},
      toggles:{t:'Reglas de importación',items:[
        {k:'Importar solo órdenes pagadas',on:true},{k:'Importar órdenes con pago pendiente',on:false},
        {k:'Importar cancelaciones',on:true},{k:'Importar devoluciones',on:true},
        {k:'Sincronizar inventario hacia la tienda',on:true},{k:'Sincronizar estado de envío y tracking',on:true},
        {k:'Preparar SKU desconocidos automáticamente',on:false}]},
      panels:[{t:'Mapeo de estados',items:[{k:'Tienda · pagada',v:'TR3SLOG · validada'},{k:'Tienda · preparada',v:'TR3SLOG · enviada'},{k:'Tienda · cancelada',v:'TR3SLOG · cancelada'},{k:'Tienda · reembolsada',v:'TR3SLOG · reembolsada'},{k:'Sin mapeo',v:'Pasa a revisión manual'}]},
        {t:'Impuestos y envío',items:[{k:'Impuestos',v:'Se toman de la tienda'},{k:'Costo de envío',v:'Se toma de la tienda'},{k:'Método de fulfillment',v:'Pick & pack en almacén'},{k:'Prueba de conexión',v:'Última 2026-07-27 09:40'}]}],
      note:'Las credenciales se almacenan cifradas y no se vuelven a mostrar después de guardarlas.'
    },
    sync: {
      title:'Sincronización de órdenes', sub:'Sincronización automática, programada y por webhook, con prevención de duplicados y reintentos.',
      stats:[{k:'Sincronizadas hoy',v:'——',d:'Referencia'},{k:'Duplicados bloqueados',v:'——',d:'Referencia'},{k:'Con errores',v:'——',d:'Requiere revisión'},{k:'En revisión manual',v:'——',d:'Referencia'}],
      filters:['Todas','Pendiente','Sincronizando','Importada','Duplicada','Con error','Requiere revisión'],
      list:{t:'Registro de sincronización',exp:true,cols:['Ejecución','Tienda','Método','Inicio','Órdenes leídas','Importadas','Duplicadas','Errores','Reintentos','Estado'],rows:[
        {c:['SYN-8812','Caribe Store','Webhook','09:40','——','——','——','0','0'],st:'ok',pill:'Importada'},
        {c:['SYN-8810','Miami Retail','Programada','09:30','——','——','——','0','0'],st:'ok',pill:'Importada'},
        {c:['SYN-8807','RD Import','Manual','08:10','——','——','——','3','2'],st:'bad',pill:'Con error'},
        {c:['SYN-8802','Caribe Store','Webhook','07:55','——','——','1','0','0'],st:'warn',pill:'Duplicado bloqueado'}]},
      panels:[{t:'Prevención de duplicados',items:[{k:'Clave',v:'Tienda + número externo de orden'},{k:'Webhook repetido',v:'Se ignora y se registra'},{k:'Reimportación manual',v:'Bloqueada si ya existe'},{k:'Resultado',v:'Una orden por orden externa'}]},
        {t:'Errores y reintentos',items:[{k:'Reintentos',v:'3 intentos con espera progresiva'},{k:'Error persistente',v:'Pasa a revisión manual'},{k:'SKU desconocido',v:'Orden retenida'},{k:'Notificación',v:'Gerente de e-commerce'}]}],
      steps:{t:'Flujo de sincronización',items:['Pendiente','Sincronizando','Importada','Validada','Disponible para fulfillment'],action:'Ejecutar sincronización',ok:'Sincronización ejecutada y registrada en el historial.'},
      note:'Una sincronización fallida nunca crea órdenes parciales: la orden se importa completa o pasa a revisión.'
    },
    inbox: {
      title:'Bandeja unificada de órdenes', sub:'Todos los canales en una cola, con datos separados por vendedor.',
      stats:[{k:'Órdenes en cola',v:'——',d:'Referencia'},{k:'Por validar',v:'——',d:'Referencia'},{k:'Prioridad alta',v:'——',d:'Referencia'},{k:'Con incidencias',v:'——',d:'Requiere acción'}],
      filters:['Todos los canales','Shopify','WooCommerce','API personalizada','Por validar','En preparación','Enviadas','Con incidencia'],
      list:{t:'Órdenes',exp:true,cols:['Orden','Canal','Tienda','Vendedor','Cliente','Fecha','Total','Moneda','Pago','Fulfillment','Envío','Almacén','Prioridad','Incidencias','Estado'],rows:[
        {c:['EC-10421','Shopify','Caribe Store','Distribuidora Caribe','M. Batista','2026-07-27','$ ——','USD','Pagada','En preparación','—','Hub Miami','Alta','—'],st:'info',pill:'En preparación'},
        {c:['EC-10418','WooCommerce','Miami Retail','Retail Miami LLC','J. Medina','2026-07-27','$ ——','USD','Pagada','Lista','Etiqueta impresa','Hub Miami','Normal','—'],st:'ok',pill:'Lista para despacho'},
        {c:['EC-10415','API personalizada','RD Import','Importadora RD','L. Ortega','2026-07-26','$ ——','USD','Pendiente','Retenida','—','Santo Domingo','Normal','Pago'],st:'warn',pill:'Retenida'},
        {c:['EC-10410','Shopify','Caribe Store','Distribuidora Caribe','R. Salas','2026-07-26','$ ——','USD','Pagada','Enviada','En tránsito','Hub Miami','Normal','—'],st:'ok',pill:'Enviada'},
        {c:['EC-10402','WooCommerce','Miami Retail','Retail Miami LLC','P. Almonte','2026-07-25','$ ——','USD','Reembolsada','Cancelada','—','Hub Miami','Baja','Cancelada'],st:'neutral',pill:'Cancelada'}]},
      note:'Un usuario vendedor solo ve las órdenes de sus propias tiendas; el almacén ve las órdenes asignadas a su instalación.'
    },
    order: {
      title:'Orden EC-10421 · Caribe Store', sub:'Cliente, productos, totales e historial completo de eventos.',
      panels:[{t:'Cliente y direcciones',items:[{k:'Cliente',v:'M. Batista'},{k:'Contacto',v:'Registrado'},{k:'Dirección de facturación',v:'Santo Domingo, DO'},{k:'Dirección de entrega',v:'Santo Domingo, DO'},{k:'Método de entrega',v:'Estándar · 2–3 días'}]},
        {t:'Totales',items:[{k:'Subtotal',v:'$ ——'},{k:'Descuento',v:'$ ——'},{k:'Impuestos',v:'$ ——'},{k:'Envío',v:'$ ——'},{k:'Total',v:'$ ——'},{k:'Estado de pago',v:'Pagada'}]},
        {t:'Estado',items:[{k:'Fulfillment',v:'En preparación'},{k:'Almacén',v:'Hub Miami'},{k:'Envío',v:'Etiqueta pendiente'},{k:'SLA',v:'Despachar antes de 16:00'},{k:'Prioridad',v:'Alta'}]}],
      items:{t:'Productos',exp:true,cols:['SKU','Producto','Variante','Cantidad','Precio','Descuento','Impuestos','Total de línea','Disponibilidad'],rows:[
        {c:['SKU-2201','Rollo de tela de algodón','Azul · 10 m','——','$ ——','$ ——','$ ——','$ ——'],st:'ok',pill:'Disponible'},
        {c:['SKU-4102','Repuestos de aluminio','—','——','$ ——','$ ——','$ ——','$ ——'],st:'bad',pill:'Sin inventario'},
        {c:['SKU-1190','Material promocional','Paquete de 10','——','$ ——','$ ——','$ ——','$ ——'],st:'ok',pill:'Disponible'}]},
      timeline:{t:'Historial de la orden',items:[
        {t:'Orden recibida',d:'2026-07-27 07:12 · webhook de Shopify'},
        {t:'Pago confirmado',d:'2026-07-27 07:12 · tienda'},
        {t:'Validada',d:'2026-07-27 07:15 · reglas automáticas'},
        {t:'Inventario reservado',d:'2026-07-27 07:16 · 2 de 3 líneas'},
        {t:'Backorder creado',d:'2026-07-27 07:16 · SKU-4102'},
        {t:'Picking asignado',d:'2026-07-27 08:40 · L. Rosario'}]},
      form:{t:'Nota interna',fields:[{l:'Nota',ph:'Visible solo para el equipo de fulfillment',span:2}],submit:'Guardar nota',ok:'Nota interna guardada en el historial de la orden.'},
      note:'Los documentos, facturas y etiquetas se adjuntan a la orden y permanecen en su historial inmutable.'
    },
    validate: {
      title:'Validación de órdenes', sub:'Verificaciones automáticas con resultado claro y motivo en cada retención.',
      filters:['Todas','Aprobadas','Requieren revisión','Retenidas','Rechazadas','Pendientes de información'],
      list:{t:'Resultados de validación',exp:true,cols:['Orden','Tienda','Dirección','Disponibilidad','Pago','SKU','Restricciones','País','Método de entrega','Resultado'],rows:[
        {c:['EC-10421','Caribe Store','Válida','Parcial','Pagada','Conocido','—','Permitido','Disponible'],st:'warn',pill:'Requiere revisión'},
        {c:['EC-10418','Miami Retail','Válida','Completa','Pagada','Conocido','—','Permitido','Disponible'],st:'ok',pill:'Aprobada'},
        {c:['EC-10415','RD Import','Válida','Completa','Pendiente','Conocido','—','Permitido','Disponible'],st:'warn',pill:'Retenida · pago'},
        {c:['EC-10409','Caribe Store','Incompleta','Completa','Pagada','Conocido','—','Permitido','Disponible'],st:'warn',pill:'Pendiente de información'},
        {c:['EC-10405','RD Import','Válida','Completa','Pagada','Desconocido','Producto restringido','Permitido','Disponible'],st:'bad',pill:'Rechazada'}]},
      toggles:{t:'Verificaciones automáticas',items:[
        {k:'Validar dirección de entrega',on:true},{k:'Exigir pago confirmado',on:true},
        {k:'Verificar disponibilidad de inventario',on:true},{k:'Bloquear SKU desconocidos',on:true},
        {k:'Verificar restricciones del producto por país',on:true},{k:'Aprobar automáticamente órdenes de alto valor',on:false}]},
      panels:[{t:'Efecto del resultado',items:[{k:'Aprobada',v:'Reserva inventario y entra a la cola'},{k:'Requiere revisión',v:'Espera decisión humana'},{k:'Retenida',v:'Sin reserva hasta liberar'},{k:'Rechazada',v:'Motivo enviado a la tienda'},{k:'Pendiente de información',v:'Se contacta al cliente'}]}],
      note:'La validación señala riesgos e inconsistencias para revisión; nunca acusa de fraude a un cliente.'
    }
  };
})();
