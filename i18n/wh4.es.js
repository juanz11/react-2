// Excepciones, devoluciones, despacho y custodia (155–162) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.wh4 = {
    shell: { portal:'Almacén · excepciones y despacho', account:'TR3SLOG · Gestión de almacenes', signout:'Cerrar sesión', searchPh:'Escanear o buscar paquete, muelle, carga o registro de custodia',
      demo:'Cifras de referencia', section:{exceptions:'Excepciones y retenciones',outbound:'Despacho y custodia'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{wmgr:'Gerente de almacén',wsup:'Supervisor de almacén',recv:'Auxiliar de recepción',invctl:'Controlador de inventario',picker:'Preparador',packer:'Empacador',disp:'Despachador',compliance:'Revisor de cumplimiento',finance:'Finanzas',sysadmin:'Administrador del sistema'} },
    nav: { damaged:'Mercancía dañada', lost:'Perdida o no localizada', hold:'Cuarentena y retención', returns:'Devoluciones al almacén', dispatch:'Gestión de despachos', docks:'Gestión de muelles', loading:'Carga de vehículos', custody:'Cadena de custodia' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste el almacén, la zona o el período para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio de almacén no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Los escaneos se guardan en el dispositivo y se sincronizan al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Las excepciones y el despacho están limitados a roles autorizados. Solicite acceso al gerente de almacén.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial de movimientos', auditNote:'Los registros de custodia y excepción son inmutables.',
      restricted:'Restringido a roles autorizados' },
    damaged: {
      title:'Mercancía dañada', sub:'Reportes de daño con evidencia, cliente afectado y acción recomendada.',
      stats:[{k:'Reportes abiertos',v:'——',d:'Referencia'},{k:'En espera de aprobación',v:'——',d:'Referencia'},{k:'Con reclamo vinculado',v:'——',d:'Referencia'},{k:'Valor estimado',v:'$ ——',d:'Referencia'}],
      filters:['Todos','En recepción','En almacenamiento','En manipulación','Con reclamo','Disposición pendiente'],
      list:{t:'Reportes de daño',exp:true,cols:['Reporte','Artículo','Ubicación','Tipo de daño','Fecha','Reportado por','Fotos','Valor estimado','Cliente','Acción recomendada','Reclamo','Estado'],rows:[
        {c:['DMG-0412','PKG-88603','DMG-02','Caja aplastada','2026-07-27','C. Méndez','3','$ ——','Importadora RD','Inspeccionar contenido · evaluar reclamo','CLM-1048'],st:'warn',pill:'En revisión'},
        {c:['DMG-0409','PKG-88399','DMG-02','Empaque húmedo','2026-07-26','R. Soto','2','$ ——','Retail Miami LLC','Reempacar · notificar al cliente','—'],st:'warn',pill:'En revisión'},
        {c:['DMG-0404','SKU-3402','DMG-01','Sello roto','2026-07-24','L. Rosario','4','$ ——','Importadora RD','Cuarentena · revisión de cumplimiento','CLM-1044'],st:'bad',pill:'En cuarentena'},
        {c:['DMG-0398','PKG-88301','—','Daño en manipulación','2026-07-20','M. Rivas','2','$ ——','Textiles Santiago','Compensación aprobada','CLM-1039'],st:'ok',pill:'Cerrado'}]},
      form:{t:'Nuevo reporte de daño',fields:[{l:'Artículo',ph:'Paquete o SKU',span:1},{l:'Ubicación',ph:'Dónde se detectó',span:1},{l:'Tipo de daño',ph:'Aplastado, húmedo, sello roto…',span:1},{l:'Valor estimado',ph:'$ ——',span:1},{l:'Fotografías',ph:'Mínimo 2 fotos',span:1},{l:'Acción recomendada',ph:'Reempacar, cuarentena, descartar…',span:1},{l:'Descripción',ph:'Qué ocurrió y cuándo se detectó',span:2}],submit:'Crear reporte',ok:'Reporte de daño creado con evidencia. La disposición requiere aprobación.'},
      panels:[{t:'Disposición final',items:[{k:'Reempacar',v:'Supervisor · cliente notificado'},{k:'Devolver al cliente',v:'Autorización del cliente'},{k:'Descartar',v:'Autorización del cliente y evidencia'},{k:'Compensación',v:'Decisión del reclamo'},{k:'Aprobación',v:'Gerente de almacén'}]}],
      note:'La mercancía dañada permanece en la zona DMG con movimientos restringidos hasta que exista una disposición aprobada.'
    },
    lost: {
      title:'Mercancía perdida o no localizada', sub:'Investigación desde el último escaneo conocido, con áreas revisadas y resolución.',
      stats:[{k:'Investigaciones abiertas',v:'——',d:'Referencia'},{k:'Localizadas',v:'——',d:'Referencia'},{k:'Escaladas',v:'——',d:'Requiere acción'},{k:'Con reclamo vinculado',v:'——',d:'Referencia'}],
      filters:['Todas','Abiertas','En búsqueda','Localizadas','Escaladas','Cerradas'],
      list:{t:'Investigaciones',exp:true,cols:['Caso','Artículo','Cliente','Última ubicación conocida','Último escaneo','Responsable del último escaneo','Detección','Áreas revisadas','Escalación','Reclamo','Estado'],rows:[
        {c:['LST-0212','PKG-88604','Importadora RD','CN-0421 · desconsolidación','2026-07-26 17:40','C. Méndez','2026-07-27','REC · CON · B','Supervisor','—'],st:'bad',pill:'En búsqueda'},
        {c:['LST-0209','SKU-4102','Textiles Santiago','B-05-02','2026-07-20 11:15','L. Rosario','2026-07-27','B · C','Supervisor','—'],st:'warn',pill:'Abierta'},
        {c:['LST-0204','PKG-88512','Distribuidora Caribe','B-04-14','2026-07-25 09:16','C. Méndez','2026-07-25','B','—','—'],st:'ok',pill:'Localizada'},
        {c:['LST-0198','PKG-88190','Retail Miami LLC','A-02-05','2026-07-10 14:20','R. Soto','2026-07-12','A · B · DSP','Gerente','CLM-1035'],st:'neutral',pill:'Cerrada · reclamo'}]},
      form:{t:'Investigación · LST-0212',fields:[{l:'Áreas revisadas',ph:'Zonas y ubicaciones revisadas',span:2},{l:'Evidencia revisada',ph:'Registro de escaneos, cámaras, hojas de conteo',span:2},{l:'Hallazgos',ph:'Descripción objetiva de lo verificado',span:2}],submit:'Guardar investigación',ok:'Notas de investigación guardadas en el expediente del caso.'},
      panels:[{t:'Rastro · PKG-88604',items:[{k:'Recibido',v:'2026-07-26 · CN-0421'},{k:'Último escaneo',v:'2026-07-26 17:40 · CON-02'},{k:'Paso esperado',v:'Ubicación'},{k:'Escaneo faltante',v:'Sin confirmación de ubicación'},{k:'Revisión de cámaras',v:'Solicitada'}]},
        {t:'Escalación y resolución',items:[{k:'Nivel 1',v:'Supervisor · 24 h'},{k:'Nivel 2',v:'Gerente de almacén · 48 h'},{k:'Nivel 3',v:'Se abre reclamo'},{k:'Aviso al cliente',v:'Al escalar a nivel 2'},{k:'Resolución',v:'Localizada o reclamo'}]}],
      steps:{t:'Flujo de investigación',items:['Detectada','En búsqueda','Evidencia revisada','Escalada','Resuelta'],action:'Avanzar investigación',ok:'Investigación avanzada y registrada en el historial del caso.'},
      note:'Las investigaciones registran hechos y áreas revisadas; nunca atribuyen culpa a un empleado sin una revisión formal.'
    },
    hold: {
      title:'Cuarentena y retención', sub:'Mercancía retenida por motivo, con movimientos no autorizados bloqueados.',
      filters:['Todos','Daño','Documentación incompleta','Producto restringido','Revisión aduanal','Disputa','Riesgo de seguridad','Pago pendiente','Verificación'],
      list:{t:'Mercancía retenida',exp:true,cols:['Artículo','Cliente','Ubicación','Motivo de retención','Retenida desde','Solicitada por','La liberación requiere','Movimientos','Estado'],rows:[
        {c:['UNP-0142','Sin identificar','HLD-01','Verificación requerida','2026-07-27','R. Soto','Confirmación del propietario','Bloqueados'],st:'warn',pill:'Retenida'},
        {c:['SKU-5008','Distribuidora Caribe','HLD-02','Producto restringido','2026-07-24','C. Herrera','Aprobación de cumplimiento','Bloqueados'],st:'warn',pill:'Retenida'},
        {c:['SKU-3402','Importadora RD','DMG-01','Daño','2026-07-24','L. Rosario','Decisión del reclamo','Bloqueados'],st:'bad',pill:'En cuarentena'},
        {c:['PKG-88477','Retail Miami LLC','HLD-01','Pago pendiente','2026-07-22','A. Peralta','Liberación de finanzas','Bloqueados'],st:'info',pill:'Retenida'},
        {c:['PKG-88355','Textiles Santiago','HLD-02','Revisión aduanal','2026-07-18','C. Herrera','Liberación aduanal','Bloqueados'],st:'info',pill:'Retenida'}]},
      form:{t:'Retener o liberar',fields:[{l:'Artículo',ph:'Paquete o SKU',span:1},{l:'Acción',ph:'Retener o liberar',span:1},{l:'Motivo',ph:'Obligatorio · categoría y detalle',span:2},{l:'Autorizado por',ph:'Rol que autoriza la liberación',span:2}],submit:'Registrar acción',ok:'Acción registrada. Los movimientos se actualizan solo tras la autorización.'},
      panels:[{t:'Reglas de bloqueo',items:[{k:'Picking',v:'Bloqueado'},{k:'Transferencia',v:'Bloqueada'},{k:'Despacho',v:'Bloqueado'},{k:'Reubicación dentro de la zona de retención',v:'Permitida con autorización'},{k:'Cada intento',v:'Registrado en la auditoría'}]},
        {t:'Liberación por motivo',items:[{k:'Daño',v:'Decisión del reclamo'},{k:'Producto restringido',v:'Revisor de cumplimiento'},{k:'Revisión aduanal',v:'Liberación aduanal'},{k:'Pago pendiente',v:'Finanzas'},{k:'Riesgo de seguridad',v:'Gerente y cumplimiento'}]}],
      note:'Un movimiento bloqueado no puede forzarse: el intento queda registrado y se requiere una autorización.'
    },
    returns: {
      title:'Devoluciones al almacén', sub:'Motivo, condición al recibir, inspección y destino final de la mercancía.',
      stats:[{k:'Devoluciones hoy',v:'——',d:'Referencia'},{k:'En espera de inspección',v:'——',d:'Referencia'},{k:'Por reubicar',v:'——',d:'Referencia'},{k:'Por descartar',v:'——',d:'Requiere aprobación'}],
      filters:['Todas','Entrega fallida','Destinatario rechazó','Error de dirección','Devolución del cliente','Dañada','En espera de inspección'],
      list:{t:'Devoluciones',exp:true,cols:['Devolución','Envío','Cliente','Motivo','Llegada','Condición','Fotos','Inspección','Acción','Responsable','Estado'],rows:[
        {c:['RET-1120','TR3-883540','Cliente individual','Entrega fallida','2026-07-27','Buena','2','Completa','Reubicar · reenviar','R. Soto'],st:'ok',pill:'Por reenviar'},
        {c:['RET-1118','TR3-883712','Retail Miami LLC','Destinatario rechazó','2026-07-27','Empaque dañado','3','Completa','Reempacar · notificar al cliente','R. Soto'],st:'warn',pill:'Por reempacar'},
        {c:['RET-1115','TR3-883411','Textiles Santiago','Error de dirección','2026-07-26','Buena','1','Pendiente','Reubicar','—'],st:'info',pill:'En espera de inspección'},
        {c:['RET-1109','TR3-883190','Distribuidora Caribe','Devolución del cliente','2026-07-24','Roto','4','Completa','Descartar · autorización del cliente','C. Méndez'],st:'bad',pill:'En espera de autorización'}]},
      form:{t:'Procesamiento · RET-1118',fields:[{l:'Condición al recibir',ph:'Buena, empaque dañado, roto…',span:1},{l:'Resultado de inspección',ph:'Aprobada, reempacar, descartar…',span:1},{l:'Nueva ubicación',ph:'A-01-05',span:1},{l:'Acción',ph:'Reubicar, reenviar, reembolsar, descartar',span:1},{l:'Notas',ph:'Qué se verificó y qué se decidió',span:2}],submit:'Registrar procesamiento',ok:'Devolución procesada y registrada en el historial de movimientos.'},
      panels:[{t:'Acciones disponibles',items:[{k:'Reubicar',v:'Regresa a almacenamiento'},{k:'Reenviar',v:'Nuevo envío para el cliente'},{k:'Reempacar',v:'Se cobra como servicio'},{k:'Reembolso',v:'Decisión de finanzas'},{k:'Descartar',v:'Requiere autorización del cliente'}]}],
      note:'Una devolución entra al inventario disponible solo después de la inspección; sin inspección permanece en el área de devoluciones.'
    },
    dispatch: {
      title:'Gestión de despachos', sub:'Órdenes listas asignadas a rutas, con escaneo de carga y confirmación de salida.',
      stats:[{k:'Listas para despacho',v:'——',d:'Referencia'},{k:'En carga',v:'——',d:'Referencia'},{k:'Salidas de hoy',v:'——',d:'Referencia'},{k:'Incidencias',v:'——',d:'Requiere acción'}],
      filters:['Todos','Listos','Asignados','En carga','Salidos','Con incidencia'],
      list:{t:'Despachos',exp:true,cols:['Despacho','Ruta','Vehículo','Conductor','Programado','Muelle','Órdenes','Documentos','Escaneo de carga','Responsable','Estado'],rows:[
        {c:['DSP-3312','RT-4419','Van 214','R. Núñez','08:00','Muelle 4','——','Completos','—— de ——','M. Rivas'],st:'info',pill:'En carga'},
        {c:['DSP-3310','RT-4420','Van 208','A. Bello','08:30','Muelle 5','——','Completos','Completo','M. Rivas'],st:'ok',pill:'Salido'},
        {c:['DSP-3308','RT-4421','Socio','Última Milla PR','09:00','Muelle 6','——','Pendientes','—','—'],st:'warn',pill:'En espera de documentos'},
        {c:['DSP-3305','TRF-2210','TRK-08','Caribe Freight Lines','06:30','Muelle 4','—— pallets','Completos','Completo','C. Méndez'],st:'ok',pill:'Salido'}]},
      scan:{t:'Escaneo de carga',hint:'Escanee cada paquete antes de cerrar el vehículo',ph:'Escanee paquete o pallet',action:'Confirmar carga',ok:'Artículo cargado',okLabel:'Cargado',failLabel:'No pertenece a esta ruta',empty:'Escanee primero un artículo.',now:'ahora',
        recent:[{code:'PKG-88601',at:'07:52',ok:true},{code:'PLT-0410',at:'07:50',ok:true},{code:'PKG-88477',at:'07:48',ok:false}]},
      panels:[{t:'Confirmación de salida',items:[{k:'Artículos escaneados',v:'—— de ——'},{k:'Peso total',v:'—— lbs'},{k:'Confirmación del conductor',v:'Pendiente'},{k:'Confirmación del supervisor',v:'Pendiente'},{k:'Hora de salida',v:'—'}]},
        {t:'Incidencias',items:[{k:'DSP-3308',v:'Documentos pendientes'},{k:'PKG-88477',v:'Retenido · pago pendiente'},{k:'Efecto',v:'Paquete excluido de la carga'},{k:'Responsable',v:'Despachador'}]}],
      steps:{t:'Flujo de despacho',items:['Órdenes listas','Ruta asignada','En carga','Confirmado por conductor y supervisor','Salido'],action:'Avanzar despacho',ok:'Despacho avanzado y registrado en el historial de movimientos.'},
      note:'Un vehículo no puede marcarse como salido sin documentos completos y ambas confirmaciones registradas.'
    },
    docks: {
      title:'Gestión de muelles', sub:'Reserva de muelles, control de llegada y tiempos de carga o descarga.',
      filters:['Todos','Libres','Reservados','En carga','En descarga','Con incidencia'],
      list:{t:'Muelles',exp:true,cols:['Muelle','Tipo','Reserva','Vehículo','Transportista','Llegada','Inicio','Fin','Tiempo de espera','Incidencias','Estado'],rows:[
        {c:['Muelle 1','Descarga','07:00 – 08:00','TRK-08','Caribe Freight Lines','07:05','07:12','08:02','7 min','—'],st:'ok',pill:'Completado'},
        {c:['Muelle 2','Descarga','08:00 – 09:00','—','Antillas Air Cargo','08:05','—','—','—— min','Llegada tardía'],st:'warn',pill:'En espera'},
        {c:['Muelle 4','Carga','07:30 – 08:30','Van 214','Flota propia','07:28','07:40','—','12 min','—'],st:'info',pill:'En carga'},
        {c:['Muelle 5','Carga','08:00 – 09:00','Van 208','Flota propia','07:55','08:05','08:35','10 min','—'],st:'ok',pill:'Completado'},
        {c:['Muelle 6','Carga','09:00 – 10:00','—','Última Milla PR','—','—','—','—','—'],st:'neutral',pill:'Reservado'}]},
      form:{t:'Nueva reserva',fields:[{l:'Muelle',ph:'Muelle 3',span:1},{l:'Tipo',ph:'Carga o descarga',span:1},{l:'Horario',ph:'09:00 – 10:00',span:1},{l:'Vehículo',ph:'Placa o unidad',span:1},{l:'Transportista',ph:'Nombre del transportista',span:1},{l:'Referencia',ph:'Despacho, recepción o transferencia',span:1}],submit:'Reservar muelle',ok:'Muelle reservado para el horario seleccionado.'},
      panels:[{t:'Tiempos',items:[{k:'Espera promedio',v:'—— min'},{k:'Descarga promedio',v:'—— min'},{k:'Carga promedio',v:'—— min'},{k:'Llegadas tardías hoy',v:'——'},{k:'Incidencias registradas',v:'——'}]}],
      note:'Un vehículo sin reserva entra en cola y se registra como llegada no planificada.'
    },
    loading: {
      title:'Carga de vehículos', sub:'Orden de carga por capacidad con verificación por escaneo y doble confirmación.',
      scan:{t:'Verificar carga por escaneo',hint:'Escanee en el orden de carga sugerido',ph:'Escanee paquete o pallet',action:'Confirmar artículo',ok:'Artículo verificado',okLabel:'Verificado',failLabel:'Fuera de orden',empty:'Escanee primero un artículo.',now:'ahora',
        recent:[{code:'PLT-0410',at:'07:41',ok:true},{code:'PKG-88601',at:'07:43',ok:true},{code:'PKG-88602',at:'07:44',ok:false}]},
      list:{t:'Carga · ruta RT-4419',exp:true,cols:['Orden','Artículo','Cliente','Parada','Peso','Posición','Verificado','Diferencia','Estado'],rows:[
        {c:['1','PLT-0410','Importadora RD','Última parada','—— lbs','Frente','Sí','—'],st:'ok',pill:'Cargado'},
        {c:['2','PKG-88601','Distribuidora Caribe','Parada 12','—— lbs','Medio','Sí','—'],st:'ok',pill:'Cargado'},
        {c:['3','PKG-88602','Distribuidora Caribe','Parada 3','—— lbs','Atrás','No','Fuera de orden'],st:'warn',pill:'Por revisar'},
        {c:['4','PKG-88605','Retail Miami LLC','Parada 1','—— lbs','Atrás','No','—'],st:'neutral',pill:'Pendiente'}]},
      panels:[{t:'Capacidad',items:[{k:'Vehículo',v:'Van 214'},{k:'Capacidad de peso',v:'—— lbs'},{k:'Peso cargado',v:'—— lbs'},{k:'Volumen utilizado',v:'—— %'},{k:'Paradas',v:'18'}]},
        {t:'Confirmaciones',items:[{k:'Orden de carga',v:'La última parada se carga primero'},{k:'Confirmación del conductor',v:'Pendiente'},{k:'Confirmación del supervisor',v:'Pendiente'},{k:'Hora de salida',v:'—'},{k:'Diferencias',v:'1 artículo fuera de orden'}]}],
      steps:{t:'Flujo de carga',items:['Carga preparada','Verificada por escaneo','Conductor confirma','Supervisor confirma','Salida'],action:'Avanzar carga',ok:'Carga avanzada y registrada en el historial de movimientos.'},
      note:'El orden de carga sigue la ruta en sentido inverso para que la primera parada sea lo último cargado; las desviaciones se registran.'
    },
    custody: {
      title:'Cadena de custodia', sub:'Quién entrega, quién recibe, cuándo, dónde y en qué condición. Nunca editable.',
      filters:['Todos','Recepción','Almacenamiento','Picking','Despacho','Transferencias','Devoluciones'],
      list:{t:'Registros de custodia',exp:true,cols:['Registro','Artículo','Acción','Entrega','Recibe','Fecha y hora','Ubicación','Condición','Firma','Foto','Dispositivo','Referencia del evento'],rows:[
        {c:['CUS-9921','PKG-88601','Carga','C. Méndez','R. Núñez','2026-07-27 07:43','Muelle 4','Buena','Capturada','1','SC-04','DSP-3312'],st:'ok',pill:'Registrado'},
        {c:['CUS-9918','PKG-88512','Ubicación','R. Soto','C. Méndez','2026-07-27 09:16','B-04-14','Buena','Capturada','1','SC-04','RCV-7712'],st:'ok',pill:'Registrado'},
        {c:['CUS-9914','PKG-88603','Traslado a daños','C. Méndez','L. Rosario','2026-07-27 10:05','DMG-02','Caja aplastada','Capturada','3','SC-02','DMG-0412'],st:'warn',pill:'Registrado'},
        {c:['CUS-9908','PLT-0407','Despacho','C. Méndez','M. Rivas','2026-07-26 16:40','Muelle 5','Sellado','Capturada','2','SC-01','DSP-3301'],st:'ok',pill:'Registrado'}]},
      panels:[{t:'Qué contiene cada registro',items:[{k:'Personas',v:'Quién entrega y quién recibe'},{k:'Momento',v:'Fecha y hora del dispositivo'},{k:'Lugar',v:'Ubicación o muelle'},{k:'Condición',v:'Descripción y fotografía'},{k:'Evidencia',v:'Firma y referencia del dispositivo'}]},
        {t:'Inmutabilidad',items:[{k:'Edición',v:'No es posible para ningún rol'},{k:'Corrección',v:'Nuevo registro que referencia al anterior'},{k:'Exportación',v:'Auditada'},{k:'Retención',v:'Según jurisdicción'},{k:'Acceso',v:'Solo roles autorizados'}]}],
      note:'La cadena de custodia solo admite adiciones: las correcciones se agregan como registros nuevos que referencian al original.'
    }
  };
})();
