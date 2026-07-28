// Inventario, productos, picking y packing (139–146) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.wh2 = {
    shell: { portal:'Almacén · inventario', account:'TR3SLOG · Gestión de almacenes', signout:'Cerrar sesión', searchPh:'Escanear o buscar tracking, SKU, código o ubicación',
      demo:'Cifras de referencia', section:{inventory:'Inventario y productos',fulfil:'Picking y packing'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{wmgr:'Gerente de almacén',wsup:'Supervisor de almacén',recv:'Auxiliar de recepción',invctl:'Controlador de inventario',picker:'Preparador',packer:'Empacador',disp:'Despachador',compliance:'Revisor de cumplimiento',finance:'Finanzas',sysadmin:'Administrador del sistema'} },
    nav: { inv:'Inventario en tiempo real', find:'Búsqueda de inventario', sku:'SKU y productos', lots:'Lotes y series', expiry:'Control de vencimientos', sensitive:'Mercancía sensible', pick:'Picking de órdenes', pack:'Packing' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste el almacén, la zona o el estado para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio de almacén no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Los escaneos se guardan en el dispositivo y se sincronizan al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Los datos de inventario están limitados a roles autorizados. Solicite acceso al gerente de almacén.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial de movimientos', auditNote:'Los registros de movimiento y custodia son inmutables.',
      restricted:'Restringido a roles autorizados' },
    inv: {
      title:'Inventario en tiempo real', sub:'Se actualiza con cada movimiento confirmado, separado por almacén, cliente y estado.',
      stats:[{k:'Unidades totales',v:'——',d:'Referencia'},{k:'Disponible',v:'——',d:'Referencia'},{k:'Reservado',v:'——',d:'Referencia'},{k:'Retenido',v:'——',d:'Referencia'},{k:'Dañado',v:'——',d:'Referencia'},{k:'Tránsito interno',v:'——',d:'Referencia'}],
      filters:['Hub Miami','Hub San Juan','Santo Domingo','Por zona','Por cliente','Por estado'],
      byLoc:{t:'Inventario por zona y ubicación',exp:true,cols:['Almacén','Zona','Ubicación','Cliente','SKU o paquete','Unidades','Estado','Último movimiento'],rows:[
        {c:['Hub Miami','B','B-04-14','Distribuidora Caribe','PKG-88512','1','Disponible','09:16'],st:'ok',pill:'Disponible'},
        {c:['Hub Miami','A','A-01-03','Retail Miami LLC','SKU-2201','——','Reservado','09:15'],st:'info',pill:'Reservado'},
        {c:['Hub Miami','C','C-02-07','Textiles Santiago','PKG-88508','1','Disponible','09:13'],st:'ok',pill:'Disponible'},
        {c:['Hub Miami','D','D-01-02','Importadora RD','SKU-3310','——','Disponible','08:58'],st:'ok',pill:'Disponible'},
        {c:['Hub Miami','HLD','HLD-01','Sin identificar','UNP-0142','2','Retenido','08:05'],st:'warn',pill:'Retenido'},
        {c:['Hub Miami','DMG','DMG-02','Retail Miami LLC','PKG-88399','1','Dañado','2026-07-26'],st:'bad',pill:'Dañado'}]},
      byState:{t:'Inventario por cliente y estado',exp:true,cols:['Cliente','Disponible','Reservado','Retenido','Dañado','Tránsito interno','Total'],rows:[
        {c:['Distribuidora Caribe','——','——','——','——','——','——']},
        {c:['Retail Miami LLC','——','——','——','——','——','——']},
        {c:['Importadora RD','——','——','——','——','——','——']},
        {c:['Textiles Santiago','——','——','——','——','——','——']}]},
      note:'El inventario solo cambia con un escaneo confirmado; un movimiento sin confirmación queda pendiente y no afecta el saldo.'
    },
    find: {
      title:'Búsqueda avanzada de inventario', sub:'Busque por cualquier identificador, ubicación, fecha o empleado responsable.',
      form:{t:'Criterios de búsqueda',fields:[{l:'Tracking o paquete',ph:'TR3-884512 · PKG-88512',span:1},{l:'SKU',ph:'SKU-2201',span:1},{l:'Código de barras o QR',ph:'Escanee o escriba',span:1},{l:'Cliente',ph:'Nombre de la cuenta',span:1},{l:'Remitente',ph:'Nombre',span:1},{l:'Destinatario',ph:'Nombre',span:1},{l:'Orden',ph:'RCV-7712 · ORD-4410',span:1},{l:'Lote o serie',ph:'LOT-2026-07',span:1},{l:'Ubicación',ph:'B-04-14',span:1},{l:'Rango de fechas',ph:'AAAA-MM-DD → AAAA-MM-DD',span:1},{l:'Estado',ph:'Disponible, reservado, retenido…',span:1},{l:'Empleado responsable',ph:'Nombre',span:1}],submit:'Buscar',ok:'Búsqueda ejecutada con los criterios seleccionados.'},
      list:{t:'Resultados',exp:true,cols:['Identificador','Tipo','Cliente','Ubicación','Lote','Unidades','Estado','Último usuario','Último movimiento'],rows:[
        {c:['PKG-88512','Paquete','Distribuidora Caribe','B-04-14','—','1','Disponible','C. Méndez','09:16'],st:'ok',pill:'Disponible'},
        {c:['SKU-2201','Producto','Retail Miami LLC','A-01-03','LOT-2026-07','——','Reservado','C. Méndez','09:15'],st:'info',pill:'Reservado'},
        {c:['SKU-3310','Producto','Importadora RD','D-01-02','LOT-2026-06','——','Disponible','L. Rosario','08:58'],st:'ok',pill:'Disponible'},
        {c:['UNP-0142','Sin identificar','—','HLD-01','—','2','Retenido','R. Soto','08:05'],st:'warn',pill:'Retenido'}]},
      panels:[{t:'Notas de búsqueda',items:[{k:'Escáner',v:'Los escáneres industriales llenan el campo directamente'},{k:'Códigos parciales',v:'Mínimo 4 caracteres'},{k:'Separación por cliente',v:'Resultados limitados a cuentas permitidas'},{k:'Exportación',v:'Solo con permiso de exportación'}]}],
      note:'Los resultados respetan la separación de datos: un usuario cliente solo ve su propio inventario.'
    },
    sku: {
      title:'Gestión de SKU y productos', sub:'Datos maestros de producto por cliente con manejo y restricciones.',
      filters:['Todos','Activos','Inactivos','Manejo especial','Restringidos'],
      list:{t:'Productos',exp:true,cols:['SKU','Producto','Categoría','Unidad','Peso','Dimensiones','Valor declarado','Manejo especial','Restricciones','Código de barras','Cliente','Estado'],rows:[
        {c:['SKU-2201','Rollo de tela de algodón','Textiles','Rollo','—— lbs','—— in','$ ——','No','—','8412—','Retail Miami LLC'],st:'ok',pill:'Activo'},
        {c:['SKU-3310','Alimento empacado','Alimentos','Caja','—— lbs','—— in','$ ——','Cadena de frío','Certificado sanitario','8419—','Importadora RD'],st:'ok',pill:'Activo'},
        {c:['SKU-4102','Repuestos de aluminio','Industrial','Caja','—— lbs','—— in','$ ——','Pesado','—','8422—','Distribuidora Caribe'],st:'ok',pill:'Activo'},
        {c:['SKU-5008','Baterías de litio','Electrónica','Caja','—— lbs','—— in','$ ——','Mercancía peligrosa','Requiere aprobación','8431—','Distribuidora Caribe'],st:'warn',pill:'Restringido'},
        {c:['SKU-1190','Material promocional','Marketing','Paquete','—— lbs','—— in','$ ——','No','—','8402—','Retail Miami LLC'],st:'neutral',pill:'Inactivo'}]},
      form:{t:'Datos del producto',fields:[{l:'SKU',ph:'SKU-2201',span:1},{l:'Nombre del producto',ph:'Nombre descriptivo',span:1},{l:'Categoría',ph:'Textiles, alimentos, electrónica…',span:1},{l:'Unidad de medida',ph:'Caja, rollo, tarima…',span:1},{l:'Peso',ph:'—— lbs',span:1},{l:'Dimensiones',ph:'L × A × H',span:1},{l:'Valor declarado',ph:'$ ——',span:1},{l:'Código de barras',ph:'Código',span:1},{l:'Descripción y restricciones',ph:'Requisitos de manejo y límites',span:2}],submit:'Guardar producto',ok:'Producto guardado para su cliente propietario.'},
      note:'Un producto con restricciones no puede almacenarse ni despacharse sin la documentación que exige su categoría.'
    },
    lots: {
      title:'Gestión de lotes y series', sub:'Trazabilidad completa desde la recepción hasta el despacho.',
      filters:['Todos','Con vencimiento','Sin vencimiento','Serializados','Próximos a vencer'],
      list:{t:'Lotes y series',exp:true,cols:['Lote','Serie','SKU','Fabricación','Vence','Proveedor','Cliente','Unidades','Ubicación','Estado'],rows:[
        {c:['LOT-2026-07','—','SKU-3310','2026-05-10','2026-11-10','Alimentos DO','Importadora RD','——','D-01-02'],st:'ok',pill:'Disponible'},
        {c:['LOT-2026-06','—','SKU-3310','2026-04-02','2026-08-12','Alimentos DO','Importadora RD','——','D-01-04'],st:'warn',pill:'Próximo a vencer'},
        {c:['LOT-2026-05','SN-0041 → SN-0080','SKU-5008','2026-03-18','—','Electro US','Distribuidora Caribe','——','HLD-02'],st:'info',pill:'Retenido'},
        {c:['LOT-2026-04','—','SKU-2201','2026-02-25','—','Textil MX','Retail Miami LLC','——','A-01-03'],st:'ok',pill:'Disponible'}]},
      panels:[{t:'Trazabilidad · LOT-2026-06',items:[{k:'Recibido',v:'2026-04-20 · RCV-7620'},{k:'Inspeccionado',v:'2026-04-20 · aprobado'},{k:'Almacenado',v:'D-01-04'},{k:'Movimientos',v:'3 registrados'},{k:'Despachado',v:'Parcial · ORD-4382'}]},
        {t:'Reglas',items:[{k:'Orden de despacho',v:'Primero el que vence antes'},{k:'Lote vencido',v:'Movimiento bloqueado'},{k:'Cambio de serie',v:'Requiere aprobación'},{k:'División de lote',v:'Conserva la referencia original'}]}],
      hist:{t:'Historial de movimientos · LOT-2026-06',cols:['Fecha','Movimiento','Desde','Hacia','Unidades','Usuario'],rows:[
        {c:['2026-07-12','Picking','D-01-04','PCK-02','——','L. Rosario']},
        {c:['2026-06-08','Reubicación','D-01-06','D-01-04','——','C. Méndez']},
        {c:['2026-04-20','Ubicación','INS-02','D-01-06','——','C. Méndez']}]},
      note:'La trazabilidad nunca se edita: las correcciones se registran como movimientos nuevos con motivo.'
    },
    expiry: {
      title:'Control de vencimientos', sub:'Productos próximos a vencer y vencidos, con acción requerida y disposición final.',
      stats:[{k:'Vencen en 15 días',v:'——',d:'Requiere acción'},{k:'Vencen en 30 días',v:'——',d:'Referencia'},{k:'Vencidos',v:'——',d:'Requiere acción'},{k:'Disposición pendiente',v:'——',d:'Referencia'}],
      filters:['Todos','15 días','30 días','60 días','Vencidos','Disposición pendiente'],
      list:{t:'Control de vencimientos',exp:true,cols:['SKU','Lote','Cliente','Ubicación','Vence','Días restantes','Unidades','Acción requerida','Responsable','Estado'],rows:[
        {c:['SKU-3310','LOT-2026-06','Importadora RD','D-01-04','2026-08-12','16','——','Notificar al cliente · priorizar despacho','L. Rosario'],st:'warn',pill:'Próximo a vencer'},
        {c:['SKU-3310','LOT-2026-05','Importadora RD','D-01-06','2026-08-02','6','——','Notificar al cliente · retener despacho','L. Rosario'],st:'bad',pill:'Crítico'},
        {c:['SKU-3402','LOT-2026-03','Importadora RD','D-02-01','2026-07-15','—','——','Disposición · autorización del cliente','C. Herrera'],st:'bad',pill:'Vencido'},
        {c:['SKU-3310','LOT-2026-08','Importadora RD','D-01-02','2026-11-10','106','——','Sin acción','—'],st:'ok',pill:'Vigente'}]},
      panels:[{t:'Alertas',items:[{k:'60 días',v:'Alerta informativa al cliente'},{k:'30 días',v:'Prioridad en picking'},{k:'15 días',v:'Alerta al supervisor'},{k:'Vencido',v:'Movimientos bloqueados salvo disposición'}]},
        {t:'Disposición final',items:[{k:'Devolución al cliente',v:'Autorización del cliente'},{k:'Descarte',v:'Autorización del cliente y evidencia'},{k:'Donación',v:'No habilitada'},{k:'Aprobación',v:'Gerente de almacén'},{k:'Evidencia',v:'Fotos y registro firmado'}]}],
      note:'La mercancía vencida nunca se descarta sin autorización escrita del cliente y evidencia registrada.'
    },
    sensitive: {
      title:'Control de mercancía sensible', sub:'Manejo especial con permisos y procedimientos específicos por categoría.',
      filters:['Todas','Frágil','Alto valor','Perecedera','Restringida','Peligrosa','Temperatura controlada','Confidencial'],
      list:{t:'Mercancía sensible en almacén',exp:true,cols:['Artículo','Categoría','Cliente','Ubicación','Manejo','Acceso','Custodia','Unidades','Estado'],rows:[
        {c:['SKU-5008','Peligrosa · litio','Distribuidora Caribe','HLD-02','Segregada · etiquetada','Supervisor','Cadena especial','——'],st:'warn',pill:'Requiere aprobación'},
        {c:['SKU-3310','Perecedera · cadena de frío','Importadora RD','D-01-02','2–8 °C','Personal certificado','Estándar','——'],st:'ok',pill:'Conforme'},
        {c:['PKG-88540','Alto valor','Retail Miami LLC','HV-01','Jaula cerrada','Doble firma','Cadena especial','1'],st:'ok',pill:'Conforme'},
        {c:['PKG-88533','Frágil','Textiles Santiago','A-02-05','Empaque protector','Estándar','Estándar','1'],st:'ok',pill:'Conforme'},
        {c:['DOC-0090','Confidencial','Distribuidora Caribe','HV-02','Sobre sellado','Supervisor','Cadena especial','1'],st:'info',pill:'Restringida'}]},
      toggles:{t:'Procedimientos aplicados',items:[
        {k:'Almacenamiento segregado para mercancía peligrosa',on:true},{k:'Registro de temperatura cada 4 horas',on:true},
        {k:'Doble firma para alto valor',on:true},{k:'Evidencia fotográfica en cada movimiento',on:true},
        {k:'Restringir acceso por certificación',on:true},{k:'Permitir picking sin supervisor',on:false}]},
      panels:[{t:'Permisos por categoría',items:[{k:'Peligrosa',v:'Personal certificado · aprobación del supervisor'},{k:'Alto valor',v:'Supervisor + testigo'},{k:'Perecedera',v:'Personal certificado en cadena de frío'},{k:'Confidencial',v:'Solo usuarios designados'},{k:'Restringida',v:'Revisor de cumplimiento'}]}],
      note:'Un usuario sin la certificación requerida no puede escanear, mover ni preparar esta mercancía.'
    },
    pick: {
      title:'Picking de órdenes', sub:'Listas de picking con ruta interna sugerida y confirmación por escaneo.',
      stats:[{k:'Órdenes por preparar',v:'——',d:'Referencia'},{k:'En proceso',v:'——',d:'Referencia'},{k:'Con diferencias',v:'——',d:'Requiere revisión'},{k:'Picks por hora',v:'——',d:'Referencia'}],
      filters:['Todas','Prioridad alta','Por orden','Por lote','Por zona','Wave picking'],
      scan:{t:'Confirmar pick por escaneo',hint:'Escanee la ubicación y luego el artículo',ph:'Escanee ubicación o artículo',action:'Confirmar escaneo',ok:'Pick confirmado',okLabel:'Confirmado',failLabel:'Artículo incorrecto',empty:'Escanee primero la ubicación.',now:'ahora',
        recent:[{code:'A-01-03 → SKU-2201',at:'09:22',ok:true},{code:'B-04-14 → PKG-88512',at:'09:20',ok:true},{code:'C-02-07 → SKU-4102',at:'09:18',ok:false}]},
      list:{t:'Lista de picking · ORD-4410',exp:true,cols:['Línea','SKU o paquete','Ubicación','Solicitado','Preparado','Diferencia','Sustitución','Preparador','Estado'],rows:[
        {c:['1','SKU-2201','A-01-03','——','——','—','—','L. Rosario'],st:'ok',pill:'Preparado'},
        {c:['2','PKG-88512','B-04-14','1','1','—','—','L. Rosario'],st:'ok',pill:'Preparado'},
        {c:['3','SKU-4102','C-02-07','——','——','—— faltantes','Autorizada','L. Rosario'],st:'warn',pill:'Diferencia'},
        {c:['4','SKU-3310','D-01-02','——','—','—','—','L. Rosario'],st:'neutral',pill:'Pendiente'}]},
      panels:[{t:'Ruta interna sugerida',items:[{k:'Orden',v:'A → B → C → D'},{k:'Motivo',v:'Ruta más corta respetando accesos por zona'},{k:'Cadena de frío',v:'Al final, para limitar exposición'},{k:'Tiempo estimado',v:'—— min'},{k:'Anulación',v:'Permitida · registrada'}]},
        {t:'Tiempos y métodos',items:[{k:'Inicio',v:'09:18'},{k:'Fin',v:'—'},{k:'Método',v:'Por orden'},{k:'Métodos disponibles',v:'Orden · lote · zona · wave'},{k:'Preparador',v:'L. Rosario'}]}],
      steps:{t:'Flujo de picking',items:['Asignada','En proceso','Preparada','Diferencias revisadas','Enviada a packing'],action:'Avanzar picking',ok:'Picking avanzado y registrado en el historial de movimientos.'},
      note:'Una sustitución requiere autorización previa; sin ella la línea queda como diferencia para revisión.'
    },
    pack: {
      title:'Packing y preparación', sub:'Confirmación de artículos, peso y dimensiones finales, y etiqueta de envío.',
      scan:{t:'Confirmar artículos por escaneo',hint:'Escanee cada artículo antes de cerrar el paquete',ph:'Escanee artículo',action:'Confirmar escaneo',ok:'Artículo confirmado',okLabel:'Confirmado',failLabel:'No está en la orden',empty:'Escanee primero un artículo.',now:'ahora',
        recent:[{code:'SKU-2201',at:'09:31',ok:true},{code:'PKG-88512',at:'09:30',ok:true},{code:'SKU-9902',at:'09:29',ok:false}]},
      form:{t:'Packing · ORD-4410',fields:[{l:'Empaque seleccionado',ph:'Caja M, sobre, tarima…',span:1},{l:'Material de protección',ph:'Burbuja, esquineros…',span:1},{l:'Peso final',ph:'—— lbs',span:1},{l:'Dimensiones finales',ph:'L × A × H',span:1},{l:'Documentos incluidos',ph:'Factura, lista de empaque…',span:1},{l:'Fotografías',ph:'2 fotos adjuntas',span:1},{l:'Empacador responsable',ph:'Nombre',span:2}],submit:'Confirmar packing',ok:'Packing confirmado. La etiqueta de envío está lista para imprimir.'},
      list:{t:'Órdenes en packing',exp:true,cols:['Orden','Cliente','Artículos','Paquetes','Peso final','Etiqueta','Diferencias','Empacador','Estado'],rows:[
        {c:['ORD-4410','Distribuidora Caribe','——','2','—— lbs','Pendiente','1 línea','M. Rivas'],st:'warn',pill:'Bloqueada por diferencia'},
        {c:['ORD-4408','Retail Miami LLC','——','1','—— lbs','Impresa','—','M. Rivas'],st:'ok',pill:'Lista'},
        {c:['ORD-4405','Importadora RD','——','3','—— lbs','Impresa','—','J. Peña'],st:'ok',pill:'Lista'},
        {c:['ORD-4402','Textiles Santiago','——','1','—— lbs','Pendiente','—','J. Peña'],st:'info',pill:'En proceso'}]},
      panels:[{t:'Verificaciones finales',items:[{k:'Artículos escaneados',v:'Deben coincidir con la orden'},{k:'Peso',v:'Capturado desde la balanza'},{k:'Dimensiones',v:'Capturadas o medidas'},{k:'Documentos',v:'Según servicio y destino'},{k:'Fotos',v:'Mínimo 2 para alto valor'}]},
        {t:'Diferencias',items:[{k:'Orden ORD-4410',v:'1 línea faltante'},{k:'Efecto',v:'Despacho bloqueado'},{k:'Aprobación',v:'Supervisor'},{k:'Aviso al cliente',v:'Obligatorio antes de despachar'}]}],
      steps:{t:'Flujo de packing',items:['Artículos recibidos','Confirmados por escaneo','Empacado','Etiqueta impresa','Listo para despacho'],action:'Avanzar packing',ok:'Packing avanzado y registrado en el historial de movimientos.'},
      note:'Una orden con diferencias no puede despacharse sin aprobación del supervisor y aviso al cliente.'
    }
  };
})();
