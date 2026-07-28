// Arquitectura GPS: ingestión, dispositivos y trackers (301–310) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.ar1 = {
    shell: { portal:'Arquitectura · rastreo GPS', account:'TR3SLOG · Plataforma técnica', signout:'Cerrar sesión', searchPh:'Buscar dispositivo, tracker, endpoint o correlation ID',
      demo:'Cifras de referencia', section:{ingest:'Ingestión',devices:'Dispositivos y captura',tracker:'Amazon Location'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{sysadmin:'Administrador del sistema',arch:'Arquitecto de plataforma',devops:'DevOps y SRE',secadm:'Administrador de seguridad',backend:'Ingeniero de backend',mobile:'Ingeniero móvil',datadm:'Administrador de datos',qa:'Ingeniero de calidad',privadm:'Administrador de privacidad',ops:'Gerente de operaciones'} },
    nav: { dash:'Salud de la arquitectura', devices:'Registro de dispositivos', capture:'Configuración de captura', ingest:'API de ingestión', batch:'Envío por lotes', deviceauth:'Autenticación de dispositivos', validation:'Validación de ruta y turno', quality:'Filtrado de calidad GPS', tracker:'Gestión de trackers', trackersync:'Sincronización con el tracker' },
    common: { export:'Exportar', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo', copy:'Copiar',
      empty:'No hay registros para el criterio seleccionado.', emptyHint:'Ajuste los filtros o el rango de fechas.',
      errorT:'No se pudieron cargar los datos', errorHint:'El servicio no respondió. Código interno SRV-503.', retry:'Reintentar',
      offlineT:'Sin conexión', offlineHint:'Se muestran datos en caché; las acciones quedan en cola.',
      deniedT:'Esta vista está restringida a administradores técnicos', deniedHint:'La arquitectura de rastreo expone identificadores de dispositivos y servicios; solo los roles técnicos autorizados pueden consultarla.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada.', copied:'Contenido copiado.',
      restricted:'Vista técnica restringida' },

    dash: {
      title:'Salud de la arquitectura de rastreo', sub:'Estado de cada componente del camino que recorre una posición, desde el dispositivo del conductor hasta el mapa.',
      stats:[{k:'API de posiciones',v:'——',d:'Estado de referencia'},{k:'Trackers activos',v:'——',d:'Por ambiente'},{k:'Dispositivos conectados',v:'——',d:'Últimos —— min'},{k:'Posiciones por minuto',v:'——',d:'Referencia'},{k:'Conexiones en vivo',v:'——',d:'Suscripciones abiertas'},{k:'Eventos de geocerca',v:'——',d:'Últimos —— min'},{k:'Errores de ingestión',v:'——',d:'Últimos 60 min'},{k:'Latencia promedio',v:'—— ms',d:'Dispositivo a mapa'},{k:'Fallos de autenticación',v:'——',d:'Últimos 60 min'},{k:'Mensajes en cola de fallos',v:'——',d:'Requiere revisión'},{k:'Alarmas abiertas',v:'——',d:'CloudWatch'},{k:'Costo estimado del día',v:'—— USD',d:'Referencia'}],
      filters:['Producción','Staging','Development','Última hora','Últimas 24 h','Con errores'],
      list:{t:'Componentes del camino de una posición',exp:true,cols:['Componente','Servicio','Función','Última señal','Latencia','Estado'],rows:[
        {c:['Aplicación del conductor','Cliente móvil','Captura GPS y envío','Hace —— s','—— ms'],st:'ok',pill:'Operativo'},
        {c:['Puerta de entrada','Amazon API Gateway','Autenticación y límite de tasa','Hace —— s','—— ms'],st:'ok',pill:'Operativo'},
        {c:['Ingestión','AWS Lambda','Validación y normalización','Hace —— s','—— ms'],st:'ok',pill:'Operativo'},
        {c:['Tracker','Amazon Location Tracker','Almacenamiento y filtrado','Hace —— s','—— ms'],st:'ok',pill:'Operativo'},
        {c:['Geocercas','Amazon Location Geofences','Evaluación de entrada y salida','Hace —— s','—— ms'],st:'ok',pill:'Operativo'},
        {c:['Bus de eventos','Amazon EventBridge','Entrega de eventos ENTER y EXIT','Hace —— s','—— ms'],st:'ok',pill:'Operativo'},
        {c:['Actualizaciones en vivo','AWS AppSync Events','Publicación por WebSocket','Hace —— s','—— ms'],st:'ok',pill:'Operativo'},
        {c:['Base de datos operacional','DynamoDB y Aurora PostgreSQL','Posición actual y relaciones','Hace —— s','—— ms'],st:'ok',pill:'Operativo'},
        {c:['Visualización','Google Maps JavaScript','Representación del mapa','Hace —— s','—— ms'],st:'warn',pill:'Cuota al —— %'},
        {c:['Observabilidad','CloudWatch Logs y Metrics','Registros, métricas y alarmas','Hace —— s','—— ms'],st:'ok',pill:'Operativo'},
        {c:['Google Fleet Engine','Integración opcional','Seguimiento gestionado por Google','—','—'],st:'neutral',pill:'No implementado'}]},
      panels:[{t:'Alarmas y señales que se vigilan',items:[{k:'Caída anormal de posiciones',v:'—— % bajo la media horaria'},{k:'Latencia de ingestión',v:'Sobre —— ms durante —— min'},{k:'Errores 5xx del API',v:'Sobre —— % de solicitudes'},{k:'Dispositivos sin actualizar',v:'—— dispositivos sobre el umbral'},{k:'Cola de fallos con mensajes',v:'Cualquier mensaje genera alarma'},{k:'Fallos de autenticación',v:'—— intentos por dispositivo'},{k:'Geocercas sin eventos',v:'Sin eventos en —— h con rutas activas'},{k:'Costo diario',v:'Sobre el —— % del presupuesto'}]}],
      note:'Los valores son marcadores de referencia, no mediciones reales. El estado “No implementado” se muestra tal cual: Fleet Engine no está conectado y no debe aparecer como operativo.'
    },
    devices: {
      title:'Registro de dispositivos GPS', sub:'Un dispositivo solo envía posiciones si está registrado, verificado y asociado a un conductor, un vehículo y una organización.',
      stats:[{k:'Dispositivos activos',v:'——',d:'Referencia'},{k:'Pendientes de verificar',v:'——',d:'Requiere acción'},{k:'Suspendidos',v:'——',d:'Referencia'},{k:'Revocados este mes',v:'——',d:'Referencia'}],
      filters:['Todos','Activos','Pendientes','Suspendidos','Revocados','Expirados'],
      list:{t:'Dispositivos registrados',exp:true,cols:['Dispositivo','Conductor','Vehículo','Organización','Plataforma','Versión','Última conexión'],rows:[
        {c:['device-0001','—— ——','TR3-204','org-001','Android 14','4.—.—','Hace —— s'],st:'ok',pill:'Activo',act:'Revocar'},
        {c:['device-0002','—— ——','TR3-118','org-001','iOS 18','4.—.—','Hace —— s'],st:'ok',pill:'Activo',act:'Revocar'},
        {c:['device-0003','—— ——','TR3-090','org-001','Android 13','4.—.—','Hace —— min'],st:'warn',pill:'Pendiente',act:'Verificar'},
        {c:['device-0004','—— ——','TR3-231','org-002','Android 12','3.—.—','Hace —— h'],st:'warn',pill:'Suspendido',act:'Revisar'},
        {c:['device-0005','—— ——','—','org-002','iOS 17','3.—.—','Hace —— d'],st:'bad',pill:'Revocado',act:'Ver historial'},
        {c:['device-0006','—— ——','—','org-003','Android 11','2.—.—','Hace —— d'],st:'neutral',pill:'Expirado',act:'Renovar'}]},
      panels:[{t:'Datos del registro',items:[{k:'Identificador único',v:'Generado por la plataforma, no por la app'},{k:'Conductor asociado',v:'Uno a la vez'},{k:'Vehículo asociado',v:'Del turno vigente'},{k:'Organización',v:'Determina el aislamiento de datos'},{k:'Token del dispositivo',v:'De corta duración, renovable'},{k:'Fecha de activación',v:'Registrada al verificar'},{k:'Última conexión',v:'Actualizada en cada envío'},{k:'Historial de cambios',v:'Inmutable'}]},
        {t:'Ciclo de vida',items:[{k:'Pendiente',v:'Registrado, aún sin verificar'},{k:'Verificado',v:'Identidad del dispositivo confirmada'},{k:'Activo',v:'Puede enviar posiciones'},{k:'Suspendido',v:'Envíos rechazados temporalmente'},{k:'Revocado',v:'Credenciales invalidadas de inmediato'},{k:'Expirado',v:'Requiere nueva verificación'}]}],
      note:'Revocar un dispositivo invalida su token en el siguiente ciclo de validación, no al vencer el token. Las posiciones que envíe después se rechazan y quedan registradas como intento no autorizado.'
    },
    capture: {
      title:'Configuración de captura GPS', sub:'Las frecuencias y umbrales son configuración, no constantes en el código de la aplicación.',
      list:{t:'Parámetros de captura',exp:true,cols:['Parámetro','Valor inicial sugerido','Rango permitido','Ámbito','Efecto'],rows:[
        {c:['Intervalo en movimiento','Cada 5 a 15 s','3 a 60 s','Organización y ruta','Suavidad del seguimiento'],st:'ok',pill:'Configurable'},
        {c:['Intervalo detenido','Frecuencia reducida','30 a 300 s','Organización','Ahorro de batería y datos'],st:'ok',pill:'Configurable'},
        {c:['Intervalo en segundo plano','Frecuencia reducida','15 a 120 s','Plataforma','Depende del sistema operativo'],st:'ok',pill:'Configurable'},
        {c:['Precisión mínima aceptada','—— m','5 a 100 m','Organización','Descarta lecturas ruidosas'],st:'ok',pill:'Configurable'},
        {c:['Distancia mínima recorrida','—— m','5 a 200 m','Organización','Evita registros sin movimiento'],st:'ok',pill:'Configurable'},
        {c:['Tiempo máximo sin actualización','—— min','2 a 30 min','Organización','Umbral de “sin señal”'],st:'ok',pill:'Configurable'},
        {c:['Tamaño máximo del lote','—— posiciones','50 a 500','Plataforma','Límite del envío por lotes'],st:'ok',pill:'Configurable'},
        {c:['Espera entre reintentos','—— s con crecimiento','1 a 60 s','Plataforma','Evita saturar el API'],st:'ok',pill:'Configurable'},
        {c:['Política de batería','Reducir frecuencia bajo —— %','10 a 40 %','Dispositivo','Protege la jornada del conductor'],st:'warn',pill:'Con aviso'},
        {c:['Política sin conexión','Almacenar localmente','Hasta —— h','Plataforma','Se envía al recuperar red'],st:'ok',pill:'Configurable'}]},
      panels:[{t:'Cuándo se detiene la captura',items:[{k:'Ruta finalizada',v:'Se detiene de inmediato'},{k:'Turno cerrado',v:'Se detiene de inmediato'},{k:'Autorización revocada',v:'Se detiene de inmediato'},{k:'Sesión de rastreo cerrada',v:'Se detiene de inmediato'},{k:'Aplicación cerrada por el conductor',v:'Se detiene y se registra'},{k:'Fuera del horario autorizado',v:'No inicia'}]},
        {t:'Lo que la configuración no puede hacer',items:[{k:'Rastrear sin ruta activa',v:'No es configurable'},{k:'Captura continua fuera de turno',v:'No es configurable'},{k:'Desactivar el aviso de rastreo activo',v:'No es configurable'},{k:'Guardar posiciones más allá de la retención',v:'No es configurable'}]}],
      note:'Los intervalos se ajustan por organización y por ruta desde esta pantalla. Ningún cambio de configuración puede ampliar el alcance del rastreo definido en el módulo de privacidad.'
    },
    ingest: {
      title:'API de ingestión de posiciones', sub:'Un endpoint autenticado que valida cada posición antes de aceptarla. Lo que no pasa validación se rechaza con motivo.',
      code:{t:'Contrato del endpoint',tag:'POST /v1/tracking/positions',caption:'Autenticación por token de dispositivo de corta duración. Todas las respuestas incluyen correlationId.',code:'POST /v1/tracking/positions\nAuthorization: Bearer <device-token>\nX-Correlation-Id: <uuid>\nContent-Type: application/json\n\n{\n  "deviceId": "device-0001",\n  "driverId": "driver-0456",\n  "vehicleId": "vehicle-0789",\n  "routeId": "route-0001",\n  "organizationId": "org-001",\n  "latitude": 25.7617,\n  "longitude": -80.1918,\n  "accuracyMeters": 8.5,\n  "speedMetersPerSecond": 12.4,\n  "headingDegrees": 82,\n  "recordedAt": "2026-07-27T14:30:00Z",\n  "sequenceNumber": 10425\n}\n\n202 Accepted\n{\n  "status": "accepted",\n  "positionId": "pos-0000",\n  "qualityStatus": "accepted",\n  "correlationId": "<uuid>"\n}\n\n409 Conflict\n{\n  "status": "duplicate",\n  "reason": "SEQUENCE_ALREADY_PROCESSED",\n  "correlationId": "<uuid>"\n}'},
      list:{t:'Validaciones aplicadas en orden',exp:true,cols:['Validación','Regla','Motivo de rechazo','Respuesta'],rows:[
        {c:['Autenticación','Token válido y no revocado','UNAUTHENTICATED','401'],st:'bad',pill:'Rechaza'},
        {c:['Dispositivo autorizado','Registrado y activo','DEVICE_NOT_AUTHORIZED','403'],st:'bad',pill:'Rechaza'},
        {c:['Organización','Coincide con el dispositivo','ORGANIZATION_MISMATCH','403'],st:'bad',pill:'Rechaza'},
        {c:['Turno activo','Turno abierto para el conductor','SHIFT_NOT_ACTIVE','409'],st:'bad',pill:'Rechaza'},
        {c:['Ruta activa','Ruta asignada y no finalizada','ROUTE_NOT_ACTIVE','409'],st:'bad',pill:'Rechaza'},
        {c:['Coordenadas','Latitud y longitud en rango','INVALID_COORDINATES','422'],st:'bad',pill:'Rechaza'},
        {c:['Timestamp','No futuro ni anterior a —— h','INVALID_TIMESTAMP','422'],st:'bad',pill:'Rechaza'},
        {c:['Precisión','Bajo el umbral configurado','ACCURACY_BELOW_THRESHOLD','202'],st:'warn',pill:'Acepta y marca'},
        {c:['Secuencia','Número mayor al último procesado','SEQUENCE_OUT_OF_ORDER','202'],st:'warn',pill:'Acepta y ordena'},
        {c:['Duplicado','Misma secuencia ya procesada','SEQUENCE_ALREADY_PROCESSED','409'],st:'neutral',pill:'Descarta'},
        {c:['Velocidad improbable','Sobre —— km/h entre lecturas','IMPLAUSIBLE_SPEED','202'],st:'warn',pill:'Acepta y marca'},
        {c:['Tamaño del payload','Bajo el límite del API','PAYLOAD_TOO_LARGE','413'],st:'bad',pill:'Rechaza'}]},
      panels:[{t:'Lo que devuelve la aplicación al conductor',items:[{k:'Aceptada',v:'Sin mensaje visible'},{k:'Precisión baja',v:'Aviso de posición aproximada'},{k:'Turno o ruta inactivos',v:'“El rastreo no está autorizado ahora”'},{k:'Dispositivo no autorizado',v:'“Contacte al administrador”'},{k:'Error del servidor',v:'Se guarda localmente y se reintenta'},{k:'Detalles internos',v:'Nunca se exponen a la app'}]}],
      note:'Una posición rechazada no se pierde: queda registrada con su motivo y su correlation ID para poder investigarla, sin conservar coordenadas cuando el rechazo es por autenticación.'
    },
    batch: {
      title:'Envío por lotes', sub:'Cuando el conductor recupera conexión, la aplicación envía lo acumulado en orden cronológico y con resultado por posición.',
      code:{t:'Contrato del endpoint por lotes',tag:'POST /v1/tracking/positions/batch',caption:'La clave de idempotencia protege el lote completo; sequenceNumber protege cada posición.',code:'POST /v1/tracking/positions/batch\nAuthorization: Bearer <device-token>\nIdempotency-Key: batch-0001-device-0001\nX-Correlation-Id: <uuid>\n\n{\n  "batchId": "batch-0001",\n  "deviceId": "device-0001",\n  "positions": [\n    { "sequenceNumber": 10425, "recordedAt": "2026-07-27T14:30:00Z", "latitude": 25.7617, "longitude": -80.1918, "accuracyMeters": 8.5 },\n    { "sequenceNumber": 10426, "recordedAt": "2026-07-27T14:30:12Z", "latitude": 25.7629, "longitude": -80.1902, "accuracyMeters": 9.1 }\n  ]\n}\n\n207 Multi-Status\n{\n  "batchId": "batch-0001",\n  "accepted": 1,\n  "duplicated": 1,\n  "rejected": 0,\n  "results": [\n    { "sequenceNumber": 10425, "status": "accepted" },\n    { "sequenceNumber": 10426, "status": "duplicate", "reason": "SEQUENCE_ALREADY_PROCESSED" }\n  ],\n  "correlationId": "<uuid>"\n}'},
      list:{t:'Reglas del lote',exp:false,cols:['Regla','Comportamiento','Si falla'],rows:[
        {c:['Máximo de posiciones','Configurable, por defecto ——','Se responde 413 y la app divide el lote'],st:'ok',pill:'Definido'},
        {c:['Orden cronológico','Se ordena por recordedAt y secuencia','Las posiciones fuera de orden se reordenan'],st:'ok',pill:'Definido'},
        {c:['Identificador de lote','Único por dispositivo','Un reenvío con la misma clave no duplica nada'],st:'ok',pill:'Idempotente'},
        {c:['Resultado individual','Una entrada por posición','La app reintenta solo las fallidas'],st:'ok',pill:'Definido'},
        {c:['Duplicados','Se detectan por secuencia','Se informan sin considerarse error'],st:'neutral',pill:'Descarta'},
        {c:['Confirmación','La app borra lo aceptado','Sin confirmación no se borra nada local'],st:'ok',pill:'Definido'},
        {c:['Lote parcialmente fallido','Se acepta lo válido','Lo demás vuelve a la cola local'],st:'warn',pill:'Parcial'}]},
      panels:[{t:'Almacenamiento local del dispositivo',items:[{k:'Duración máxima',v:'Hasta —— h de posiciones'},{k:'Cifrado en el dispositivo',v:'Obligatorio'},{k:'Al cerrar el turno',v:'Se envía lo pendiente antes de cerrar'},{k:'Si no se puede enviar',v:'Se avisa al conductor y al despachador'},{k:'Al revocar el dispositivo',v:'Los datos locales se eliminan'},{k:'Reinstalación de la app',v:'Los datos locales no sobreviven'}]}],
      note:'El envío por lotes reconstruye el recorrido con las horas reales de captura, no con la hora de llegada al servidor. El mapa distingue esos tramos como recuperados.'
    },
    deviceauth: {
      title:'Autenticación de dispositivos', sub:'Tokens de corta duración, renovación firmada y revocación inmediata. La aplicación no guarda secretos permanentes.',
      steps:{t:'Flujo de credenciales',items:[
        {n:'1',t:'Registro del dispositivo',d:'El administrador registra el dispositivo y genera un código de activación de un solo uso.'},
        {n:'2',t:'Activación en la aplicación',d:'La app intercambia el código por un par de credenciales asociado al dispositivo y al conductor.'},
        {n:'3',t:'Emisión del token de acceso',d:'Token de corta duración con identificador de sesión, dispositivo y organización.'},
        {n:'4',t:'Firma de solicitudes',d:'Cada envío se firma; una firma inválida se rechaza sin consumir cuota de ingestión.'},
        {n:'5',t:'Renovación',d:'El token se renueva con la credencial de renovación antes de expirar, sin intervención del conductor.'},
        {n:'6',t:'Rotación',d:'Las credenciales de renovación rotan cada —— días y al cambiar de conductor o vehículo.'},
        {n:'7',t:'Revocación',d:'La revocación invalida token y renovación; el dispositivo debe volver a activarse.'}]},
      list:{t:'Controles',exp:false,cols:['Control','Regla','Registro'],rows:[
        {c:['Duración del token','—— minutos','Sesión registrada'],st:'ok',pill:'Activo'},
        {c:['Renovación','Credencial separada y de un solo uso','Cada renovación queda registrada'],st:'ok',pill:'Activo'},
        {c:['Asociación usuario y dispositivo','Un conductor por dispositivo a la vez','Cambio registrado'],st:'ok',pill:'Activo'},
        {c:['Revocación remota','Efecto en la siguiente validación','Motivo obligatorio'],st:'ok',pill:'Activo'},
        {c:['Validación de la aplicación','Versión mínima y firma de la app','Intentos de versiones antiguas registrados'],st:'ok',pill:'Activo'},
        {c:['Intentos fallidos','—— intentos por dispositivo y hora','Alerta de seguridad'],st:'warn',pill:'Con alarma'},
        {c:['Bloqueo por abuso','Bloqueo temporal creciente','Evento de seguridad'],st:'warn',pill:'Con alarma'},
        {c:['Secretos en la app','No se almacenan en texto plano','Verificado en revisión de versión'],st:'ok',pill:'Prohibido'}]},
      note:'Ningún secreto de servicio vive en la aplicación móvil. La app solo posee credenciales propias, revocables y limitadas a su dispositivo.'
    },
    validation: {
      title:'Validación de ruta y turno', sub:'Antes de aceptar una posición se comprueba que el rastreo esté autorizado en ese momento y para esa combinación.',
      list:{t:'Condiciones previas',exp:false,cols:['Condición','Comprobación','Si falla','Evento de seguridad'],rows:[
        {c:['Conductor autenticado','Sesión válida','Se rechaza la posición','No'],st:'bad',pill:'Obligatoria'},
        {c:['Dispositivo autorizado','Registro activo','Se rechaza y se registra','Sí'],st:'bad',pill:'Obligatoria'},
        {c:['Organización correcta','Coincide con el registro','Se rechaza y se registra','Sí'],st:'bad',pill:'Obligatoria'},
        {c:['Vehículo asignado','Asignación vigente','Se rechaza','No'],st:'bad',pill:'Obligatoria'},
        {c:['Ruta asignada','Ruta del turno','Se rechaza','No'],st:'bad',pill:'Obligatoria'},
        {c:['Ruta no finalizada','Estado distinto de finalizada','Se rechaza','No'],st:'bad',pill:'Obligatoria'},
        {c:['Turno activo','Turno abierto','Se rechaza','No'],st:'bad',pill:'Obligatoria'},
        {c:['Rastreo autorizado','Autorización vigente','Se rechaza y se registra','Sí'],st:'bad',pill:'Obligatoria'},
        {c:['Autorización no revocada','Sin revocación posterior','Se rechaza y se registra','Sí'],st:'bad',pill:'Obligatoria'}]},
      panels:[{t:'Qué se registra en el rechazo',items:[{k:'Motivo',v:'Código interno normalizado'},{k:'Dispositivo y organización',v:'Identificadores, no coordenadas'},{k:'Hora',v:'De recepción y de captura'},{k:'Correlation ID',v:'Para seguir el caso completo'},{k:'Coordenadas',v:'Solo si el rechazo es por calidad, no por autorización'}]},
        {t:'Qué recibe la aplicación',items:[{k:'Mensaje',v:'Genérico y accionable'},{k:'Detalles internos',v:'No se exponen'},{k:'Acción sugerida',v:'Revisar turno, ruta o contactar al administrador'},{k:'Datos locales',v:'Se conservan hasta resolver'},{k:'Reintento',v:'Solo cuando el motivo es transitorio'}]}],
      note:'Estas comprobaciones repiten en el servidor lo que la aplicación ya validó. La autorización nunca se decide únicamente en el dispositivo.'
    },
    quality: {
      title:'Filtrado de calidad GPS', sub:'El ruido se filtra antes de llegar al mapa y antes de evaluar geocercas, para no generar entradas falsas.',
      list:{t:'Reglas de calidad',exp:true,cols:['Situación','Detección','Acción','Marca de calidad'],rows:[
        {c:['Posición duplicada','Misma secuencia o mismo instante','Se descarta','duplicate'],st:'neutral',pill:'Descarta'},
        {c:['Salto GPS','Distancia imposible en el intervalo','Se descarta y se marca','jump_rejected'],st:'bad',pill:'Descarta'},
        {c:['Jitter en parada','Movimiento bajo el umbral','Se conserva una posición','jitter_filtered'],st:'ok',pill:'Filtra'},
        {c:['Precisión insuficiente','Sobre el umbral en metros','Se conserva marcada como aproximada','low_accuracy'],st:'warn',pill:'Marca'},
        {c:['Coordenadas imposibles','Fuera de rango o nulas','Se rechaza','invalid'],st:'bad',pill:'Rechaza'},
        {c:['Velocidad improbable','Sobre el máximo del tipo de vehículo','Se conserva marcada','implausible_speed'],st:'warn',pill:'Marca'},
        {c:['Dirección inválida','Fuera de 0 a 360 grados','Se normaliza','heading_normalized'],st:'ok',pill:'Corrige'},
        {c:['Timestamp futuro','Sobre —— s de desviación','Se rechaza','future_timestamp'],st:'bad',pill:'Rechaza'},
        {c:['Timestamp muy antiguo','Anterior a —— h','Se rechaza fuera del lote','stale_timestamp'],st:'bad',pill:'Rechaza'},
        {c:['Movimiento mínimo','Bajo la distancia configurada','No genera nueva posición','distance_filtered'],st:'ok',pill:'Filtra'}]},
      panels:[{t:'Filtrado del tracker',items:[{k:'Filtro por precisión',v:'Descarta lecturas por debajo del umbral'},{k:'Filtro por tiempo',v:'Conserva una posición por intervalo'},{k:'Filtro por distancia',v:'Conserva una posición por distancia recorrida'},{k:'Efecto en geocercas',v:'Menos entradas y salidas falsas'},{k:'Efecto en almacenamiento',v:'Menor volumen conservado'},{k:'Selección',v:'Un filtro por tracker y ambiente'}]},
        {t:'Regla de integridad',items:[{k:'Posición filtrada',v:'No se inventa una intermedia'},{k:'Tramo sin datos',v:'Se dibuja interrumpido'},{k:'Marca de calidad',v:'Viaja con la posición hasta el mapa'},{k:'Investigación',v:'Las descartadas se conservan aparte por —— días'}]}],
      note:'Filtrar es descartar lecturas poco confiables; nunca es rellenar el recorrido. Un tramo sin posiciones válidas se representa como interrumpido, no como línea recta.'
    },
    tracker: {
      title:'Gestión de trackers', sub:'Un tracker por ambiente y por alcance, con su filtro y sus geocercas. Los datos no se mezclan entre ambientes.',
      list:{t:'Trackers definidos',exp:true,cols:['Tracker','Ambiente','Filtro','Colección de geocercas','Retención de posiciones','Organizaciones'],rows:[
        {c:['tr3slog-prod-fleet','Production','Por precisión y distancia','geo-prod-miami','—— días','Todas las autorizadas'],st:'ok',pill:'Activo'},
        {c:['tr3slog-prod-partners','Production','Por tiempo','geo-prod-miami','—— días','Socios y transportistas'],st:'ok',pill:'Activo'},
        {c:['tr3slog-staging-fleet','Staging','Por precisión','geo-staging','—— días','Datos de prueba'],st:'ok',pill:'Activo'},
        {c:['tr3slog-dev-fleet','Development','Ninguno','geo-dev','—— días','Datos sintéticos'],st:'warn',pill:'Solo pruebas'},
        {c:['tr3slog-prod-venezuela','Production','Por precisión y distancia','—','—','—'],st:'neutral',pill:'No creado'}]},
      panels:[{t:'Operaciones sobre un tracker',items:[{k:'Crear',v:'Con ambiente, filtro y alcance declarados'},{k:'Vincular geocercas',v:'Una colección por tracker'},{k:'Consultar posición actual',v:'Por dispositivo autorizado'},{k:'Consultar historial',v:'Por rango y con permiso'},{k:'Cambiar filtro',v:'Requiere aprobación y queda registrado'},{k:'Desactivar',v:'Detiene la evaluación, conserva el historial'}]},
        {t:'Separación de ambientes',items:[{k:'Ubicaciones reales en development',v:'Prohibido'},{k:'Credenciales',v:'Separadas por ambiente'},{k:'Colecciones de geocercas',v:'Separadas por ambiente'},{k:'Registros y alarmas',v:'Separados por ambiente'},{k:'Datos de prueba',v:'Sintéticos y marcados como tales'}]}],
      note:'El tracker de Venezuela aparece como no creado porque el mercado aún no está activado. Ningún recurso de producción se crea antes de la aprobación correspondiente.'
    },
    trackersync: {
      title:'Sincronización con el tracker', sub:'Siete pasos por cada posición aceptada, con manejo explícito de errores parciales.',
      steps:{t:'Camino de una posición aceptada',items:[
        {n:'1',t:'Validar',d:'Autenticación, autorización, ruta, turno y calidad. Lo que no pasa se registra con motivo.'},
        {n:'2',t:'Normalizar',d:'Unidades, precisión, dirección y hora en formato único, con marca de calidad.'},
        {n:'3',t:'Enviar al tracker',d:'La posición se registra en Amazon Location Tracker, que aplica su filtro y evalúa geocercas.'},
        {n:'4',t:'Guardar el resultado',d:'Posición actual en DynamoDB y registro histórico con estado del tracker.'},
        {n:'5',t:'Publicar en vivo',d:'AppSync Events publica en los canales autorizados de la organización, la ruta y el vehículo.'},
        {n:'6',t:'Registrar métricas',d:'Latencia, precisión, resultado y volumen por organización en CloudWatch.'},
        {n:'7',t:'Recalcular si corresponde',d:'El ETA se recalcula solo cuando cambia lo suficiente para afectar la operación.'}]},
      list:{t:'Errores parciales',exp:false,cols:['Falla','Efecto','Recuperación','Se pierde la posición'],rows:[
        {c:['Tracker no disponible','No se evalúan geocercas','Cola temporal y reintento con espera creciente','No'],st:'warn',pill:'Degradado'},
        {c:['Base de datos no disponible','No hay posición actual','Reintento y alarma','No'],st:'bad',pill:'Bloqueante'},
        {c:['AppSync no disponible','El mapa no se actualiza en vivo','Los clientes pasan a consulta periódica','No'],st:'warn',pill:'Degradado'},
        {c:['EventBridge no disponible','Eventos de geocerca retrasados','Reintento y cola de fallos','No'],st:'warn',pill:'Degradado'},
        {c:['Métricas no disponibles','Se pierde visibilidad','Registro local y reenvío','No'],st:'neutral',pill:'Menor'},
        {c:['Timeout del tracker','Resultado desconocido','Reintento idempotente por secuencia','No'],st:'warn',pill:'Degradado'}]},
      note:'Una posición aceptada se conserva incluso si un paso posterior falla. El reintento es idempotente por número de secuencia, de modo que reprocesar nunca duplica el recorrido.'
    }
  };
})();
