// Devoluciones, RMA, inspección, reembolsos y disposición (200–206) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.ec5 = {
    shell: { portal:'E-commerce · devoluciones', account:'TR3SLOG · Administración de fulfillment', signout:'Cerrar sesión', searchPh:'Escanear o buscar RMA, orden, SKU o reembolso',
      demo:'Cifras de referencia', section:{returns:'Devoluciones y RMA',resolution:'Resolución'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{ecmgr:'Gerente de e-commerce',fmgr:'Gerente de fulfillment',selleradm:'Administrador de vendedores',selleruser:'Usuario vendedor',invctl:'Controlador de inventario',picker:'Preparador',packer:'Empacador',returns:'Especialista en devoluciones',finance:'Finanzas',support:'Soporte al cliente',opsadm:'Administrador de operaciones',sysadmin:'Administrador del sistema'} },
    nav: { requests:'Solicitudes de devolución', rma:'Autorización de devolución', receive:'Recepción de devoluciones', inspect:'Inspección de devoluciones', refunds:'Reembolsos', exchanges:'Cambios de productos', disposition:'Disposición de devoluciones' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste la tienda, el motivo o el estado para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Los escaneos se guardan en el dispositivo y se sincronizan al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Las devoluciones están limitadas a roles autorizados. Solicite acceso al gerente de fulfillment.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial', auditNote:'El historial de devoluciones y reembolsos es inmutable.',
      restricted:'Restringido a roles autorizados' },
    requests: {
      title:'Solicitudes de devolución', sub:'Solicitudes del cliente con motivo, fotografías y resolución solicitada.',
      stats:[{k:'Solicitudes abiertas',v:'——',d:'Referencia'},{k:'En espera de aprobación',v:'——',d:'Requiere acción'},{k:'Aprobadas hoy',v:'——',d:'Referencia'},{k:'Tasa de devolución',v:'—— %',d:'Referencia'}],
      filters:['Todas','En espera de aprobación','Aprobadas','Rechazadas','En tránsito','Recibidas','Cerradas'],
      list:{t:'Solicitudes',exp:true,cols:['Solicitud','Orden','Tienda','Cliente','SKU','Cantidad','Motivo','Fotos','Condición declarada','Método de devolución','Resolución solicitada','Estado'],rows:[
        {c:['RR-3312','EC-10390','Miami Retail','J. Medina','SKU-1190','——','Artículo equivocado','3','Sin abrir','Recolección','Cambio'],st:'warn',pill:'En espera de aprobación'},
        {c:['RR-3310','EC-10398','RD Import','L. Ortega','SKU-3310','——','Dañado al llegar','4','Dañado','Entrega en punto','Reembolso'],st:'warn',pill:'En espera de aprobación'},
        {c:['RR-3305','EC-10371','Caribe Store','R. Salas','SKU-2201','——','Ya no lo necesita','1','Sin abrir','Recolección','Reembolso'],st:'ok',pill:'Aprobada'},
        {c:['RR-3298','EC-10360','Miami Retail','P. Almonte','SKU-4102','——','No coincide con la descripción','2','Abierto','Entrega en punto','Cambio'],st:'info',pill:'En tránsito'},
        {c:['RR-3290','EC-10344','Caribe Store','M. Batista','SKU-1190','——','Entrega tardía','1','Sin abrir','Entrega en punto','Reembolso'],st:'bad',pill:'Rechazada · fuera de plazo'}]},
      form:{t:'Revisión de la solicitud',fields:[{l:'Decisión',ph:'Aprobar, solicitar información o rechazar',span:1},{l:'Política aplicable',ph:'Política del vendedor · 30 días',span:1},{l:'Motivo compartido con el cliente',ph:'Explicación clara de la decisión',span:2}],submit:'Registrar decisión',ok:'Decisión registrada. El cliente se notifica con el motivo indicado.'},
      note:'Una solicitud fuera del plazo puede aprobarse como excepción, con el motivo registrado.'
    },
    rma: {
      title:'Autorización de devolución', sub:'RMA con política aplicable, fecha límite, etiqueta e instrucciones.',
      filters:['Todas','Emitidas','En tránsito','Recibidas','Vencidas','Cerradas'],
      list:{t:'RMA',exp:true,cols:['RMA','Solicitud','Orden','Cliente','SKU','Cantidad','Motivo','Política','Fecha límite','Etiqueta','Instrucciones','Estado'],rows:[
        {c:['RMA-2210','RR-3305','EC-10371','R. Salas','SKU-2201','——','Ya no lo necesita','30 días','2026-08-10','Emitida','Empaque original'],st:'ok',pill:'Emitida'},
        {c:['RMA-2208','RR-3298','EC-10360','P. Almonte','SKU-4102','——','No coincide','30 días','2026-08-05','Emitida','Incluir accesorios'],st:'info',pill:'En tránsito'},
        {c:['RMA-2204','RR-3288','EC-10331','J. Medina','SKU-3310','——','Dañado','30 días','2026-07-30','Emitida','Fotografiar antes de empacar'],st:'ok',pill:'Recibida'},
        {c:['RMA-2199','RR-3275','EC-10310','L. Ortega','SKU-1190','——','Artículo equivocado','30 días','2026-07-20','Emitida','—'],st:'bad',pill:'Vencida'}]},
      form:{t:'Emitir RMA',fields:[{l:'Solicitud',ph:'RR-3312',span:1},{l:'Política aplicable',ph:'Política del vendedor · 30 días',span:1},{l:'Fecha límite de devolución',ph:'AAAA-MM-DD',span:1},{l:'Método de devolución',ph:'Recolección o entrega en punto',span:1},{l:'Instrucciones para el cliente',ph:'Cómo empacar y qué incluir',span:2}],submit:'Emitir RMA y etiqueta',ok:'RMA emitida con etiqueta de retorno e instrucciones enviadas al cliente.'},
      panels:[{t:'Política aplicada',items:[{k:'Plazo',v:'30 días desde la entrega'},{k:'Condición',v:'Sin abrir o según descripción'},{k:'Envío de retorno',v:'Lo paga el vendedor si el error es nuestro'},{k:'Cargo por reposición',v:'Según política del vendedor'},{k:'Exclusiones',v:'Perecederos y artículos personalizados'}]}],
      note:'Una RMA vencida no se recibe automáticamente: el almacén retiene el paquete y soporte decide.'
    },
    receive: {
      title:'Recepción de devoluciones', sub:'Escanear el retorno contra su RMA y registrar la condición al llegar.',
      scan:{t:'Escanear retorno',hint:'Escanee la etiqueta RMA o el tracking original',ph:'Escanee RMA o tracking',action:'Registrar retorno',ok:'Retorno registrado',okLabel:'Registrado',failLabel:'RMA no encontrada',empty:'Escanee primero la RMA.',now:'ahora',
        recent:[{code:'RMA-2204',at:'10:02',ok:true},{code:'RMA-2208',at:'09:58',ok:true},{code:'RMA-2199',at:'09:50',ok:false}]},
      list:{t:'Devoluciones recibidas',exp:true,cols:['Retorno','RMA','Orden original','SKU','Cantidad esperada','Cantidad recibida','Condición al llegar','Fotos','Diferencias','Auxiliar','Estado'],rows:[
        {c:['RET-E-1120','RMA-2204','EC-10331','SKU-3310','——','——','Empaque dañado','3','—','R. Soto'],st:'warn',pill:'En espera de inspección'},
        {c:['RET-E-1118','RMA-2208','EC-10360','SKU-4102','——','——','Abierto · completo','2','—','R. Soto'],st:'warn',pill:'En espera de inspección'},
        {c:['RET-E-1115','RMA-2210','EC-10371','SKU-2201','——','—','—','—','No ha llegado','—'],st:'neutral',pill:'En tránsito'},
        {c:['RET-E-1109','—','EC-10310','SKU-1190','—','——','Sin identificar','2','Sin RMA','R. Soto'],st:'bad',pill:'Retenido · sin RMA'}]},
      form:{t:'Recepción · RET-E-1120',fields:[{l:'Cantidad recibida',ph:'3',span:1},{l:'Condición al llegar',ph:'Sin abrir, abierto, dañado…',span:1},{l:'Accesorios incluidos',ph:'Sí, parcial, no',span:1},{l:'Ubicación temporal',ph:'RET-01',span:1},{l:'Diferencias',ph:'Artículos faltantes o contenido inesperado',span:2}],submit:'Confirmar recepción',ok:'Recepción confirmada y encolada para inspección.'},
      note:'Un paquete sin RMA se retiene en el área de devoluciones hasta que soporte identifique la orden.'
    },
    inspect: {
      title:'Inspección de devoluciones', sub:'Resultado con evidencia y aprobación, que determina la disposición.',
      filters:['Todas','Reintegrar','Reempacar','Reparar','Devolver al vendedor','Rechazar','Liquidar','Donar','Descartar'],
      list:{t:'Inspecciones',exp:true,cols:['Inspección','Retorno','SKU','Condición','Completo','Fotos','Resultado','Evidencia','Inspector','Aprobación','Estado'],rows:[
        {c:['INS-E-4412','RET-E-1118','SKU-4102','Abierto · sin uso','Sí','3','Reintegrar','Fotos · lista de verificación','A. Duarte','Aprobada'],st:'ok',pill:'Cerrada'},
        {c:['INS-E-4410','RET-E-1120','SKU-3310','Dañado','Sí','4','Devolver al vendedor','Fotos · reporte','A. Duarte','Pendiente'],st:'warn',pill:'En espera de aprobación'},
        {c:['INS-E-4407','RET-E-1112','SKU-2201','Usado','No','2','Rechazar devolución','Fotos','A. Duarte','Aprobada'],st:'bad',pill:'Rechazada'},
        {c:['INS-E-4402','RET-E-1105','SKU-1190','Sin abrir','Sí','2','Reintegrar','Fotos','A. Duarte','Aprobada'],st:'ok',pill:'Cerrada'}]},
      form:{t:'Resultado de inspección',fields:[{l:'Condición',ph:'Sin abrir, abierto, usado, dañado',span:1},{l:'Resultado',ph:'Reintegrar, reempacar, reparar, devolver…',span:1},{l:'Evidencia',ph:'Fotos y lista de verificación adjuntas',span:1},{l:'Aprobación',ph:'Especialista en devoluciones o gerente',span:1},{l:'Notas',ph:'Qué se verificó y qué se decidió',span:2}],submit:'Registrar resultado',ok:'Resultado registrado. La disposición y el reembolso se derivan de él.'},
      panels:[{t:'Resultados posibles',items:[{k:'Reintegrar',v:'Vuelve al inventario disponible'},{k:'Reempacar',v:'Se cobra como servicio'},{k:'Reparar',v:'Si el vendedor lo permite'},{k:'Devolver al vendedor',v:'Se envía de regreso al vendedor'},{k:'Rechazar devolución',v:'Cliente notificado con evidencia'},{k:'Liquidar · donar · descartar',v:'Requiere autorización del vendedor'}]}],
      note:'Nada vuelve al inventario disponible sin una inspección aprobada que registre su condición.'
    },
    refunds: {
      title:'Reembolsos por devolución', sub:'Monto, impuestos y envío con aprobación y notificación al cliente.',
      stats:[{k:'Reembolsos del mes',v:'$ ——',d:'Referencia'},{k:'En espera de aprobación',v:'——',d:'Requiere acción'},{k:'Emitidos hoy',v:'——',d:'Referencia'},{k:'Procesamiento promedio',v:'—— días',d:'Referencia'}],
      filters:['Todos','En espera de aprobación','Aprobados','Emitidos','Rechazados','Parciales'],
      list:{t:'Reembolsos',exp:true,cols:['Reembolso','RMA','Orden','Cliente','Monto del producto','Impuestos','Envío','Descuento','Total','Método de pago','Aprobación','Referencia','Notificado','Estado'],rows:[
        {c:['RF-2210','RMA-2204','EC-10331','J. Medina','$ ——','$ ——','$ ——','$ ——','$ ——','Tarjeta ····4242','Pendiente','—','—'],st:'warn',pill:'En espera de aprobación'},
        {c:['RF-2208','RMA-2208','EC-10360','P. Almonte','$ ——','$ ——','$ ——','$ ——','$ ——','Tarjeta ····1881','Aprobado','rf_ph_0002','Sí'],st:'ok',pill:'Emitido'},
        {c:['RF-2204','RMA-2196','EC-10322','R. Salas','$ ——','$ ——','—','$ ——','$ ——','Tarjeta ····9002','Aprobado','rf_ph_0003','Sí'],st:'ok',pill:'Emitido · parcial'},
        {c:['RF-2199','RMA-2188','EC-10305','L. Ortega','—','—','—','—','—','—','Rechazado','—','Sí'],st:'bad',pill:'Rechazado'}]},
      form:{t:'Solicitud de reembolso',fields:[{l:'RMA',ph:'RMA-2204',span:1},{l:'Monto del producto',ph:'$ ——',span:1},{l:'Impuestos',ph:'$ ——',span:1},{l:'Envío reembolsado',ph:'$ —— o ninguno',span:1},{l:'Método de pago',ph:'Método original',span:1},{l:'Motivo',ph:'Resultado de inspección y política aplicada',span:1}],submit:'Enviar a aprobación',ok:'Reembolso enviado a aprobación. Se emite solo después de aprobarse.'},
      panels:[{t:'Reglas de reembolso',items:[{k:'Envío',v:'Se reembolsa cuando el error es nuestro'},{k:'Cargo por reposición',v:'Según política del vendedor'},{k:'Método',v:'Siempre el método de pago original'},{k:'Aprobación',v:'Finanzas sobre el límite configurado'},{k:'Notificación',v:'Automática al emitirse'}]}],
      note:'Un reembolso nunca se emite antes de registrar el resultado de la inspección y la aprobación requerida.'
    },
    exchanges: {
      title:'Cambios de productos', sub:'Artículo devuelto, artículo nuevo, diferencia de precio y nuevo envío.',
      filters:['Todos','Esperando stock','Listos para enviar','Enviados','Con pago pendiente','Cerrados'],
      list:{t:'Cambios',exp:true,cols:['Cambio','RMA','Orden','Cliente','Artículo devuelto','Artículo nuevo','Disponibilidad','Diferencia de precio','Pago adicional','Reembolso parcial','Nueva etiqueta','Estado'],rows:[
        {c:['EX-1120','RMA-2208','EC-10360','P. Almonte','SKU-4102','SKU-4102 · variante correcta','Disponible','$ 0','—','—','Pendiente'],st:'ok',pill:'Listo para enviar'},
        {c:['EX-1118','RMA-2196','EC-10322','R. Salas','SKU-2201 · RD10','SKU-2201 · BL10','Disponible','+$ ——','Solicitado','—','Pendiente'],st:'warn',pill:'Esperando pago'},
        {c:['EX-1115','RMA-2190','EC-10312','J. Medina','SKU-3310','SKU-3310','Sin inventario','$ 0','—','Ofrecido','—'],st:'bad',pill:'Esperando stock'},
        {c:['EX-1109','RMA-2182','EC-10298','M. Batista','SKU-1190','SKU-1190 · paquete mayor','Disponible','+$ ——','Pagado','—','Impresa'],st:'ok',pill:'Enviado'}]},
      form:{t:'Nuevo cambio',fields:[{l:'RMA',ph:'RMA-2208',span:1},{l:'Artículo devuelto',ph:'SKU y variante',span:1},{l:'Artículo nuevo',ph:'SKU y variante',span:1},{l:'Diferencia de precio',ph:'+$ —— o -$ ——',span:1},{l:'Resolución',ph:'Pago adicional o reembolso parcial',span:2}],submit:'Crear cambio',ok:'Cambio creado. El reemplazo se envía al confirmar stock y pago.'},
      panels:[{t:'Reglas',items:[{k:'Stock',v:'El reemplazo se reserva si está disponible'},{k:'Diferencia de precio',v:'Se cobra o reembolsa según política'},{k:'Envío',v:'Nueva etiqueta para el reemplazo'},{k:'Sin stock',v:'Se ofrece reembolso'},{k:'Historial',v:'Ambos artículos enlazados a la orden'}]}],
      note:'Un cambio se envía solo cuando el reemplazo está reservado y cualquier pago adicional está confirmado.'
    },
    disposition: {
      title:'Disposición de devoluciones', sub:'Destino final de la mercancía devuelta con evidencia, aprobación y costo registrado.',
      stats:[{k:'En espera de disposición',v:'——',d:'Requiere acción'},{k:'Reintegradas (mes)',v:'——',d:'Referencia'},{k:'Devueltas al vendedor',v:'——',d:'Referencia'},{k:'Descartadas',v:'——',d:'Referencia'}],
      filters:['Todas','Reintegrar','Reparar','Reacondicionar','Liquidar','Devolver al vendedor','Donar','Destruir'],
      list:{t:'Disposiciones',exp:true,cols:['Disposición','Retorno','SKU','Cantidad','Resultado de inspección','Acción','Evidencia','Aprobación','Costo','Responsable','Estado'],rows:[
        {c:['DSP-E-2210','RET-E-1118','SKU-4102','——','Reintegrar','Reintegrar','Fotos','Aprobada','$ ——','A. Duarte'],st:'ok',pill:'Completada'},
        {c:['DSP-E-2208','RET-E-1120','SKU-3310','——','Devolver al vendedor','Enviar al vendedor','Fotos · reporte','Pendiente','$ ——','A. Duarte'],st:'warn',pill:'En espera de aprobación'},
        {c:['DSP-E-2204','RET-E-1112','SKU-2201','——','Rechazar devolución','Devolver al cliente','Fotos','Aprobada','$ ——','Soporte'],st:'info',pill:'Reenviada al cliente'},
        {c:['DSP-E-2199','RET-E-1098','SKU-3402','——','Dañado','Destruir','Fotos · certificado','Aprobada','$ ——','C. Herrera'],st:'neutral',pill:'Completada'}]},
      form:{t:'Registrar disposición',fields:[{l:'Retorno',ph:'RET-E-1120',span:1},{l:'Acción',ph:'Reintegrar, reparar, liquidar, destruir…',span:1},{l:'Evidencia',ph:'Fotos, certificado, reporte',span:1},{l:'Costo',ph:'$ ——',span:1},{l:'Autorización del vendedor',ph:'Obligatoria para liquidar, donar y destruir',span:2}],submit:'Registrar disposición',ok:'Disposición registrada con evidencia y aprobación.'},
      panels:[{t:'Autorización por acción',items:[{k:'Reintegrar',v:'Especialista en devoluciones'},{k:'Reparar o reacondicionar',v:'Autorización del vendedor'},{k:'Liquidar',v:'Autorización del vendedor'},{k:'Donar',v:'Autorización del vendedor · no habilitado por defecto'},{k:'Destruir',v:'Autorización del vendedor y certificado'},{k:'Devolver al vendedor',v:'Costo de envío según acuerdo'}]}],
      note:'La liquidación, la donación y la destrucción siempre requieren autorización escrita del vendedor y evidencia registrada.'
    }
  };
})();
