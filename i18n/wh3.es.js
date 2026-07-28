// Consolidación, transferencias, unidades y conteos (147–154) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.wh3 = {
    shell: { portal:'Almacén · movimientos', account:'TR3SLOG · Gestión de almacenes', signout:'Cerrar sesión', searchPh:'Escanear o buscar pallet, contenedor, transferencia o conteo',
      demo:'Cifras de referencia', section:{units:'Consolidación y unidades de carga',counts:'Conteos y ajustes'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{wmgr:'Gerente de almacén',wsup:'Supervisor de almacén',recv:'Auxiliar de recepción',invctl:'Controlador de inventario',picker:'Preparador',packer:'Empacador',disp:'Despachador',compliance:'Revisor de cumplimiento',finance:'Finanzas',sysadmin:'Administrador del sistema'} },
    nav: { cons:'Consolidación de paquetes', decons:'Desconsolidación', transfers:'Transferencias entre almacenes', pallets:'Pallets', containers:'Contenedores y unidades de carga', cycle:'Conteo cíclico', physical:'Inventario físico general', adjust:'Ajustes de inventario' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste el almacén, la zona o el período para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio de almacén no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Los escaneos y conteos se guardan en el dispositivo y se sincronizan al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Estos movimientos están limitados a roles autorizados. Solicite acceso al gerente de almacén.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial de movimientos', auditNote:'Los registros de movimiento y ajuste son inmutables.',
      restricted:'Restringido a roles autorizados' },
    cons: {
      title:'Consolidación de paquetes', sub:'Una sola expedición con paquetes del mismo propietario y aprobación del cliente.',
      scan:{t:'Escanear paquetes a consolidar',hint:'Solo se aceptan paquetes del mismo cliente',ph:'Escanee paquete',action:'Agregar a consolidación',ok:'Paquete agregado',okLabel:'Agregado',failLabel:'Propietario distinto',empty:'Escanee primero un paquete.',now:'ahora',
        recent:[{code:'PKG-88512',at:'09:41',ok:true},{code:'PKG-88508',at:'09:40',ok:true},{code:'PKG-88477',at:'09:38',ok:false}]},
      list:{t:'Paquetes seleccionados',exp:true,cols:['Paquete','Propietario','Contenido','Peso','Dimensiones','Ubicación','Compatibilidad','Estado'],rows:[
        {c:['PKG-88512','Distribuidora Caribe','General','—— lbs','—— in','B-04-14','Compatible'],st:'ok',pill:'Seleccionado'},
        {c:['PKG-88508','Distribuidora Caribe','Pesado','—— lbs','—— in','C-02-07','Compatible'],st:'ok',pill:'Seleccionado'},
        {c:['PKG-88505','Distribuidora Caribe','Perecedero','—— lbs','—— in','D-01-02','No compatible · cadena de frío'],st:'warn',pill:'Excluido'},
        {c:['PKG-88477','Retail Miami LLC','General','—— lbs','—— in','A-01-05','Propietario distinto'],st:'bad',pill:'Rechazado'}]},
      panels:[{t:'Resultado consolidado',items:[{k:'Nuevo tracking',v:'CN-0428 · se genera al aprobar'},{k:'Paquetes',v:'2 de 4 seleccionados'},{k:'Peso consolidado',v:'—— lbs'},{k:'Dimensiones finales',v:'—— in'},{k:'Reempaque',v:'Reducir volumen'},{k:'Paquetes originales',v:'Se conservan como referencias relacionadas'}]},
        {t:'Costos y aprobación',items:[{k:'Servicio de reempaque',v:'$ ——'},{k:'Ajuste de almacenaje',v:'$ ——'},{k:'Aprobación del cliente',v:'Solicitada 09:42'},{k:'Aprobado por',v:'—'},{k:'Efecto',v:'Sin aprobación no hay despacho'}]}],
      steps:{t:'Flujo de consolidación',items:['Paquetes seleccionados','Compatibilidad verificada','Aprobación del cliente','Reempacado','Nuevo tracking emitido'],action:'Avanzar consolidación',ok:'Consolidación avanzada y registrada en el historial de movimientos.'},
      note:'Nunca se consolidan paquetes de propietarios distintos, y las referencias originales quedan vinculadas al nuevo tracking.'
    },
    decons: {
      title:'Desconsolidación', sub:'Abrir una carga consolidada, confirmar contenido y asignar nuevas ubicaciones.',
      scan:{t:'Escanear paquetes internos',hint:'Cada paquete genera un evento de inventario',ph:'Escanee paquete',action:'Confirmar paquete',ok:'Paquete confirmado',okLabel:'Confirmado',failLabel:'No está en el manifiesto',empty:'Escanee primero un paquete.',now:'ahora',
        recent:[{code:'PKG-88601',at:'10:02',ok:true},{code:'PKG-88602',at:'10:03',ok:true},{code:'PKG-88610',at:'10:04',ok:false}]},
      list:{t:'Carga consolidada CN-0421',exp:true,cols:['Paquete','Cliente','Esperado','Confirmado','Condición','Nueva ubicación','Evento','Estado'],rows:[
        {c:['PKG-88601','Distribuidora Caribe','1','1','Buena','B-05-02','Ubicación'],st:'ok',pill:'Confirmado'},
        {c:['PKG-88602','Distribuidora Caribe','1','1','Buena','B-05-03','Ubicación'],st:'ok',pill:'Confirmado'},
        {c:['PKG-88603','Importadora RD','1','1','Caja aplastada','DMG-02','Daño registrado'],st:'bad',pill:'Dañado'},
        {c:['PKG-88604','Importadora RD','1','—','—','—','Pendiente'],st:'warn',pill:'No localizado'}]},
      panels:[{t:'Resumen de la carga',items:[{k:'Carga',v:'CN-0421'},{k:'Origen',v:'Hub Miami'},{k:'Paquetes esperados',v:'4'},{k:'Confirmados',v:'3'},{k:'Diferencias',v:'1 no localizado · 1 dañado'},{k:'Trazabilidad',v:'Se mantiene con los paquetes originales'}]},
        {t:'Siguientes pasos',items:[{k:'No localizado',v:'Abre investigación de mercancía perdida'},{k:'Dañado',v:'Evaluación de reclamo'},{k:'Confirmado',v:'Distribución individual'},{k:'Aprobación',v:'Supervisor para diferencias'}]}],
      steps:{t:'Flujo de desconsolidación',items:['Carga recibida','Abierta','Contenido confirmado','Diferencias registradas','Lista para distribución'],action:'Avanzar desconsolidación',ok:'Desconsolidación avanzada y registrada en el historial de movimientos.'},
      note:'Cada paquete confirmado crea su propio evento de inventario; los no confirmados quedan abiertos como diferencias.'
    },
    transfers: {
      title:'Transferencias entre almacenes', sub:'Movimientos entre instalaciones con cadena de custodia y recepción en destino.',
      stats:[{k:'En tránsito',v:'——',d:'Referencia'},{k:'En espera de aprobación',v:'——',d:'Referencia'},{k:'Recibidas con diferencias',v:'——',d:'Requiere revisión'},{k:'Completadas este mes',v:'——',d:'Referencia'}],
      filters:['Todas','Borrador','Aprobada','Preparando','En tránsito','Recibida parcialmente','Recibida','Cancelada'],
      list:{t:'Transferencias',exp:true,cols:['Transferencia','Origen','Destino','Mercancía','Transportista','Vehículo','Salida','Estimada','Recibida','Diferencias','Estado'],rows:[
        {c:['TRF-2210','Hub Miami','Hub San Juan','—— unidades','Caribe Freight Lines','TRK-08','2026-07-26','2026-07-29','—','—'],st:'info',pill:'En tránsito'},
        {c:['TRF-2208','Hub Miami','Santo Domingo','—— unidades','Antillas Air Cargo','—','2026-07-25','2026-07-27','Parcial','2 unidades'],st:'warn',pill:'Recibida parcialmente'},
        {c:['TRF-2205','Hub San Juan','Hub Miami','—— unidades','Caribe Freight Lines','TRK-04','2026-07-22','2026-07-25','2026-07-25','—'],st:'ok',pill:'Recibida'},
        {c:['TRF-2203','Hub Miami','Hub San Juan','—— unidades','—','—','—','—','—','—'],st:'neutral',pill:'Borrador'}]},
      form:{t:'Nueva transferencia',fields:[{l:'Almacén de origen',ph:'Hub Miami',span:1},{l:'Almacén de destino',ph:'Hub San Juan',span:1},{l:'Mercancía',ph:'Paquetes, SKU o pallets',span:2},{l:'Transportista',ph:'Nombre del transportista',span:1},{l:'Vehículo',ph:'Placa o unidad',span:1},{l:'Fecha de salida',ph:'AAAA-MM-DD',span:1},{l:'Llegada estimada',ph:'AAAA-MM-DD',span:1},{l:'Documentos',ph:'Manifiesto, número de sello…',span:2}],submit:'Guardar transferencia',ok:'Transferencia guardada como borrador pendiente de aprobación.'},
      panels:[{t:'Cadena de custodia · TRF-2208',items:[{k:'Entrega',v:'C. Méndez · Miami'},{k:'Transportista',v:'Antillas Air Cargo'},{k:'Sello',v:'SL-9921'},{k:'Recibe',v:'L. Peña · Santo Domingo'},{k:'Registro',v:'Inmutable'}]},
        {t:'Diferencias · TRF-2208',items:[{k:'Esperado',v:'—— unidades'},{k:'Recibido',v:'—— unidades'},{k:'Diferencia',v:'2 unidades'},{k:'Investigación',v:'Abierta'},{k:'Aprobación',v:'Gerente de almacén'}]}],
      steps:{t:'Flujo de transferencia',items:['Borrador','Aprobada','Preparando','En tránsito','Recibida'],action:'Avanzar transferencia',ok:'Transferencia avanzada y registrada en el historial de movimientos.'},
      note:'Una transferencia con diferencias no puede cerrarse sin investigación y aprobación del gerente.'
    },
    pallets: {
      title:'Gestión de pallets', sub:'Armar, sellar y despachar pallets con historial completo de contenido.',
      scan:{t:'Agregar paquetes al pallet',hint:'Escanee el pallet y luego cada paquete',ph:'Escanee pallet o paquete',action:'Agregar al pallet',ok:'Paquete agregado',okLabel:'Agregado',failLabel:'Pallet sellado',empty:'Escanee primero el pallet.',now:'ahora',
        recent:[{code:'PLT-0412 → PKG-88601',at:'10:12',ok:true},{code:'PLT-0412 → PKG-88602',at:'10:13',ok:true},{code:'PLT-0410 → PKG-88603',at:'10:14',ok:false}]},
      list:{t:'Pallets',exp:true,cols:['Pallet','Cliente','Paquetes','Peso','Dimensiones','Ubicación','Sellado','Fotos','Estado'],rows:[
        {c:['PLT-0412','Distribuidora Caribe','—— paquetes','—— lbs','—— in','CON-02','No','2'],st:'info',pill:'En armado'},
        {c:['PLT-0410','Importadora RD','—— paquetes','—— lbs','—— in','DSP-01','Sí · SL-9930','3'],st:'ok',pill:'Listo para despacho'},
        {c:['PLT-0407','Retail Miami LLC','—— paquetes','—— lbs','—— in','—','Sí · SL-9925','3'],st:'neutral',pill:'Despachado'},
        {c:['PLT-0405','Textiles Santiago','—— paquetes','—— lbs','—— in','CON-01','No','1'],st:'warn',pill:'Pendiente de pesaje'}]},
      form:{t:'Datos del pallet · PLT-0412',fields:[{l:'Código de pallet',ph:'PLT-0412',span:1},{l:'Cliente',ph:'Cuenta propietaria',span:1},{l:'Peso',ph:'—— lbs',span:1},{l:'Dimensiones',ph:'L × A × H',span:1},{l:'Ubicación',ph:'CON-02',span:1},{l:'Número de sello',ph:'SL-9931',span:1}],submit:'Guardar pallet',ok:'Pallet guardado. Séllelo para habilitar el despacho.'},
      hist:{t:'Historial del pallet',cols:['Fecha','Pallet','Acción','Artículo','Usuario'],rows:[
        {c:['2026-07-27 10:13','PLT-0412','Paquete agregado','PKG-88602','C. Méndez']},
        {c:['2026-07-27 10:12','PLT-0412','Paquete agregado','PKG-88601','C. Méndez']},
        {c:['2026-07-27 09:50','PLT-0410','Sellado','SL-9930','C. Méndez']},
        {c:['2026-07-26 16:40','PLT-0407','Despachado','RT-4415','M. Rivas']}]},
      note:'Un pallet sellado no puede recibir ni liberar paquetes sin romper el sello, lo que se registra con motivo.'
    },
    containers: {
      title:'Contenedores y unidades de carga', sub:'Contenedores con sellos, mercancía asignada y documentación.',
      filters:['Todos','En carga','Sellado','En tránsito','En destino','Vacío'],
      list:{t:'Contenedores',exp:true,cols:['Contenedor','Tipo','Capacidad','Sello','Mercancía','Origen','Destino','Transportista','Carga','Salida','Estado'],rows:[
        {c:['CNT-40HC-1102','40 ft HC','—— ft³','SL-9940','—— pallets','Hub Miami','Santo Domingo','Caribe Freight Lines','2026-07-26','2026-07-27'],st:'info',pill:'En tránsito'},
        {c:['CNT-20ST-0884','20 ft ST','—— ft³','SL-9938','—— pallets','Hub Miami','Hub San Juan','Caribe Freight Lines','2026-07-25','2026-07-26'],st:'ok',pill:'En destino'},
        {c:['CNT-40RF-0451','40 ft reefer','—— ft³','—','—— pallets','Hub Miami','Santo Domingo','—','—','—'],st:'warn',pill:'En carga'},
        {c:['CNT-20ST-0870','20 ft ST','—— ft³','—','—','Hub Miami','—','—','—','—'],st:'neutral',pill:'Vacío'}]},
      panels:[{t:'Contenedor CNT-40RF-0451',items:[{k:'Tipo',v:'40 ft reefer · 2–8 °C'},{k:'Registro de temperatura',v:'Cada 4 horas'},{k:'Mercancía asignada',v:'Pallets de cadena de frío'},{k:'Sello',v:'Pendiente · se aplica al cerrar'},{k:'Documentos',v:'Manifiesto · lista de empaque'}]},
        {t:'Historial',items:[{k:'2026-07-27 08:10',v:'Inicio de carga'},{k:'2026-07-26 17:00',v:'Preenfriamiento verificado'},{k:'2026-07-26 15:20',v:'Contenedor inspeccionado'},{k:'Registro',v:'Inmutable'}]}],
      note:'Un contenedor no puede salir sin número de sello registrado y su documentación adjunta.'
    },
    cycle: {
      title:'Conteo cíclico', sub:'Conteos por zona con cantidad oculta, recuento y ajustes aprobados.',
      stats:[{k:'Conteos abiertos',v:'——',d:'Referencia'},{k:'Ubicaciones contadas',v:'——',d:'Referencia'},{k:'Diferencias',v:'——',d:'Requiere revisión'},{k:'Ajustes por aprobar',v:'——',d:'Referencia'}],
      filters:['Todos','Abiertos','Contando','En recuento','En espera de aprobación','Cerrados'],
      list:{t:'Conteo CC-0912 · zona B',exp:true,cols:['Ubicación','SKU o paquete','Cantidad física','Recuento','Diferencia','Responsable','Hora','Estado'],rows:[
        {c:['B-04-12','SKU-2201','——','—','—','L. Rosario','09:05'],st:'ok',pill:'Coincide'},
        {c:['B-04-14','PKG-88512','1','—','—','L. Rosario','09:07'],st:'ok',pill:'Coincide'},
        {c:['B-05-02','SKU-4102','——','——','—— faltantes','L. Rosario','09:12'],st:'bad',pill:'Diferencia'},
        {c:['B-05-03','SKU-4102','——','——','—','M. Rivas','09:18'],st:'warn',pill:'Recontado'}]},
      form:{t:'Nuevo conteo',fields:[{l:'Almacén',ph:'Hub Miami',span:1},{l:'Zona',ph:'B',span:1},{l:'Ubicaciones',ph:'Rango o selección',span:1},{l:'Equipo de conteo',ph:'Personas asignadas',span:1},{l:'Conteo a ciegas',ph:'Cantidad esperada oculta',span:1},{l:'Fecha programada',ph:'AAAA-MM-DD',span:1}],submit:'Crear conteo',ok:'Conteo creado con las cantidades esperadas ocultas.'},
      panels:[{t:'Reglas del conteo',items:[{k:'Conteo a ciegas',v:'La cantidad esperada no se muestra'},{k:'Diferencia',v:'Requiere recuento por otra persona'},{k:'Ajuste',v:'Solo con aprobación del supervisor'},{k:'Movimientos',v:'Bloqueados en la zona durante el conteo'},{k:'Cierre',v:'Se registran responsable y aprobador'}]}],
      steps:{t:'Flujo del conteo',items:['Creado','Contando','Recuento','Ajustes aprobados','Cerrado'],action:'Avanzar conteo',ok:'Conteo avanzado y registrado en el historial de movimientos.'},
      note:'Un conteo no puede cerrarse con diferencias sin resolver ni ajustes sin aprobar.'
    },
    physical: {
      title:'Inventario físico general', sub:'Conteo total planificado con congelación de movimientos, equipos y reporte final.',
      stats:[{k:'Zonas planificadas',v:'——',d:'Referencia'},{k:'Zonas contadas',v:'——',d:'Referencia'},{k:'Diferencias',v:'——',d:'Requiere revisión'},{k:'Valor de ajustes',v:'$ ——',d:'Referencia'}],
      filters:['Planificación','Conteo','Recuento','Aprobación','Cerrado'],
      list:{t:'Inventario físico PI-2026-07',exp:true,cols:['Zona','Equipo','Conteo inicial','Recuento','Diferencias','Ajustes','Aprobado por','Estado'],rows:[
        {c:['A','Equipo 1','Completo','Completo','—— ítems','—— ítems','C. Méndez'],st:'ok',pill:'Cerrada'},
        {c:['B','Equipo 2','Completo','En proceso','—— ítems','Pendiente','—'],st:'warn',pill:'En recuento'},
        {c:['C','Equipo 3','En proceso','—','—','—','—'],st:'info',pill:'Contando'},
        {c:['D','Equipo 1','Sin iniciar','—','—','—','—'],st:'neutral',pill:'Planificada'}]},
      panels:[{t:'Planificación',items:[{k:'Fecha',v:'2026-07-31'},{k:'Congelación de movimientos',v:'06:00 – 14:00'},{k:'Equipos',v:'3 equipos · 9 personas'},{k:'Zonas',v:'A · B · C · D'},{k:'Firma',v:'Gerente de almacén y finanzas'}]},
        {t:'Cierre',items:[{k:'Reporte final',v:'Se genera al cerrar'},{k:'Ajustes',v:'Aprobados antes de aplicar'},{k:'Evidencia',v:'Hojas de conteo y fotos'},{k:'Firma de cierre',v:'Pendiente'}]}],
      steps:{t:'Flujo del inventario físico',items:['Planificado','Movimientos congelados','Contado','Recuento y diferencias','Cerrado con firma'],action:'Avanzar inventario',ok:'Inventario físico avanzado y registrado en el historial de movimientos.'},
      note:'Los movimientos permanecen congelados durante el conteo; lo recibido en esa ventana se registra por separado.'
    },
    adjust: {
      title:'Ajustes de inventario', sub:'Todo ajuste exige motivo, evidencia y aprobación, y nunca puede editarse después.',
      filters:['Todos','Aumento','Disminución','Ubicación','Estado','Lote','En espera de aprobación'],
      list:{t:'Ajustes',exp:true,cols:['Ajuste','Tipo','Artículo','Ubicación','Valor anterior','Valor nuevo','Motivo','Evidencia','Solicitado por','Aprobado por','Estado'],rows:[
        {c:['ADJ-W-0412','Disminución','SKU-4102','B-05-02','——','——','Diferencia de conteo CC-0912','Hoja de conteo','L. Rosario','—'],st:'warn',pill:'En espera de aprobación'},
        {c:['ADJ-W-0410','Cambio de estado','PKG-88603','DMG-02','Disponible','Dañado','Daño en desconsolidación','3 fotos','C. Méndez','C. Méndez'],st:'ok',pill:'Aprobado'},
        {c:['ADJ-W-0408','Ubicación','SKU-2201','A-01-03','A-01-05','A-01-03','Ubicación incorrecta detectada','Registro de escaneo','C. Méndez','C. Méndez'],st:'ok',pill:'Aprobado'},
        {c:['ADJ-W-0404','Corrección de lote','SKU-3310','D-01-04','LOT-2026-05','LOT-2026-06','Lote mal registrado en recepción','Documento de recepción','L. Rosario','C. Méndez'],st:'ok',pill:'Aprobado'}]},
      form:{t:'Nuevo ajuste',fields:[{l:'Tipo',ph:'Aumento, disminución, ubicación, estado, lote',span:1},{l:'Artículo',ph:'SKU o paquete',span:1},{l:'Ubicación',ph:'B-05-02',span:1},{l:'Valor nuevo',ph:'Cantidad, ubicación o estado',span:1},{l:'Motivo',ph:'Obligatorio · explique la causa',span:2},{l:'Evidencia',ph:'Hoja de conteo, fotos, documento',span:2}],submit:'Solicitar ajuste',ok:'Ajuste solicitado. Se aplica solo después de la aprobación.'},
      panels:[{t:'Límites de aprobación',items:[{k:'Hasta —— unidades',v:'Supervisor de almacén'},{k:'Más de —— unidades',v:'Gerente de almacén'},{k:'Valor sobre $ ——',v:'Gerente y finanzas'},{k:'Cambio a dañado',v:'Supervisor · se evalúa reclamo'},{k:'Registro',v:'Historial inmutable'}]}],
      note:'Los ajustes nunca sobrescriben el historial: el valor anterior queda registrado con su motivo y aprobador.'
    }
  };
})();
