// Arquitectura GPS: decisiones, datos y recuperación (321–330) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.ar3 = {
    shell: { portal:'Arquitectura · datos y recuperación', account:'TR3SLOG · Plataforma técnica', signout:'Cerrar sesión', searchPh:'Buscar tabla, campo, cola o correlation ID',
      demo:'Cifras de referencia', section:{dec:'Decisiones y cálculo',data:'Modelo de datos',res:'Resiliencia'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{sysadmin:'Administrador del sistema',arch:'Arquitecto de plataforma',devops:'DevOps y SRE',secadm:'Administrador de seguridad',backend:'Ingeniero de backend',mobile:'Ingeniero móvil',datadm:'Administrador de datos',qa:'Ingeniero de calidad',privadm:'Administrador de privacidad',ops:'Gerente de operaciones'} },
    nav: { decision:'Decisión de arquitectura', eta:'Servicio de ETA', recalc:'Recalculo de ruta', db:'Base de datos operacional', posmodel:'Modelo de posiciones', storage:'Almacenamiento por capas', routemodel:'Modelo de rutas y paradas', idempotency:'Control de idempotencia', dlq:'Cola de eventos fallidos', recovery:'Recuperación ante fallos' },
    common: { export:'Exportar', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo', copy:'Copiar',
      empty:'No hay registros para el criterio seleccionado.', emptyHint:'Ajuste los filtros o el rango de fechas.',
      errorT:'No se pudieron cargar los datos', errorHint:'El servicio no respondió. Código interno SRV-503.', retry:'Reintentar',
      offlineT:'Sin conexión', offlineHint:'Se muestran datos en caché; las acciones quedan en cola.',
      deniedT:'Esta vista está restringida a administradores técnicos', deniedHint:'El modelo de datos expone estructura, campos y colas; solo los roles técnicos autorizados pueden consultarlo.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada.', copied:'Contenido copiado.',
      restricted:'Vista técnica restringida' },

    decision: {
      title:'Decisión de arquitectura', sub:'Qué servicio cumple cada función, con la razón registrada. Una sola fuente maestra de posición.',
      list:{t:'Decisiones vigentes',exp:true,cols:['Función','Decisión','Alternativa considerada','Razón','Revisión'],rows:[
        {c:['Fuente de posición','Amazon Location Service Tracker','Modelo propio en base de datos','Filtrado, historial y evaluación de geocercas incluidos','Al superar —— posiciones por minuto'],st:'ok',pill:'Vigente'},
        {c:['Geocercas','Amazon Location Geofences con EventBridge','Cálculo propio en la ingestión','Evaluación administrada y eventos con entrega garantizada','Anual'],st:'ok',pill:'Vigente'},
        {c:['Ingestión','API Gateway con Lambda','ECS o Fargate desde el inicio','Costo por uso mientras el volumen sea variable','Al sostener —— solicitudes por segundo'],st:'ok',pill:'Vigente'},
        {c:['Tiempo real','AWS AppSync Events','WebSocket administrado por la plataforma','No gestionar conexiones ni escalado propio','Anual'],st:'ok',pill:'Vigente'},
        {c:['Posición actual y eventos','DynamoDB','Solo PostgreSQL','Lectura rápida y escritura constante','Anual'],st:'ok',pill:'Vigente'},
        {c:['Relaciones y facturación','Aurora PostgreSQL','Solo DynamoDB','Consultas relacionales y reportes','Anual'],st:'ok',pill:'Vigente'},
        {c:['Archivo e historial','Amazon S3','Retener todo en base de datos','Costo de conservación y exportaciones','Anual'],st:'ok',pill:'Vigente'},
        {c:['Visualización','Google Maps JavaScript','Mapas de Amazon Location','Control visual y familiaridad del equipo','Al cambiar el costo por carga'],st:'ok',pill:'Vigente'},
        {c:['Seguimiento gestionado','Google Fleet Engine','—','Solo si la escala y el presupuesto lo justifican','Etapa posterior'],st:'neutral',pill:'No implementado'},
        {c:['Observabilidad','CloudWatch y CloudTrail','Herramienta externa','Integración directa con los servicios usados','Anual'],st:'ok',pill:'Vigente'}]},
      panels:[{t:'Regla que no se negocia',items:[{k:'Fuentes maestras de posición',v:'Una sola: Amazon Location'},{k:'Google Maps',v:'Representación, nunca origen del dato'},{k:'Fleet Engine',v:'Integración futura y opcional'},{k:'Dos modelos de flota en paralelo',v:'No se permite'},{k:'Conciliación',v:'Requerida si algún día hay dos sistemas'}]},
        {t:'Cuándo se revisa una decisión',items:[{k:'Volumen sostenido',v:'Sobre el umbral declarado'},{k:'Costo por unidad',v:'Sobre el —— % del presupuesto'},{k:'Límite del servicio',v:'Cuota que no se puede ampliar'},{k:'Requisito nuevo',v:'Que la opción actual no cubra'},{k:'Cada revisión',v:'Queda registrada con fecha y responsable'}]}],
      note:'Cada decisión tiene su alternativa registrada y su condición de revisión. Así el cambio futuro se discute con el argumento original a la vista, no de memoria.'
    },
    eta: {
      title:'Servicio de ETA', sub:'El ETA es una estimación con hora de cálculo, fuente y nivel de confianza. Nunca se presenta como una promesa.',
      list:{t:'Qué se calcula',exp:false,cols:['Cálculo','Entradas','Frecuencia','Confianza'],rows:[
        {c:['ETA a la próxima parada','Posición, ruta, tráfico y tiempo detenido','Por posición aceptada','Alta con datos recientes'],st:'ok',pill:'Activo'},
        {c:['ETA al destino','Secuencia completa de paradas','Al cambiar la secuencia','Media'],st:'warn',pill:'Activo'},
        {c:['Distancia restante','Ruta y posición','Por posición aceptada','Alta'],st:'ok',pill:'Activo'},
        {c:['Tiempo detenido','Historial de posiciones','Continuo','Alta'],st:'ok',pill:'Activo'},
        {c:['Efecto del tráfico','Capa de tráfico del proveedor','Cada —— min','Media'],st:'warn',pill:'Activo'},
        {c:['Desvío','Comparación con la ruta planificada','Por posición aceptada','Alta'],st:'ok',pill:'Activo'},
        {c:['Ventana de entrega','Compromiso del envío','Al asignar','Dato contractual'],st:'ok',pill:'Activo'}]},
      panels:[{t:'Qué se guarda de cada cálculo',items:[{k:'ETA calculado',v:'Hora estimada de llegada'},{k:'Hora del cálculo',v:'Cuándo se produjo'},{k:'Fuente',v:'Servicio y datos usados'},{k:'Versión del cálculo',v:'Para comparar entre versiones'},{k:'Diferencia con el anterior',v:'Minutos de cambio'},{k:'Nivel de confianza',v:'Alto, medio o bajo'}]},
        {t:'Cuándo el ETA se marca como poco confiable',items:[{k:'Sin señal',v:'Se marca de inmediato'},{k:'Precisión baja',v:'Se muestra con margen'},{k:'Vehículo detenido sin motivo',v:'Se marca'},{k:'Ruta bloqueada',v:'Se marca y se avisa'},{k:'Sin datos de tráfico',v:'Se indica la fuente reducida'}]}],
      note:'Cada ETA guarda su hora de cálculo y su diferencia con el anterior. Sin eso, un cliente vería el ETA moverse sin poder saber cuándo se actualizó ni por qué.'
    },
    recalc: {
      title:'Recalculo de ruta', sub:'Se recalcula cuando algo cambia de verdad, no en cada posición. Recalcular sin necesidad cuesta dinero y confunde al conductor.',
      list:{t:'Activadores',exp:false,cols:['Activador','Umbral','Recalcula','Aviso'],rows:[
        {c:['Desvío del trazado','Sobre —— m durante —— s','Sí','Conductor y despachador'],st:'warn',pill:'Automático'},
        {c:['Tráfico','Cambio sobre —— min de impacto','Sí','Solo ETA'],st:'ok',pill:'Automático'},
        {c:['Parada cancelada','Cualquiera','Sí','Conductor'],st:'ok',pill:'Automático'},
        {c:['Parada nueva','Cualquiera','Sí','Conductor'],st:'ok',pill:'Con confirmación'},
        {c:['Vehículo detenido','Sobre —— min sin motivo registrado','No recalcula, alerta','Despachador'],st:'warn',pill:'Alerta'},
        {c:['Ruta bloqueada','Reporte del conductor o del proveedor','Sí','Conductor y despachador'],st:'bad',pill:'Automático'},
        {c:['Incidencia','Según severidad','Sí, si afecta el recorrido','Despachador'],st:'warn',pill:'Automático'},
        {c:['Cambio de prioridad','Decisión de despacho','Sí','Conductor'],st:'ok',pill:'Con confirmación'}]},
      panels:[{t:'Límites de recalculo',items:[{k:'Mínimo entre recalculos',v:'—— s'},{k:'Máximo por ruta y día',v:'—— recalculos'},{k:'Cambio visual',v:'Solo si la ruta cambia de forma perceptible'},{k:'Con el vehículo en movimiento',v:'El aviso se muestra, no se exige acción'},{k:'Costo',v:'Se registra por ruta para vigilar el consumo'}]},
        {t:'Qué no dispara un recalculo',items:[{k:'Cada posición recibida',v:'No'},{k:'Jitter en parada',v:'No'},{k:'Precisión baja',v:'No'},{k:'Cambio de ETA menor a —— min',v:'No'},{k:'Actualización de la vista del mapa',v:'No'}]}],
      note:'El límite de recalculos también protege al conductor: una ruta que se redibuja cada pocos segundos deja de ser una guía y se vuelve una distracción.'
    },
    db: {
      title:'Base de datos operacional', sub:'Cada conjunto de datos vive donde su patrón de uso lo justifica, con el aislamiento por organización como columna obligatoria.',
      list:{t:'Distribución de datos',exp:true,cols:['Conjunto','Motor','Patrón de acceso','Aislamiento','Retención'],rows:[
        {c:['Organizaciones y clientes','Aurora PostgreSQL','Relacional','Clave de organización','Mientras el contrato exista'],st:'ok',pill:'Definido'},
        {c:['Conductores y vehículos','Aurora PostgreSQL','Relacional','Clave de organización','Contrato más retención legal'],st:'ok',pill:'Definido'},
        {c:['Dispositivos','Aurora PostgreSQL','Relacional con historial','Clave de organización','—— años'],st:'ok',pill:'Definido'},
        {c:['Rutas y paradas','Aurora PostgreSQL','Relacional y reportes','Clave de organización','—— años'],st:'ok',pill:'Definido'},
        {c:['Envíos','Aurora PostgreSQL','Relacional y facturación','Clave de organización','—— años'],st:'ok',pill:'Definido'},
        {c:['Sesiones de rastreo','DynamoDB','Escritura y lectura por clave','Clave de partición por organización','—— días'],st:'ok',pill:'Definido'},
        {c:['Posición actual','DynamoDB','Escritura constante y lectura inmediata','Clave de partición por organización','Se sobrescribe'],st:'ok',pill:'Definido'},
        {c:['Posiciones normalizadas','DynamoDB con archivo en S3','Escritura por lote y lectura por rango','Clave de partición por organización','—— días y luego archivo'],st:'ok',pill:'Definido'},
        {c:['Eventos de geocerca','DynamoDB','Escritura por evento','Clave de partición por organización','—— días'],st:'ok',pill:'Definido'},
        {c:['Geocercas','Amazon Location y PostgreSQL','Definición y consulta','Colección por ambiente','Mientras estén activas'],st:'ok',pill:'Definido'},
        {c:['Permisos y accesos','Aurora PostgreSQL','Relacional y auditoría','Clave de organización','—— años'],st:'ok',pill:'Definido'},
        {c:['Incidencias','Aurora PostgreSQL','Relacional','Clave de organización','—— años'],st:'ok',pill:'Definido'},
        {c:['Exportaciones y archivo','Amazon S3','Escritura única y lectura restringida','Prefijo por organización','Según política de retención'],st:'ok',pill:'Definido'}]},
      note:'Ninguna consulta operacional se ejecuta sin la clave de organización. El aislamiento no depende de que el código recuerde filtrar, sino de la forma de la clave.'
    },
    posmodel: {
      title:'Modelo de posiciones GPS', sub:'Campos mínimos de una posición normalizada, con su marca de calidad y su fecha de eliminación.',
      code:{t:'Estructura del registro',tag:'position',caption:'retention_until se calcula al escribir; la eliminación no depende de un proceso que recuerde la fecha.',code:'position_id        uuid        identificador interno\norganization_id    uuid        clave de aislamiento y de partición\ndevice_id          uuid        dispositivo que envió la posición\ndriver_id          uuid        conductor del turno\nvehicle_id         uuid        vehículo asignado\nroute_id           uuid        ruta activa\nshipment_id        uuid        envío relacionado, cuando aplica\nlatitude           decimal     grados\nlongitude          decimal     grados\naccuracy_meters    decimal     precisión reportada\nspeed_mps          decimal     velocidad en metros por segundo\nheading_degrees    smallint    0 a 360\nrecorded_at        timestamp   hora de captura en el dispositivo\nreceived_at        timestamp   hora de llegada al servidor\nsequence_number    bigint      orden por dispositivo\nsource             enum        realtime | batch | recovered\nquality_status     enum        accepted | low_accuracy | implausible_speed | jitter_filtered\ntracker_status     enum        stored | filtered | failed | pending\nretention_until    date        fecha de eliminación calculada\ncreated_at         timestamp   escritura del registro'},
      list:{t:'Restricciones',exp:false,cols:['Campo','Restricción','Motivo'],rows:[
        {c:['organization_id','Obligatorio en toda consulta','Aislamiento de datos'],st:'ok',pill:'Obligatorio'},
        {c:['device_id con sequence_number','Único','Evita posiciones duplicadas'],st:'ok',pill:'Único'},
        {c:['recorded_at','No futuro','Integridad del recorrido'],st:'ok',pill:'Validado'},
        {c:['latitude y longitude','Rango válido','Descarta coordenadas imposibles'],st:'ok',pill:'Validado'},
        {c:['quality_status','No nulo','Toda posición lleva su marca'],st:'ok',pill:'Obligatorio'},
        {c:['retention_until','Calculado al escribir','La eliminación no depende de la memoria del proceso'],st:'ok',pill:'Obligatorio'},
        {c:['source','No nulo','Distingue tiempo real de recuperado'],st:'ok',pill:'Obligatorio'}]},
      note:'La diferencia entre recorded_at y received_at es lo que permite reconstruir un recorrido enviado por lotes sin presentar horas falsas.'
    },
    storage: {
      title:'Almacenamiento por capas', sub:'Tres capas con propósitos distintos: operar, investigar y conservar.',
      list:{t:'Capas',exp:false,cols:['Capa','Contenido','Latencia','Acceso','Duración'],rows:[
        {c:['Posición actual','Última posición por vehículo','Milisegundos','Operaciones y despacho','Se sobrescribe'],st:'ok',pill:'Caliente'},
        {c:['Historial reciente','Posiciones y eventos del período operativo','Milisegundos a segundos','Operaciones, soporte e investigación','—— días'],st:'ok',pill:'Tibia'},
        {c:['Historial archivado','Recorridos cerrados y exportaciones','Minutos','Cumplimiento y analíticas, con aprobación','—— meses'],st:'warn',pill:'Fría'}]},
      panels:[{t:'Uso de cada capa',items:[{k:'Mapa en vivo',v:'Posición actual'},{k:'Reproducción de ruta',v:'Historial reciente'},{k:'Investigación de incidencia',v:'Historial reciente'},{k:'Reclamo con disputa',v:'Historial reciente y archivado'},{k:'Analítica agregada',v:'Historial archivado'},{k:'Auditoría',v:'Registros de acceso, no coordenadas'}]},
        {t:'Reglas de tránsito entre capas',items:[{k:'De caliente a tibia',v:'Al recibir la posición siguiente'},{k:'De tibia a fría',v:'Al cerrar la ruta más —— días'},{k:'Al archivar',v:'Se reduce la precisión cuando ya no se necesita'},{k:'Al vencer la retención',v:'Eliminación programada con certificado'},{k:'Retención legal',v:'Suspende la eliminación en cualquier capa'}]}],
      note:'El acceso al historial archivado es restringido y queda registrado. Conservar más tiempo no significa que cualquiera pueda consultarlo cuando quiera.'
    },
    routemodel: {
      title:'Modelo de rutas y paradas', sub:'La ruta es el contenedor operacional al que se atan posiciones, eventos y evidencias.',
      code:{t:'Estructura de ruta y parada',tag:'route · stop',caption:'La secuencia de paradas se versiona: reordenar no borra la secuencia anterior.',code:'route\n  route_id           uuid\n  organization_id    uuid\n  vehicle_id         uuid\n  driver_id          uuid\n  service_date       date\n  status             enum   draft | published | active | finished | cancelled\n  origin_id          uuid   hub o almacén\n  destination_id     uuid\n  planned_distance   decimal\n  planned_duration   integer\n  sequence_version   integer\n  geofence_ids       uuid[]\n  created_at         timestamp\n\nstop\n  stop_id            uuid\n  route_id           uuid\n  shipment_id        uuid\n  sequence           integer\n  type               enum   pickup | delivery | transfer | hub | warehouse\n  window_start       time\n  window_end         time\n  status             enum   pending | arrived | completed | failed | skipped\n  eta                timestamp\n  eta_confidence     enum   high | medium | low\n  arrival_event_id   uuid   evento de geocerca que sugirió la llegada\n  proof_id           uuid   evidencia que confirmó el cierre\n  updated_at         timestamp'},
      list:{t:'Reglas del modelo',exp:false,cols:['Regla','Comportamiento','Motivo'],rows:[
        {c:['Una ruta por vehículo y turno','Se valida al publicar','Evita posiciones ambiguas'],st:'ok',pill:'Obligatoria'},
        {c:['Paradas con secuencia','Entero consecutivo','Orden operativo claro'],st:'ok',pill:'Obligatoria'},
        {c:['Reordenar paradas','Aumenta sequence_version','Conserva el orden anterior'],st:'ok',pill:'Versionado'},
        {c:['Cierre de parada','Requiere evidencia','La geocerca solo sugiere'],st:'bad',pill:'Obligatoria'},
        {c:['Ruta finalizada','Detiene el rastreo','Regla de privacidad'],st:'bad',pill:'Obligatoria'},
        {c:['Ruta cancelada','Conserva posiciones ya registradas','Trazabilidad'],st:'ok',pill:'Definida'},
        {c:['Geocercas de la ruta','Se fijan al publicar','Evita cambios silenciosos'],st:'ok',pill:'Definida'}]},
      note:'Cada parada guarda tanto el evento de geocerca que sugirió la llegada como la evidencia que la cerró. Son dos hechos distintos y se registran por separado.'
    },
    idempotency: {
      title:'Control de idempotencia', sub:'Reprocesar es normal en un sistema distribuido; duplicar datos no lo es.',
      list:{t:'Protecciones por tipo de operación',exp:false,cols:['Operación','Clave','Restricción','Al repetirse'],rows:[
        {c:['Posición individual','device_id y sequence_number','Índice único','Se responde duplicado sin escribir'],st:'ok',pill:'Protegida'},
        {c:['Lote de posiciones','Idempotency-Key del lote','Registro de lotes procesados','Se devuelve el resultado original'],st:'ok',pill:'Protegida'},
        {c:['Evento de geocerca','eventId del bus','Registro de eventos procesados','Se ignora'],st:'ok',pill:'Protegida'},
        {c:['Cambio de estado','stop_id y estado destino','Transición válida única','No se aplica dos veces'],st:'ok',pill:'Protegida'},
        {c:['Notificación','clave de notificación','Registro de envíos','No se reenvía'],st:'ok',pill:'Protegida'},
        {c:['Publicación en vivo','eventId','El cliente descarta duplicados','Sin efecto visible'],st:'ok',pill:'Protegida'},
        {c:['Cálculo de ETA','route_id y versión','Sobrescribe el mismo registro','Sin duplicados'],st:'ok',pill:'Protegida'},
        {c:['Reproceso manual','Identificador del reproceso','Registro de reprocesos','Resultado idéntico'],st:'ok',pill:'Protegida'}]},
      panels:[{t:'Registro de procesamiento',items:[{k:'Qué guarda',v:'Clave, resultado y hora'},{k:'Duración',v:'—— días, suficiente para reintentos'},{k:'Consulta',v:'Antes de escribir, no después'},{k:'Al expirar',v:'La restricción única sigue protegiendo'},{k:'Reproceso autorizado',v:'Requiere motivo y queda auditado'}]}],
      note:'Sin idempotencia, una reconexión del conductor duplicaría su recorrido y el reporte de kilómetros dejaría de servir para facturar o para investigar.'
    },
    dlq: {
      title:'Cola de eventos fallidos', sub:'Lo que no se pudo procesar queda visible y accionable. Nada falla en silencio.',
      stats:[{k:'Mensajes en cola',v:'——',d:'Requiere revisión'},{k:'Reintentos automáticos',v:'——',d:'Última hora'},{k:'Recuperados hoy',v:'——',d:'Referencia'},{k:'Con acción manual pendiente',v:'——',d:'Requiere acción'}],
      filters:['Todos','Ingestión','Geocercas','Publicación en vivo','Notificaciones','Con acción manual'],
      list:{t:'Mensajes fallidos',exp:true,cols:['Mensaje','Servicio','Error','Intentos','Próximo reintento','Fecha','Acción'],rows:[
        {c:['msg-0001','Ingestión','Timeout del tracker','—— de ——','En —— min','——:——'],st:'warn',pill:'Reintentando',act:'Ver payload'},
        {c:['msg-0002','Geocercas','Geocerca no encontrada','—— de ——','—','——:——'],st:'bad',pill:'Acción manual',act:'Revisar'},
        {c:['msg-0003','Publicación en vivo','Canal no autorizado','—— de ——','—','——:——'],st:'bad',pill:'Acción manual',act:'Revisar'},
        {c:['msg-0004','Notificaciones','Destinatario inválido','—— de ——','—','——:——'],st:'warn',pill:'Acción manual',act:'Corregir'},
        {c:['msg-0005','Ingestión','Error de validación','—— de ——','—','——:——'],st:'neutral',pill:'Descartado',act:'Ver motivo'},
        {c:['msg-0006','Geocercas','Evento fuera de orden','—— de ——','En —— min','——:——'],st:'warn',pill:'Reintentando',act:'Ver payload'}]},
      panels:[{t:'Campos de cada mensaje',items:[{k:'Evento y servicio',v:'Origen del fallo'},{k:'Error',v:'Mensaje normalizado y código'},{k:'Intentos',v:'Realizados y máximo'},{k:'Próximo reintento',v:'Con espera creciente'},{k:'Payload protegido',v:'Cifrado y con coordenadas reducidas'},{k:'Correlation ID',v:'Enlace con el flujo completo'},{k:'Estado',v:'Reintentando, acción manual o descartado'},{k:'Acción manual',v:'Reprocesar, corregir o descartar con motivo'}]}],
      note:'Un mensaje en esta cola siempre genera alarma. Una cola de fallos que nadie mira equivale a perder datos, solo que más despacio.'
    },
    recovery: {
      title:'Recuperación ante fallos', sub:'Cada falla tiene su estrategia declarada, su modo degradado y su forma de volver a la normalidad.',
      list:{t:'Fallas y estrategias',exp:true,cols:['Falla','Estrategia','Modo degradado','Qué sigue funcionando','Alarma'],rows:[
        {c:['API no disponible','Reintento con espera creciente en el dispositivo','La app almacena localmente','Captura GPS','Sí'],st:'bad',pill:'Cubierta'},
        {c:['Tracker no disponible','Cola temporal e interruptor de circuito','Sin evaluación de geocercas','Posición y mapa','Sí'],st:'warn',pill:'Cubierta'},
        {c:['AppSync no disponible','Los clientes pasan a consulta periódica','Mapa no en vivo','Consulta por API','Sí'],st:'warn',pill:'Cubierta'},
        {c:['Base de datos no disponible','Reintento y cola de fallos','Sin posición actual','Ingestión en cola','Sí'],st:'bad',pill:'Cubierta'},
        {c:['Google Maps no disponible','Vista alternativa en lista','Sin mapa','Lista y detalle','Sí'],st:'warn',pill:'Cubierta'},
        {c:['Error de geocerca','Reintento y registro','Llegadas solo por confirmación','Rastreo y rutas','Sí'],st:'warn',pill:'Cubierta'},
        {c:['Dispositivo sin conexión','Almacenamiento local y envío por lotes','Última posición marcada como antigua','Trabajo del conductor','Sí'],st:'warn',pill:'Cubierta'},
        {c:['Error parcial en el flujo','Reintento idempotente del paso fallido','Publicación o métricas retrasadas','Posición conservada','Sí'],st:'ok',pill:'Cubierta'},
        {c:['Duplicados','Restricciones únicas e idempotencia','Ninguno','Todo','No'],st:'ok',pill:'Cubierta'},
        {c:['Timeout','Reintento idempotente por secuencia','Confirmación retrasada','Todo','Sí'],st:'warn',pill:'Cubierta'}]},
      panels:[{t:'Mecanismos disponibles',items:[{k:'Reintentos con espera creciente',v:'Con variación aleatoria para no sincronizar picos'},{k:'Interruptor de circuito',v:'Corta llamadas a un servicio caído'},{k:'Cola temporal',v:'Conserva lo aceptado mientras se recupera'},{k:'Cola de fallos',v:'Último recurso, siempre con alarma'},{k:'Modo degradado',v:'Menos funciones, nunca datos falsos'},{k:'Recuperación idempotente',v:'Reprocesar sin duplicar'}]},
        {t:'Al recuperarse',items:[{k:'Orden de procesamiento',v:'Por hora de captura, no de llegada'},{k:'Aviso en pantalla',v:'Se informa que el servicio volvió'},{k:'Datos recuperados',v:'Marcados como tales en el mapa'},{k:'Revisión posterior',v:'Se documenta el incidente'}]}],
      note:'El modo degradado siempre dice qué dejó de funcionar. Preferimos una vista con menos funciones y honesta antes que una vista completa con datos inventados.'
    }
  };
})();
