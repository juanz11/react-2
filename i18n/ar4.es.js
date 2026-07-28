// Arquitectura GPS: observabilidad, secretos y entrega (331–340) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.ar4 = {
    shell: { portal:'Arquitectura · observabilidad y entrega', account:'TR3SLOG · Plataforma técnica', signout:'Cerrar sesión', searchPh:'Buscar métrica, alarma, secreto o correlation ID',
      demo:'Cifras de referencia', section:{obs:'Observabilidad',sec:'Secretos y auditoría',del:'Entrega y ambientes'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{sysadmin:'Administrador del sistema',arch:'Arquitecto de plataforma',devops:'DevOps y SRE',secadm:'Administrador de seguridad',backend:'Ingeniero de backend',mobile:'Ingeniero móvil',datadm:'Administrador de datos',qa:'Ingeniero de calidad',privadm:'Administrador de privacidad',ops:'Gerente de operaciones'} },
    nav: { logs:'Registros centralizados', metrics:'Métricas', alarms:'Alarmas operacionales', correlation:'Correlation IDs', audit:'Auditoría técnica', secrets:'Gestión de secretos', iac:'Infraestructura como código', envs:'Ambientes', tests:'Pruebas de arquitectura', health:'Centro de salud de rastreo' },
    common: { export:'Exportar', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo', copy:'Copiar',
      empty:'No hay registros para el criterio seleccionado.', emptyHint:'Ajuste los filtros o el rango de fechas.',
      errorT:'No se pudieron cargar los datos', errorHint:'El servicio no respondió. Código interno SRV-503.', retry:'Reintentar',
      offlineT:'Sin conexión', offlineHint:'Se muestran datos en caché; las acciones quedan en cola.',
      deniedT:'Esta vista está restringida a administradores técnicos', deniedHint:'La observabilidad expone registros, secretos y definiciones de infraestructura; solo los roles técnicos autorizados pueden consultarla.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada.', copied:'Contenido copiado.',
      restricted:'Vista técnica restringida' },

    logs: {
      title:'Registros centralizados', sub:'Un solo lugar para consultar los registros de todos los servicios del rastreo, sin coordenadas innecesarias.',
      filters:['Todos','Últimos 15 min','Última hora','Errores','Autenticación','Eliminaciones'],
      list:{t:'Grupos de registros',exp:true,cols:['Grupo','Origen','Contenido','Retención','Coordenadas','Nivel'],rows:[
        {c:['api-gateway','Amazon API Gateway','Solicitudes, códigos y latencia','—— días','No','INFO y ERROR'],st:'ok',pill:'Activo'},
        {c:['ingestion','AWS Lambda','Validación, resultado y correlation ID','—— días','Solo si el rechazo es por calidad','INFO y ERROR'],st:'ok',pill:'Activo'},
        {c:['appsync','AWS AppSync','Suscripciones, publicaciones y rechazos','—— días','No','INFO y ERROR'],st:'ok',pill:'Activo'},
        {c:['geofence-processing','Lambda y EventBridge','Eventos y acciones generadas','—— días','Reducidas a sector','INFO y ERROR'],st:'ok',pill:'Activo'},
        {c:['events','EventBridge','Entrega y fallos de eventos','—— días','No','INFO y ERROR'],st:'ok',pill:'Activo'},
        {c:['database','Aurora y DynamoDB','Errores, lentitud y saturación','—— días','No','WARN y ERROR'],st:'ok',pill:'Activo'},
        {c:['auth','Autenticación de dispositivos','Éxitos y fallos, sin credenciales','—— días','No','INFO y WARN'],st:'ok',pill:'Activo'},
        {c:['mobile-errors','Aplicación del conductor','Fallos del cliente y versión','—— días','No','ERROR'],st:'warn',pill:'Activo'},
        {c:['google-integration','Google Maps','Errores y consumo de cuota','—— días','No','WARN y ERROR'],st:'ok',pill:'Activo'},
        {c:['deletion','Procesos de eliminación','Qué se eliminó y con qué política','—— años','No','INFO'],st:'ok',pill:'Activo'}]},
      panels:[{t:'Reglas de contenido',items:[{k:'Coordenadas completas',v:'Solo cuando son imprescindibles'},{k:'Credenciales y tokens',v:'Nunca'},{k:'Datos personales',v:'Identificadores internos, no nombres'},{k:'Payload de error',v:'Recortado y sin campos sensibles'},{k:'Consulta',v:'Registrada como acceso técnico'},{k:'Patrones a métrica',v:'Los errores frecuentes se convierten en métrica'}]}],
      note:'Los registros técnicos no son un segundo historial de ubicaciones. Cuando una coordenada no es necesaria para diagnosticar, no se escribe.'
    },
    metrics: {
      title:'Métricas', sub:'Trece métricas con su unidad, su dimensión y su uso declarado. Lo que no se usa para decidir, no se mide.',
      list:{t:'Métricas registradas',exp:true,cols:['Métrica','Unidad','Dimensiones','Para qué se usa','Alarma'],rows:[
        {c:['Posiciones recibidas','Cantidad por minuto','Organización, ambiente','Volumen y detección de caídas','Sí'],st:'ok',pill:'Activa'},
        {c:['Posiciones rechazadas','Cantidad y porcentaje','Motivo, organización','Calidad de datos y problemas de app','Sí'],st:'ok',pill:'Activa'},
        {c:['Latencia de ingestión','Milisegundos','Tramo, ambiente','Experiencia en el mapa','Sí'],st:'ok',pill:'Activa'},
        {c:['Precisión GPS','Metros, percentiles','Organización, plataforma','Calidad de dispositivos','No'],st:'ok',pill:'Activa'},
        {c:['Dispositivos sin conexión','Cantidad','Organización','Operación y soporte','Sí'],st:'ok',pill:'Activa'},
        {c:['Errores de autenticación','Cantidad','Dispositivo, motivo','Seguridad','Sí'],st:'ok',pill:'Activa'},
        {c:['Eventos de geocerca','Cantidad','Tipo, geocerca','Operación y verificación','Sí'],st:'ok',pill:'Activa'},
        {c:['Fallos de publicación','Cantidad','Canal','Salud del tiempo real','Sí'],st:'ok',pill:'Activa'},
        {c:['Conexiones en vivo','Cantidad','Organización, rol','Capacidad y costo','Sí'],st:'ok',pill:'Activa'},
        {c:['Errores de mapas','Cantidad','Tipo, dominio','Salud de la visualización','Sí'],st:'ok',pill:'Activa'},
        {c:['Reintentos','Cantidad','Servicio','Estabilidad','Sí'],st:'ok',pill:'Activa'},
        {c:['Tamaño de colas','Cantidad de mensajes','Cola','Retraso y pérdida potencial','Sí'],st:'ok',pill:'Activa'},
        {c:['Uso por organización','Posiciones y llamadas','Organización','Costo y facturación interna','No'],st:'ok',pill:'Activa'}]},
      panels:[{t:'Cómo se leen',items:[{k:'Percentiles',v:'Se usa p95, no promedio, para latencia'},{k:'Comparación',v:'Contra la misma hora de la semana anterior'},{k:'Granularidad',v:'Un minuto para operación, una hora para costo'},{k:'Retención de métricas',v:'—— días con detalle, luego agregadas'},{k:'Por organización',v:'Sin exponer datos de una organización a otra'}]}],
      note:'La latencia se vigila por percentil 95 y no por promedio: el promedio esconde justamente a los conductores y clientes que están viendo el mapa lento.'
    },
    alarms: {
      title:'Alarmas operacionales', sub:'Diez alarmas con umbral, destinatario y acción esperada. Una alarma sin acción se elimina.',
      stats:[{k:'Alarmas configuradas',v:'——',d:'Producción'},{k:'Alarmas activas ahora',v:'——',d:'Referencia'},{k:'Silenciadas',v:'——',d:'Con vencimiento'},{k:'Sin actividad en —— días',v:'——',d:'Candidatas a revisión'}],
      list:{t:'Alarmas definidas',exp:true,cols:['Alarma','Condición','Severidad','Destinatario','Acción esperada'],rows:[
        {c:['API con alta tasa de errores','5xx sobre —— % durante —— min','Alta','Guardia técnica','Revisar despliegue y dependencias'],st:'bad',pill:'Activa'},
        {c:['Latencia elevada','p95 sobre —— ms durante —— min','Alta','Guardia técnica','Revisar tracker y base de datos'],st:'bad',pill:'Activa'},
        {c:['Caída anormal de posiciones','—— % bajo la media de la hora','Alta','Guardia técnica y operaciones','Verificar app, red y turnos'],st:'bad',pill:'Activa'},
        {c:['Dispositivos sin actualizar','—— dispositivos sobre el umbral','Media','Operaciones','Contactar conductores'],st:'warn',pill:'Activa'},
        {c:['Fallos de AppSync','Publicaciones fallidas sobre —— %','Alta','Guardia técnica','Revisar servicio y cuotas'],st:'bad',pill:'Activa'},
        {c:['Cola de fallos con mensajes','Cualquier mensaje','Alta','Guardia técnica','Diagnosticar y reprocesar'],st:'bad',pill:'Activa'},
        {c:['Geocercas sin eventos','Sin eventos en —— h con rutas activas','Media','Operaciones y técnico','Verificar vinculación y filtros'],st:'warn',pill:'Activa'},
        {c:['Base de datos saturada','Capacidad sobre —— %','Alta','Guardia técnica','Escalar y revisar consultas'],st:'bad',pill:'Activa'},
        {c:['Fallos de autenticación','—— intentos en —— min','Alta','Seguridad','Investigar y bloquear si aplica'],st:'bad',pill:'Activa'},
        {c:['Costos anormales','Sobre el —— % del presupuesto diario','Media','Arquitectura y dirección','Revisar consumo por servicio'],st:'warn',pill:'Activa'}]},
      note:'Cada alarma declara quién la recibe y qué se espera que haga. Una alarma sin destinatario ni acción solo entrena al equipo a ignorar avisos.'
    },
    correlation: {
      title:'Correlation IDs y trazabilidad', sub:'Un identificador acompaña a la posición por todo el camino, de modo que un caso se puede seguir completo.',
      code:{t:'Propagación del identificador',tag:'X-Correlation-Id',caption:'El identificador lo genera la aplicación móvil y lo conservan todos los servicios del camino.',code:'Aplicación del conductor   X-Correlation-Id: 8f2c...  (generado en el dispositivo)\n        ↓\nAmazon API Gateway         conserva el encabezado y lo registra\n        ↓\nServicio de ingestión      lo escribe en el registro y en la posición\n        ↓\nAmazon Location Tracker    se guarda junto al resultado del tracker\n        ↓\nBase de datos              columna correlation_id en posición y eventos\n        ↓\nAppSync Events             viaja en el mensaje publicado\n        ↓\nMapa                       disponible en el detalle técnico\n        ↓\nCloudWatch                 permite reunir todos los registros del caso\n\n// Búsqueda de un caso completo\ncorrelationId = 8f2c...  → solicitud, validación, tracker, evento,\n                           publicación, latencia por tramo y errores'},
      list:{t:'Qué permite investigar',exp:false,cols:['Pregunta','Cómo se responde','Fuente'],rows:[
        {c:['¿Por qué no apareció esta posición en el mapa?','Se sigue el identificador tramo por tramo','Registros y métricas'],st:'ok',pill:'Resuelto'},
        {c:['¿Por qué se rechazó esta posición?','Motivo registrado en la ingestión','Registros'],st:'ok',pill:'Resuelto'},
        {c:['¿Por qué no se generó el evento de geocerca?','Resultado del tracker y del bus de eventos','Registros y eventos'],st:'ok',pill:'Resuelto'},
        {c:['¿Cuánto tardó de dispositivo a mapa?','Latencia por tramo del mismo identificador','Métricas'],st:'ok',pill:'Resuelto'},
        {c:['¿Quién consultó esta ubicación?','Registro de accesos con el mismo caso','Auditoría'],st:'ok',pill:'Resuelto'},
        {c:['¿Qué pasó con el lote del conductor?','Identificador de lote y resultado por posición','Registros'],st:'ok',pill:'Resuelto'}]},
      note:'Sin un identificador común, investigar una posición perdida obliga a cruzar registros por hora aproximada. Con él, el caso completo se recupera en una consulta.'
    },
    audit: {
      title:'Auditoría técnica', sub:'Toda acción sobre la arquitectura queda registrada: quién, qué, sobre qué recurso y con qué resultado.',
      filters:['Todas','Cambios de configuración','Accesos','Despliegues','Secretos','Eliminaciones'],
      list:{t:'Registro de auditoría',exp:true,cols:['Fecha','Usuario','Servicio','Acción','Recurso','Resultado','Valor anterior','Valor nuevo'],rows:[
        {c:['——-——-—— ——:——','—— ——','Amazon Location','Cambio de filtro','tr3slog-prod-fleet','Aplicado','Por tiempo','Por precisión y distancia'],st:'ok',pill:'Auditado'},
        {c:['——-——-—— ——:——','—— ——','Dispositivos','Revocación','device-0005','Aplicado','Activo','Revocado'],st:'ok',pill:'Auditado'},
        {c:['——-——-—— ——:——','—— ——','Captura GPS','Cambio de intervalo','org-001','Aplicado','—— s','—— s'],st:'ok',pill:'Auditado'},
        {c:['——-——-—— ——:——','—— ——','Secretos','Rotación de clave','google-maps-key','Aplicado','—','—'],st:'ok',pill:'Auditado'},
        {c:['——-——-—— ——:——','—— ——','Geocercas','Creación','geo-yard-north','Aplicado','—','Polígono'],st:'ok',pill:'Auditado'},
        {c:['——-——-—— ——:——','—— ——','AppSync','Intento de suscripción','canal de organización','Rechazado','—','—'],st:'bad',pill:'Denegado'},
        {c:['——-——-—— ——:——','—— ——','Retención','Eliminación programada','posiciones vencidas','Aplicado','—— registros','0'],st:'ok',pill:'Auditado'}]},
      panels:[{t:'Campos obligatorios',items:[{k:'Usuario',v:'Identidad autenticada, no una cuenta compartida'},{k:'Servicio y acción',v:'Normalizados'},{k:'Recurso',v:'Identificador exacto'},{k:'Resultado',v:'Aplicado, rechazado o parcial'},{k:'Fecha y hora',v:'Con zona horaria'},{k:'Correlation ID',v:'Cuando el cambio proviene de un flujo'},{k:'Organización',v:'Cuando el cambio la afecta'},{k:'IP y dispositivo',v:'Cuando corresponde'},{k:'Valor anterior y nuevo',v:'Sin incluir secretos'}]}],
      note:'El registro de auditoría no guarda el contenido de un secreto, solo que rotó, cuándo y por orden de quién. Auditar no debe crear una segunda copia del secreto.'
    },
    secrets: {
      title:'Gestión de secretos', sub:'Los secretos viven en un almacén administrado, con permisos mínimos y rotación programada.',
      list:{t:'Secretos administrados',exp:true,cols:['Secreto','Uso','Almacén','Rotación','Quién puede leerlo'],rows:[
        {c:['google-maps-browser-key','Carga del mapa en el navegador','Secrets Manager y variable protegida','Cada —— días','Servicio de configuración'],st:'ok',pill:'Restringido'},
        {c:['google-server-key','Servicios de Google desde el backend','Secrets Manager','Cada —— días','Solo el servicio backend'],st:'ok',pill:'Restringido'},
        {c:['device-token-signing','Firma de tokens de dispositivo','KMS','Cada —— días','Servicio de autenticación'],st:'ok',pill:'Restringido'},
        {c:['db-credentials','Acceso a Aurora PostgreSQL','Secrets Manager con rotación automática','Cada —— días','Servicios de datos'],st:'ok',pill:'Restringido'},
        {c:['webhook-secret','Firma de webhooks entrantes','Secrets Manager','Cada —— días','Servicio de integraciones'],st:'ok',pill:'Restringido'},
        {c:['appsync-api-key','Acceso administrativo a eventos','Secrets Manager','Cada —— días','Servicio de tiempo real'],st:'ok',pill:'Restringido'},
        {c:['export-encryption-key','Cifrado de exportaciones','KMS','Cada —— días','Servicio de exportación'],st:'ok',pill:'Restringido'}]},
      panels:[{t:'Reglas',items:[{k:'Secretos en el repositorio',v:'Prohibidos, verificado en cada cambio'},{k:'Secretos en la app móvil',v:'Prohibidos'},{k:'Permisos',v:'Mínimos y por servicio, no por equipo'},{k:'Separación por ambiente',v:'Un secreto por ambiente, sin reutilizar'},{k:'Lectura por personas',v:'Excepcional, con aprobación y registro'},{k:'Al sospechar filtración',v:'Rotación inmediata y revisión de accesos'}]},
        {t:'Qué se cifra con KMS',items:[{k:'Posiciones en reposo',v:'Clave gestionada por TR3SLOG'},{k:'Exportaciones',v:'Clave propia por organización cuando aplica'},{k:'Copias de seguridad',v:'Cifradas siempre'},{k:'Payloads en cola de fallos',v:'Cifrados'},{k:'Firmas de tokens',v:'Clave dedicada'}]}],
      note:'La clave del navegador existe porque debe llegar al cliente, y por eso está restringida por dominio y por API. Las claves de servidor nunca salen del backend.'
    },
    iac: {
      title:'Infraestructura como código', sub:'Producción no se configura a mano. Todo recurso del rastreo está definido y versionado.',
      list:{t:'Recursos definidos',exp:true,cols:['Recurso','Servicio','Definido en código','Cambio manual','Revisión requerida'],rows:[
        {c:['Puerta de entrada','API Gateway','Sí','Bloqueado','Dos revisores'],st:'ok',pill:'Versionado'},
        {c:['Ingestión','Lambda o ECS','Sí','Bloqueado','Dos revisores'],st:'ok',pill:'Versionado'},
        {c:['Trackers','Amazon Location','Sí','Bloqueado','Arquitectura'],st:'ok',pill:'Versionado'},
        {c:['Geocercas','Amazon Location','Definición sí, geometría por interfaz','Permitido con auditoría','Operaciones'],st:'warn',pill:'Mixto'},
        {c:['Bus de eventos','EventBridge','Sí','Bloqueado','Dos revisores'],st:'ok',pill:'Versionado'},
        {c:['Tiempo real','AppSync','Sí','Bloqueado','Dos revisores'],st:'ok',pill:'Versionado'},
        {c:['Bases de datos','Aurora y DynamoDB','Sí','Bloqueado','Datos y arquitectura'],st:'ok',pill:'Versionado'},
        {c:['Observabilidad','CloudWatch','Sí','Bloqueado','DevOps'],st:'ok',pill:'Versionado'},
        {c:['Permisos','IAM','Sí','Bloqueado','Seguridad'],st:'ok',pill:'Versionado'},
        {c:['Claves','KMS','Sí','Bloqueado','Seguridad'],st:'ok',pill:'Versionado'},
        {c:['Secretos','Secrets Manager','Definición sí, valores no','Valores por rotación','Seguridad'],st:'ok',pill:'Mixto'},
        {c:['Colas','SQS y cola de fallos','Sí','Bloqueado','DevOps'],st:'ok',pill:'Versionado'},
        {c:['Alarmas','CloudWatch Alarms','Sí','Bloqueado','DevOps'],st:'ok',pill:'Versionado'}]},
      panels:[{t:'Proceso de cambio',items:[{k:'Propuesta',v:'Cambio en el repositorio con descripción'},{k:'Vista previa',v:'Diferencias del plan revisadas antes de aplicar'},{k:'Revisión',v:'Dos revisores para producción'},{k:'Aplicación',v:'Automatizada, nunca desde una consola'},{k:'Registro',v:'Quién aprobó, qué cambió y cuándo'},{k:'Reversión',v:'Definida antes de aplicar'}]}],
      note:'Las geometrías de geocercas se editan desde la interfaz porque las define operaciones, no ingeniería. El cambio queda auditado igual que cualquier despliegue.'
    },
    envs: {
      title:'Ambientes', sub:'Cuatro ambientes separados en recursos, datos y credenciales. En development no hay ubicaciones reales.',
      list:{t:'Separación por ambiente',exp:true,cols:['Elemento','Development','Testing','Staging','Production'],rows:[
        {c:['Cuenta o recursos','Separados','Separados','Separados','Separados'],st:'ok',pill:'Aislado'},
        {c:['Base de datos','Sintética','Sintética','Anonimizada','Real'],st:'ok',pill:'Aislado'},
        {c:['Trackers','tr3slog-dev-fleet','tr3slog-test-fleet','tr3slog-staging-fleet','tr3slog-prod-fleet'],st:'ok',pill:'Aislado'},
        {c:['Geocercas','geo-dev','geo-test','geo-staging','geo-prod-miami'],st:'ok',pill:'Aislado'},
        {c:['Claves de mapas','Clave propia','Clave propia','Clave propia','Clave propia'],st:'ok',pill:'Aislado'},
        {c:['Endpoint de tiempo real','Propio','Propio','Propio','Propio'],st:'ok',pill:'Aislado'},
        {c:['Registros','Propios','Propios','Propios','Propios'],st:'ok',pill:'Aislado'},
        {c:['Alertas','Al equipo','Al equipo','Al equipo','A la guardia'],st:'ok',pill:'Aislado'},
        {c:['Ubicaciones reales','Prohibidas','Prohibidas','Anonimizadas','Reales'],st:'bad',pill:'Regla firme'},
        {c:['Datos de clientes','Sintéticos','Sintéticos','Anonimizados','Reales'],st:'bad',pill:'Regla firme'}]},
      panels:[{t:'Datos de prueba',items:[{k:'Origen',v:'Generados, nunca copiados de producción'},{k:'Marcado',v:'Identificadores con prefijo de prueba'},{k:'Coordenadas',v:'Zonas de prueba declaradas'},{k:'Conductores',v:'Perfiles ficticios'},{k:'Al detectar datos reales',v:'Se eliminan y se documenta el incidente'}]},
        {t:'Promoción entre ambientes',items:[{k:'Código',v:'El mismo artefacto sube por los ambientes'},{k:'Configuración',v:'Por ambiente, nunca dentro del artefacto'},{k:'Datos',v:'No se promueven'},{k:'Pruebas obligatorias',v:'Antes de staging y antes de producción'},{k:'Aprobación de producción',v:'Requiere responsable declarado'}]}],
      note:'Copiar datos de producción a development para “probar con datos reales” es exactamente lo que el módulo de privacidad prohíbe. Los datos de prueba se generan.'
    },
    tests: {
      title:'Pruebas de arquitectura GPS', sub:'Trece pruebas con su condición de aprobación. Un cambio no llega a producción sin ellas.',
      list:{t:'Pruebas definidas',exp:true,cols:['Prueba','Qué verifica','Condición de aprobación','Frecuencia'],rows:[
        {c:['Ingestión','Aceptación de posiciones válidas','—— % aceptadas con latencia bajo el objetivo','Cada cambio'],st:'ok',pill:'Automática'},
        {c:['Autenticación','Rechazo de tokens inválidos y revocados','Cero aceptaciones indebidas','Cada cambio'],st:'ok',pill:'Automática'},
        {c:['Duplicados','Mismo lote enviado dos veces','Cero registros duplicados','Cada cambio'],st:'ok',pill:'Automática'},
        {c:['Sin conexión','Captura sin red y envío posterior','Recorrido completo con horas de captura','Cada versión'],st:'ok',pill:'Automática'},
        {c:['Envío por lotes','Lote con posiciones válidas e inválidas','Resultado individual correcto','Cada cambio'],st:'ok',pill:'Automática'},
        {c:['Geocercas','Entrada y salida simuladas','Eventos generados una sola vez','Cada cambio'],st:'ok',pill:'Automática'},
        {c:['Reconexión','Corte de red en el cliente','Recuperación sin duplicados ni saltos','Cada versión'],st:'ok',pill:'Automática'},
        {c:['Tiempo real','Publicación y suscripción por canal','Cero mensajes en canales no autorizados','Cada cambio'],st:'ok',pill:'Automática'},
        {c:['Mapas','Carga y representación','Sin errores de clave ni de cuota','Cada versión'],st:'warn',pill:'Semiautomática'},
        {c:['Carga','—— posiciones por minuto sostenidas','Latencia p95 bajo el objetivo','Antes de cada temporada alta'],st:'warn',pill:'Programada'},
        {c:['Privacidad','Acceso desde cada rol','Cero accesos fuera de permiso','Cada cambio de permisos'],st:'bad',pill:'Obligatoria'},
        {c:['Retención','Vencimiento simulado','Eliminación con certificado','Mensual'],st:'ok',pill:'Programada'},
        {c:['Recuperación','Caída simulada de cada servicio','Modo degradado correcto y cero pérdidas','Trimestral'],st:'warn',pill:'Programada'}]},
      note:'La prueba de privacidad es bloqueante: si un rol accede a algo que no le corresponde, el cambio no avanza aunque todo lo demás funcione.'
    },
    health: {
      title:'Centro de salud de rastreo', sub:'Una sola pantalla para responder si el rastreo está funcionando y, si no, dónde se detuvo.',
      stats:[{k:'Estado general',v:'——',d:'Referencia'},{k:'Latencia dispositivo a mapa',v:'—— ms',d:'p95'},{k:'Última posición procesada',v:'Hace —— s',d:'Referencia'},{k:'Último evento de geocerca',v:'Hace —— s',d:'Referencia'},{k:'Último mensaje en vivo',v:'Hace —— s',d:'Referencia'},{k:'Mensajes en colas',v:'——',d:'Requiere revisión'},{k:'Alarmas abiertas',v:'——',d:'CloudWatch'},{k:'Disponibilidad del mes',v:'—— %',d:'Referencia'}],
      list:{t:'Componentes',exp:true,cols:['Componente','Estado','Latencia','Última actividad','Incidente abierto'],rows:[
        {c:['API de posiciones','Operativo','—— ms','Hace —— s','No'],st:'ok',pill:'Operativo'},
        {c:['Servicio de ingestión','Operativo','—— ms','Hace —— s','No'],st:'ok',pill:'Operativo'},
        {c:['Tracker','Operativo','—— ms','Hace —— s','No'],st:'ok',pill:'Operativo'},
        {c:['Geocercas y bus de eventos','Operativo','—— ms','Hace —— s','No'],st:'ok',pill:'Operativo'},
        {c:['Tiempo real','Operativo','—— ms','Hace —— s','No'],st:'ok',pill:'Operativo'},
        {c:['Base de datos','Operativo','—— ms','Hace —— s','No'],st:'ok',pill:'Operativo'},
        {c:['Colas','Con mensajes','—','Hace —— min','Sí'],st:'warn',pill:'Revisión'},
        {c:['Visualización de mapas','Cuota al —— %','—— ms','Hace —— s','No'],st:'warn',pill:'Vigilado'},
        {c:['Aplicación del conductor','Versión —— en —— % de dispositivos','—','Hace —— s','No'],st:'ok',pill:'Operativo'},
        {c:['Google Fleet Engine','Sin conectar','—','—','No'],st:'neutral',pill:'No implementado'}]},
      panels:[{t:'Historial de disponibilidad',items:[{k:'Mes actual',v:'—— %'},{k:'Mes anterior',v:'—— %'},{k:'Incidentes del mes',v:'——'},{k:'Tiempo medio de detección',v:'—— min'},{k:'Tiempo medio de recuperación',v:'—— min'},{k:'Incidente más largo',v:'—— min'}]}],
      note:'Esta pantalla existe para responder una pregunta concreta durante un incidente: ¿en qué componente se detuvo el camino de la posición? Todo lo demás es secundario.'
    }
  };
})();
