// Vendedores, catálogo e inventario (178–184) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.ec2 = {
    shell: { portal:'E-commerce · vendedores', account:'TR3SLOG · Administración de fulfillment', signout:'Cerrar sesión', searchPh:'Buscar vendedor, SKU, variante o tienda',
      demo:'Cifras de referencia', section:{sellers:'Vendedores',catalog:'Catálogo e inventario'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{ecmgr:'Gerente de e-commerce',fmgr:'Gerente de fulfillment',selleradm:'Administrador de vendedores',selleruser:'Usuario vendedor',invctl:'Controlador de inventario',picker:'Preparador',packer:'Empacador',returns:'Especialista en devoluciones',finance:'Finanzas',support:'Soporte al cliente',opsadm:'Administrador de operaciones',sysadmin:'Administrador del sistema'} },
    nav: { sellers:'Gestión de vendedores', onboard:'Onboarding de vendedores', portal:'Portal del vendedor', catalog:'Catálogo de productos', variants:'Variantes y atributos', sinv:'Inventario de vendedores', isync:'Sincronización de inventario' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste el vendedor, la tienda o el estado para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Los cambios se guardan y se sincronizan al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Los datos de vendedores están limitados a roles autorizados. Solicite acceso al administrador de operaciones.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial', auditNote:'Los cambios de vendedores y catálogo conservan un historial inmutable.',
      restricted:'Restringido a roles autorizados' },
    sellers: {
      title:'Gestión de vendedores', sub:'Perfiles con tiendas, almacenes, facturación y estado de cumplimiento.',
      stats:[{k:'Vendedores activos',v:'——',d:'Referencia'},{k:'Pendientes de revisión',v:'——',d:'Referencia'},{k:'Suspendidos',v:'——',d:'Requiere acción'},{k:'Órdenes del mes',v:'——',d:'Referencia'}],
      filters:['Todos','Borrador','Pendiente de revisión','Activo','Suspendido','Inactivo','Rechazado'],
      list:{t:'Vendedores',exp:true,cols:['Vendedor','Nombre comercial','ID fiscal','Tiendas','Almacenes','SKU','Órdenes (mes)','Facturación','Comisión','Cumplimiento','Estado'],rows:[
        {c:['Distribuidora Caribe','Caribe Store','Registrado','1','Hub Miami','——','——','Mensual','—— %','Completo'],st:'ok',pill:'Activo'},
        {c:['Retail Miami LLC','Miami Retail','Registrado','1','Hub Miami','——','——','Mensual','—— %','Completo'],st:'ok',pill:'Activo'},
        {c:['Importadora RD','RD Import','Registrado','1','Santo Domingo','——','——','Mensual','—— %','Faltan documentos'],st:'warn',pill:'Pendiente de revisión'},
        {c:['Textiles Santiago','Santiago Textil','Registrado','1','Santo Domingo','——','——','Mensual','—— %','Completo'],st:'ok',pill:'Activo'},
        {c:['Nuevo Vendedor','—','Pendiente','0','—','0','0','—','—','Sin iniciar'],st:'neutral',pill:'Borrador'}]},
      panels:[{t:'Perfil · Distribuidora Caribe',items:[{k:'Razón social',v:'Distribuidora Caribe SRL'},{k:'Contactos',v:'Comercial · operaciones · facturación'},{k:'Tiendas',v:'Caribe Store · Shopify'},{k:'Almacenes',v:'Hub Miami'},{k:'Documentos',v:'4 de 5 en expediente'},{k:'Estado',v:'Activo'}]}],
      note:'Un vendedor solo puede activarse con documentos completos y revisión de cumplimiento aprobada.'
    },
    onboard: {
      title:'Onboarding de vendedor · Nuevo Vendedor', sub:'Registro, documentos y aprobaciones antes de la activación.',
      steps:{t:'Flujo de onboarding',items:['Registro','Documentos recibidos','Revisión de cumplimiento','Catálogo cargado','Activado'],action:'Avanzar etapa',ok:'Etapa avanzada y registrada en el historial de auditoría.'},
      form:{t:'Registro del negocio',fields:[{l:'Razón social',ph:'Nombre legal de la empresa',span:1},{l:'Nombre comercial',ph:'Nombre visible al cliente',span:1},{l:'Información fiscal',ph:'ID fiscal y jurisdicción',span:2},{l:'Identidad del representante',ph:'Nombre y documento de identidad',span:2},{l:'Información bancaria',ph:'Cuenta para liquidaciones · se verifica por separado',span:2},{l:'Tiendas a integrar',ph:'Shopify, WooCommerce, API personalizada',span:1},{l:'Inventario inicial',ph:'Unidades a recibir en el almacén',span:1}],submit:'Guardar registro',ok:'Registro guardado. Se requiere revisión de cumplimiento antes de activar.'},
      docs:{t:'Documentos y políticas',exp:true,cols:['Elemento','Tipo','Recibido','Revisor','Estado'],rows:[
        {c:['Acta constitutiva','Documento','2026-07-24','Cumplimiento'],st:'ok',pill:'Recibido'},
        {c:['Registro fiscal','Documento','2026-07-24','Cumplimiento'],st:'ok',pill:'Recibido'},
        {c:['Identificación del representante','Documento','—','Cumplimiento'],st:'bad',pill:'Faltante'},
        {c:['Carta bancaria','Documento','—','Finanzas'],st:'bad',pill:'Faltante'},
        {c:['Términos de fulfillment','Política','2026-07-25','Legal'],st:'ok',pill:'Aceptada'},
        {c:['Política de devoluciones','Política','2026-07-25','Legal'],st:'ok',pill:'Aceptada'}]},
      panels:[{t:'Activación',items:[{k:'Aprobación de cumplimiento',v:'Pendiente'},{k:'Verificación bancaria',v:'Pendiente'},{k:'Catálogo',v:'Sin cargar'},{k:'Activación',v:'Bloqueada hasta completar aprobaciones'},{k:'Revisor',v:'C. Herrera'}]}],
      note:'No se conecta ninguna integración ni se recibe inventario hasta que el vendedor esté activado.'
    },
    portal: {
      title:'Portal del vendedor · Caribe Store', sub:'Lo que ve el vendedor: sus propias órdenes, productos, inventario y liquidaciones.',
      stats:[{k:'Órdenes de hoy',v:'——',d:'Referencia'},{k:'En preparación',v:'——',d:'Referencia'},{k:'Enviadas',v:'——',d:'Referencia'},{k:'Devoluciones',v:'——',d:'Referencia'},{k:'Inventario disponible',v:'——',d:'Referencia'},{k:'Balance',v:'$ ——',d:'Referencia'}],
      orders:{t:'Órdenes recientes',cols:['Orden','Cliente','Fecha','Total','Fulfillment','Envío'],rows:[
        {c:['EC-10421','M. Batista','2026-07-27','$ ——','En preparación'],st:'info',pill:'Etiqueta pendiente'},
        {c:['EC-10410','R. Salas','2026-07-26','$ ——','Enviada'],st:'ok',pill:'En tránsito'},
        {c:['EC-10398','L. Ortega','2026-07-25','$ ——','Entregada'],st:'ok',pill:'Cerrada'},
        {c:['EC-10390','J. Medina','2026-07-24','$ ——','Devuelta'],st:'warn',pill:'RMA abierta'}]},
      panels:[{t:'Secciones disponibles para el vendedor',items:[{k:'Órdenes',v:'Solo sus tiendas'},{k:'Productos',v:'Su propio catálogo'},{k:'Inventario',v:'Su stock en cada almacén'},{k:'Devoluciones',v:'Sus propias RMA'},{k:'Facturación',v:'Sus tarifas y liquidaciones'},{k:'Soporte',v:'Tickets con TR3SLOG'}]},
        {t:'Separación de datos',items:[{k:'Otros vendedores',v:'No visibles'},{k:'Datos del cliente',v:'Limitados a sus propias órdenes'},{k:'Almacén',v:'Solo su propio stock'},{k:'Exportación',v:'Solo sus datos'}]}],
      note:'Cada vendedor ve únicamente sus propios datos; ninguna consulta puede cruzar a los registros de otro vendedor.'
    },
    catalog: {
      title:'Catálogo de productos', sub:'Datos maestros de producto por vendedor y canal de venta.',
      filters:['Todos','Activos','Inactivos','Manejo especial','Restringidos','Sin ubicación'],
      list:{t:'Productos',exp:true,cols:['SKU','Producto','Categoría','Variantes','Peso','Dimensiones','Precio','Costo','Valor declarado','Código de barras','Vendedor','Canal','Estado'],rows:[
        {c:['SKU-2201','Rollo de tela de algodón','Textiles','3','—— lbs','—— in','$ ——','$ ——','$ ——','8412—','Retail Miami LLC','Shopify'],st:'ok',pill:'Activo'},
        {c:['SKU-3310','Alimento empacado','Alimentos','2','—— lbs','—— in','$ ——','$ ——','$ ——','8419—','Importadora RD','API personalizada'],st:'ok',pill:'Activo'},
        {c:['SKU-4102','Repuestos de aluminio','Industrial','1','—— lbs','—— in','$ ——','$ ——','$ ——','8422—','Distribuidora Caribe','Shopify'],st:'ok',pill:'Activo'},
        {c:['SKU-5008','Baterías de litio','Electrónica','1','—— lbs','—— in','$ ——','$ ——','$ ——','8431—','Distribuidora Caribe','Shopify'],st:'warn',pill:'Restringido'},
        {c:['SKU-1190','Material promocional','Marketing','1','—— lbs','—— in','$ ——','$ ——','$ ——','8402—','Retail Miami LLC','WooCommerce'],st:'neutral',pill:'Inactivo'}]},
      form:{t:'Datos del producto',fields:[{l:'SKU',ph:'SKU-2201',span:1},{l:'Nombre del producto',ph:'Nombre descriptivo',span:1},{l:'Categoría',ph:'Textiles, alimentos, electrónica…',span:1},{l:'Vendedor',ph:'Cuenta propietaria',span:1},{l:'Precio',ph:'$ ——',span:1},{l:'Costo',ph:'$ ——',span:1},{l:'Peso',ph:'—— lbs',span:1},{l:'Dimensiones',ph:'L × A × H',span:1},{l:'Descripción',ph:'Texto que se muestra en la tienda',span:2},{l:'Imágenes',ph:'Cargadas por el vendedor',span:2}],submit:'Guardar producto',ok:'Producto guardado y encolado para sincronizar con su tienda.'},
      note:'Un producto restringido puede publicarse pero nunca despacharse sin la documentación que exige su categoría.'
    },
    variants: {
      title:'Variantes y atributos', sub:'Un SKU, código de barras e inventario por variante.',
      filters:['Todas','Talla','Color','Material','Modelo','Presentación'],
      list:{t:'Variantes · SKU-2201',exp:true,cols:['SKU de variante','Talla','Color','Material','Presentación','Peso','Dimensiones','Código de barras','Disponible','Estado'],rows:[
        {c:['SKU-2201-BL10','10 m','Azul','Algodón','Rollo','—— lbs','—— in','8412-1','——'],st:'ok',pill:'Activa'},
        {c:['SKU-2201-BL20','20 m','Azul','Algodón','Rollo','—— lbs','—— in','8412-2','——'],st:'ok',pill:'Activa'},
        {c:['SKU-2201-RD10','10 m','Rojo','Algodón','Rollo','—— lbs','—— in','8412-3','0'],st:'bad',pill:'Sin inventario'}]},
      form:{t:'Nueva variante',fields:[{l:'SKU de variante',ph:'SKU-2201-GR10',span:1},{l:'Código de barras',ph:'8412-4',span:1},{l:'Talla',ph:'10 m',span:1},{l:'Color',ph:'Verde',span:1},{l:'Material',ph:'Algodón',span:1},{l:'Presentación',ph:'Rollo',span:1},{l:'Peso',ph:'—— lbs',span:1},{l:'Dimensiones',ph:'L × A × H',span:1}],submit:'Crear variante',ok:'Variante creada con su propio SKU y código de barras.'},
      panels:[{t:'Reglas',items:[{k:'SKU único',v:'Uno por variante'},{k:'Código de barras',v:'Uno por variante'},{k:'Inventario',v:'Se cuenta por variante'},{k:'Picking',v:'El escaneo valida la variante, no solo el producto'}]}],
      note:'El inventario, el picking y las etiquetas trabajan siempre a nivel de variante para evitar enviar el artículo equivocado.'
    },
    sinv: {
      title:'Inventario de vendedores', sub:'Stock por estado, almacén y canal para cada vendedor.',
      stats:[{k:'Disponible',v:'——',d:'Referencia'},{k:'Reservado',v:'——',d:'Referencia'},{k:'En preparación',v:'——',d:'Referencia'},{k:'Devuelto',v:'——',d:'Referencia'},{k:'Dañado',v:'——',d:'Referencia'},{k:'Retenido',v:'——',d:'Referencia'}],
      filters:['Todos los vendedores','Distribuidora Caribe','Retail Miami LLC','Importadora RD','Por almacén','Por canal'],
      list:{t:'Inventario por SKU',exp:true,cols:['SKU','Variante','Vendedor','Almacén','Canal','Disponible','Reservado','En preparación','Enviado','Devuelto','Dañado','Retenido','Estado'],rows:[
        {c:['SKU-2201','BL10','Retail Miami LLC','Hub Miami','Shopify','——','——','——','——','——','——','—'],st:'ok',pill:'Disponible'},
        {c:['SKU-2201','RD10','Retail Miami LLC','Hub Miami','Shopify','0','——','—','——','——','—','—'],st:'bad',pill:'Sin inventario'},
        {c:['SKU-3310','—','Importadora RD','Santo Domingo','API personalizada','——','——','——','——','——','—','——'],st:'warn',pill:'Parcialmente retenido'},
        {c:['SKU-4102','—','Distribuidora Caribe','Hub Miami','Shopify','0','——','—','——','—','—','—'],st:'bad',pill:'Backorder'},
        {c:['SKU-5008','—','Distribuidora Caribe','Hub Miami','Shopify','—','—','—','—','—','—','——'],st:'info',pill:'Retenido · restringido'}]},
      note:'El inventario está separado por vendedor: dos vendedores nunca comparten stock, aun con el mismo producto.'
    },
    isync: {
      title:'Sincronización de inventario', sub:'Stock enviado a cada tienda con inventario de seguridad y prevención de sobreventa.',
      stats:[{k:'Sincronizados hoy',v:'——',d:'Referencia'},{k:'Diferencias',v:'——',d:'Requiere revisión'},{k:'Sobreventas bloqueadas',v:'——',d:'Referencia'},{k:'Sincronizaciones fallidas',v:'——',d:'Requiere acción'}],
      filters:['Todas','Por tienda','Por producto','Con diferencias','Fallidas'],
      list:{t:'Registro de sincronización',exp:true,cols:['Ejecución','Tienda','Alcance','SKU','Enviados','Diferencias','Errores','Reintentos','Última sincronización','Estado'],rows:[
        {c:['INV-4412','Caribe Store','Completa','——','——','0','0','0','09:40'],st:'ok',pill:'Sincronizado'},
        {c:['INV-4410','Miami Retail','Por producto','——','——','1','0','0','09:35'],st:'warn',pill:'Diferencia'},
        {c:['INV-4407','RD Import','Completa','——','——','0','2','2','08:10'],st:'bad',pill:'Fallida'},
        {c:['INV-4402','Santiago Textil','Completa','——','——','0','0','0','07:50'],st:'ok',pill:'Sincronizado'}]},
      toggles:{t:'Reglas de inventario',items:[
        {k:'Sincronización automática tras cada movimiento confirmado',on:true},{k:'Mantener inventario de seguridad por SKU',on:true},
        {k:'Bloquear ventas cuando el disponible llegue a cero',on:true},{k:'Permitir sobreventa con backorder',on:false},
        {k:'Registrar diferencias entre tienda y almacén',on:true},{k:'Reintentar sincronizaciones fallidas automáticamente',on:true}]},
      panels:[{t:'Prevención de sobreventa',items:[{k:'Stock reservado',v:'No se publica como disponible'},{k:'Inventario de seguridad',v:'Se resta de la cantidad publicada'},{k:'Retraso de sincronización',v:'La tienda muestra la última cantidad confirmada'},{k:'Sobreventa detectada',v:'Orden retenida para revisión'}]}],
      note:'Toda diferencia entre tienda y almacén se registra y se revisa; la cantidad del almacén es siempre la fuente de verdad.'
    }
  };
})();
