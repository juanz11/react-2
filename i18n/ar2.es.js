// Arquitectura GPS: geocercas, eventos y tiempo real (311–320) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.ar2 = {
    shell: { portal:'Arquitectura · eventos y tiempo real', account:'TR3SLOG · Plataforma técnica', signout:'Cerrar sesión', searchPh:'Buscar geocerca, canal, evento o correlation ID',
      demo:'Cifras de referencia', section:{geo:'Geocercas y eventos',live:'Tiempo real',maps:'Visualización'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{sysadmin:'Administrador del sistema',arch:'Arquitecto de plataforma',devops:'DevOps y SRE',secadm:'Administrador de seguridad',backend:'Ingeniero de backend',mobile:'Ingeniero móvil',datadm:'Administrador de datos',qa:'Ingeniero de calidad',privadm:'Administrador de privacidad',ops:'Gerente de operaciones'} },
    nav: { geofences:'Gestión de geocercas', trackergeo:'Asociación tracker y geocercas', geoevents:'Procesamiento de eventos', geohistory:'Historial de eventos', live:'Servicio de tiempo real', channels:'Canales de eventos', wsconn:'Conexiones WebSocket', distribution:'Distribución de posiciones', gmaps:'Google Maps JavaScript', fleetengine:'Google Fleet Engine' },
    common: { export:'Exportar', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo', copy:'Copiar',
      empty:'No hay registros para el criterio seleccionado.', emptyHint:'Ajuste los filtros o el rango de fechas.',
      errorT:'No se pudieron cargar los datos', errorHint:'El servicio no respondió. Código interno SRV-503.', retry:'Reintentar',
      offlineT:'Sin conexión', offlineHint:'Se muestran datos en caché; las acciones quedan en cola.',
      deniedT:'Esta vista está restringida a administradores técnicos', deniedHint:'La arquitectura de eventos expone canales, dispositivos y servicios; solo los roles técnicos autorizados pueden consultarla.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada.', copied:'Contenido copiado.',
      restricted:'Vista técnica restringida' },

    geofences: {
      title:'Gestión de geocercas', sub:'Las geocercas describen lugares operativos. Entrar o salir de una genera un evento, no una entrega completada.',
      stats:[{k:'Geocercas activas',v:'——',d:'Producción'},{k:'Colecciones',v:'——',d:'Por ambiente'},{k:'Eventos hoy',v:'——',d:'Referencia'},{k:'Geocercas sin eventos',v:'——',d:'Requiere revisión'}],
      filters:['Todas','Almacenes','Hubs','Recogidos','Entregas','Zonas restringidas'],
      list:{t:'Geocercas definidas',exp:true,cols:['Geocerca','Tipo de lugar','Geometría','Radio o vértices','Colección','Eventos que genera'],rows:[
        {c:['geo-hub-miami-01','Hub','Polígono','—— vértices','geo-prod-miami','ENTER y EXIT'],st:'ok',pill:'Activa'},
        {c:['geo-wh-miami-01','Almacén','Polígono','—— vértices','geo-prod-miami','ENTER y EXIT'],st:'ok',pill:'Activa'},
        {c:['geo-pickup-zone-03','Recogido','Círculo','—— m','geo-prod-miami','ENTER'],st:'ok',pill:'Activa'},
        {c:['geo-delivery-sector-11','Entrega','Círculo','—— m','geo-prod-miami','ENTER'],st:'ok',pill:'Activa'},
        {c:['geo-restricted-port','Zona restringida','Multipolígono','—— áreas','geo-prod-miami','ENTER'],st:'warn',pill:'Con alerta'},
        {c:['geo-yard-north','Patio de vehículos','Polígono','—— vértices','geo-prod-miami','ENTER y EXIT'],st:'ok',pill:'Activa'},
        {c:['geo-service-area-mia','Área de servicio','Multipolígono','—— áreas','geo-prod-miami','EXIT'],st:'ok',pill:'Activa'},
        {c:['geo-border-operational','Frontera operacional','Polígono','—— vértices','geo-prod-miami','EXIT'],st:'warn',pill:'Con alerta'}]},
      panels:[{t:'Geometrías admitidas',items:[{k:'Círculo',v:'Centro y radio en metros'},{k:'Polígono',v:'Lista cerrada de vértices'},{k:'Multipolígono',v:'Varias áreas en una sola geocerca'},{k:'Precisión mínima',v:'Se evalúa solo con posiciones sobre el umbral'},{k:'Margen',v:'Radio ampliado —— m para evitar rebotes'}]},
        {t:'Qué no decide una geocerca',items:[{k:'Entrega completada',v:'Requiere prueba de entrega'},{k:'Recogido completado',v:'Requiere confirmación del conductor'},{k:'Cumplimiento de SLA',v:'Se calcula con eventos confirmados'},{k:'Cobro al cliente',v:'Nunca se dispara por geocerca'},{k:'Cierre de ruta',v:'Requiere acción explícita'}]}],
      note:'La geocerca indica proximidad, no cumplimiento. Marcar una entrega como completada por haber entrado a un radio produciría datos falsos y reclamos legítimos.'
    },
    trackergeo: {
      title:'Asociación entre tracker y geocercas', sub:'Un tracker evalúa las posiciones recibidas contra una colección de geocercas de su mismo ambiente.',
      list:{t:'Vinculaciones',exp:true,cols:['Tracker','Colección','Ambiente','Mercado','Dispositivos aplicables','Regla de evaluación','Vinculado desde'],rows:[
        {c:['tr3slog-prod-fleet','geo-prod-miami','Production','Miami','Flota propia','Toda posición sobre el umbral de precisión','——-——-——'],st:'ok',pill:'Activa'},
        {c:['tr3slog-prod-partners','geo-prod-miami','Production','Miami','Socios y transportistas','Solo geocercas de hub y almacén','——-——-——'],st:'ok',pill:'Activa'},
        {c:['tr3slog-staging-fleet','geo-staging','Staging','Pruebas','Dispositivos de prueba','Todas','——-——-——'],st:'ok',pill:'Activa'},
        {c:['tr3slog-dev-fleet','geo-dev','Development','Sintético','Dispositivos sintéticos','Todas','——-——-——'],st:'warn',pill:'Solo pruebas'},
        {c:['tr3slog-prod-venezuela','—','Production','Venezuela','—','—','—'],st:'neutral',pill:'No creada'}]},
      panels:[{t:'Reglas de la vinculación',items:[{k:'Un tracker, una colección',v:'Evita evaluaciones ambiguas'},{k:'Mismo ambiente',v:'Producción no evalúa geocercas de prueba'},{k:'Cambio de colección',v:'Requiere aprobación y queda registrado'},{k:'Alcance por tipo de geocerca',v:'Los socios ven menos geocercas'},{k:'Historial',v:'Cada vinculación y desvinculación se conserva'}]},
        {t:'Al desvincular',items:[{k:'Eventos nuevos',v:'Dejan de generarse'},{k:'Eventos anteriores',v:'Se conservan con su contexto'},{k:'Rutas activas',v:'Se avisa al despachador'},{k:'Motivo',v:'Obligatorio'}]}],
      note:'Cambiar la colección de geocercas de un tracker en producción altera qué llegadas se detectan. Por eso el cambio se aprueba antes y queda registrado con su motivo.'
    },
    geoevents: {
      title:'Procesamiento de eventos geográficos', sub:'Los eventos ENTER y EXIT llegan por el bus de eventos y se traducen en acciones operacionales acotadas.',
      code:{t:'Evento recibido',tag:'EventBridge · Amazon Location',caption:'El evento se enriquece con ruta, parada y organización antes de generar cualquier acción.',code:'{\n  "detail-type": "Location Geofence Event",\n  "source": "aws.geo",\n  "detail": {\n    "EventType": "ENTER",\n    "GeofenceId": "geo-hub-miami-01",\n    "DeviceId": "device-0001",\n    "SampleTime": "2026-07-27T14:30:00Z",\n    "Position": [-80.1918, 25.7617],\n    "Accuracy": { "Horizontal": 8.5 }\n  }\n}\n\n// Enriquecimiento interno\n{\n  "eventId": "evt-0000",\n  "correlationId": "<uuid>",\n  "organizationId": "org-001",\n  "routeId": "route-0001",\n  "stopId": "stop-0004",\n  "driverId": "driver-0456",\n  "vehicleId": "vehicle-0789",\n  "action": "ARRIVAL_SUGGESTED",\n  "requiresConfirmation": true\n}'},
      list:{t:'Acciones por evento',exp:false,cols:['Evento','Geocerca','Acción automática','Requiere confirmación','Notifica'],rows:[
        {c:['ENTER','Recogido','Sugerir llegada al recogido','Sí, del conductor','Despachador'],st:'warn',pill:'Sugerencia'},
        {c:['ENTER','Entrega','Sugerir llegada a la entrega','Sí, con prueba de entrega','Cliente y despachador'],st:'warn',pill:'Sugerencia'},
        {c:['EXIT','Hub','Registrar salida del hub','No','Despachador'],st:'ok',pill:'Automática'},
        {c:['ENTER','Almacén','Registrar llegada al almacén','No','Almacén'],st:'ok',pill:'Automática'},
        {c:['ENTER','Zona restringida','Generar alerta de severidad alta','No','Despachador y seguridad'],st:'bad',pill:'Alerta'},
        {c:['EXIT','Área de servicio','Generar alerta de cobertura','No','Despachador'],st:'warn',pill:'Alerta'},
        {c:['EXIT','Frontera operacional','Generar alerta y registrar','No','Operaciones'],st:'bad',pill:'Alerta'},
        {c:['ENTER','Patio de vehículos','Registrar fin de jornada sugerido','Sí, del supervisor','Supervisor'],st:'warn',pill:'Sugerencia'},
        {c:['ENTER o EXIT','Cualquiera','Actualizar ETA y publicar en vivo','No','Suscriptores autorizados'],st:'ok',pill:'Automática'}]},
      note:'Ninguna acción automática cierra una parada. La geocerca sugiere y la persona confirma; así el registro operacional sigue reflejando lo que realmente ocurrió.'
    },
    geohistory: {
      title:'Historial de eventos geográficos', sub:'Cada evento queda registrado con su contexto completo y su correlation ID.',
      filters:['Todos','ENTER','EXIT','Alertas','Con confirmación pendiente','Últimas 24 h'],
      list:{t:'Eventos registrados',exp:true,cols:['Evento','Tipo','Geocerca','Dispositivo','Ruta','Hora','Precisión','Acción generada','Resultado'],rows:[
        {c:['evt-0001','ENTER','geo-hub-miami-01','device-0001','route-0001','——:——','—— m','Salida de hub registrada','Aplicada'],st:'ok',pill:'Procesado'},
        {c:['evt-0002','ENTER','geo-delivery-sector-11','device-0001','route-0001','——:——','—— m','Llegada sugerida','Pendiente de prueba'],st:'warn',pill:'Pendiente'},
        {c:['evt-0003','ENTER','geo-restricted-port','device-0004','route-0117','——:——','—— m','Alerta de zona restringida','Escalada'],st:'bad',pill:'Alerta'},
        {c:['evt-0004','EXIT','geo-service-area-mia','device-0002','route-0114','——:——','—— m','Alerta de cobertura','Notificada'],st:'warn',pill:'Alerta'},
        {c:['evt-0005','ENTER','geo-wh-miami-01','device-0003','route-0109','——:——','—— m','Llegada a almacén','Aplicada'],st:'ok',pill:'Procesado'},
        {c:['evt-0006','ENTER','geo-pickup-zone-03','device-0002','route-0114','——:——','—— m','Llegada sugerida','Confirmada'],st:'ok',pill:'Procesado'},
        {c:['evt-0007','EXIT','geo-hub-miami-01','device-0005','—','——:——','—— m','Descartado: sin ruta activa','Descartado'],st:'neutral',pill:'Descartado'}]},
      panels:[{t:'Campos del registro',items:[{k:'Evento y tipo',v:'Identificador y ENTER o EXIT'},{k:'Dispositivo, conductor y vehículo',v:'Identificadores internos'},{k:'Ruta y geocerca',v:'Contexto operacional'},{k:'Hora',v:'De la muestra y del procesamiento'},{k:'Posición y precisión',v:'Conservadas según retención'},{k:'Organización',v:'Aislamiento de datos'},{k:'Acción generada y resultado',v:'Qué se hizo con el evento'},{k:'Correlation ID',v:'Enlace con la posición de origen'}]}],
      note:'Un evento descartado también se registra. Saber que llegó un ENTER sin ruta activa es tan importante como registrar los eventos válidos.'
    },
    live: {
      title:'Servicio de actualizaciones en vivo', sub:'Un servicio administrado de WebSocket publica los cambios; la plataforma no gestiona conexiones a mano.',
      list:{t:'Mensajes que se publican',exp:false,cols:['Mensaje','Contenido','Frecuencia','Canales'],rows:[
        {c:['Posición actual','Coordenadas según permiso, precisión y hora','Por posición aceptada','Flota, ruta, vehículo'],st:'ok',pill:'Activo'},
        {c:['Cambio de estado','Estado del vehículo o de la parada','Al cambiar','Flota, ruta'],st:'ok',pill:'Activo'},
        {c:['ETA','Nuevo ETA y confianza','Al recalcular','Ruta, envío'],st:'ok',pill:'Activo'},
        {c:['Entrada a geocerca','Geocerca y acción sugerida','Por evento','Ruta, admin'],st:'ok',pill:'Activo'},
        {c:['Salida de geocerca','Geocerca y alerta si aplica','Por evento','Ruta, admin'],st:'ok',pill:'Activo'},
        {c:['GPS débil','Precisión reportada','Al cruzar el umbral','Flota, ruta'],st:'warn',pill:'Activo'},
        {c:['Conductor sin conexión','Hora de la última señal','Al cruzar el umbral','Flota, admin'],st:'warn',pill:'Activo'},
        {c:['Ruta finalizada','Cierre y resumen','Al finalizar','Flota, ruta, envío'],st:'ok',pill:'Activo'},
        {c:['Incidencia','Tipo y severidad','Al crearse','Flota, admin'],st:'bad',pill:'Activo'}]},
      panels:[{t:'Garantías y límites',items:[{k:'Entrega',v:'Al menos una vez; el cliente descarta duplicados por eventId'},{k:'Orden',v:'No garantizado; se ordena por secuencia y hora'},{k:'Tamaño del mensaje',v:'Mínimo necesario, sin datos sensibles extra'},{k:'Autorización',v:'Se evalúa por canal en cada suscripción'},{k:'Historial',v:'No se reenvía; se consulta por API'},{k:'Si el servicio cae',v:'Los clientes pasan a consulta periódica'}]}],
      note:'El mensaje en vivo lleva solo lo que el canal tiene autorizado ver. La reducción de precisión para clientes se aplica antes de publicar, no en el navegador.'
    },
    channels: {
      title:'Canales de eventos en vivo', sub:'Un canal por alcance, con autorización propia. Nadie se suscribe a más de lo que le corresponde.',
      code:{t:'Estructura de canales',tag:'AppSync Events',caption:'La autorización se evalúa en la suscripción y se revalida al renovar el token.',code:'/org/{organizationId}/fleet          → operaciones y despacho\n/org/{organizationId}/route/{routeId} → despacho y conductor asignado\n/org/{organizationId}/vehicle/{vehicleId} → despacho y supervisor\n/client/{clientId}/shipment/{shipmentId}  → cliente autorizado\n/driver/{driverId}/route/{routeId}    → solo ese conductor\n/admin/system/tracking               → administradores técnicos\n\n// Reglas de autorización\nfleet     : rol interno con permiso de flota en esa organización\nroute     : despachador de la organización o conductor asignado\nvehicle   : despachador o supervisor del vehículo\nshipment  : cliente dueño del envío, precisión reducida\ndriver    : el propio conductor, su ruta vigente\nadmin     : roles técnicos, sin coordenadas de clientes'},
      list:{t:'Matriz de suscripción',exp:false,cols:['Canal','Interno de operaciones','Despachador','Conductor','Cliente','Administrador técnico'],rows:[
        {c:['Flota de la organización','Sí','Sí','No','No','Solo métricas'],st:'ok',pill:'Definido'},
        {c:['Ruta','Sí','Sí','Solo la suya','No','Solo métricas'],st:'ok',pill:'Definido'},
        {c:['Vehículo','Sí','Sí','Solo el asignado','No','Solo métricas'],st:'ok',pill:'Definido'},
        {c:['Envío del cliente','Sí','Sí','No','Solo el propio','No'],st:'ok',pill:'Definido'},
        {c:['Ruta del conductor','Sí','Sí','Solo la suya','No','No'],st:'ok',pill:'Definido'},
        {c:['Sistema de rastreo','No','No','No','No','Sí'],st:'ok',pill:'Definido'}]},
      note:'Un cliente nunca puede suscribirse al canal de una organización, ni siquiera al de la propia. Su canal es el del envío, con precisión reducida y sin otros vehículos.'
    },
    wsconn: {
      title:'Gestión de conexiones WebSocket', sub:'El ciclo de vida de la conexión se maneja de forma explícita, con degradación a consulta periódica.',
      steps:{t:'Ciclo de vida',items:[
        {n:'1',t:'Conexión',d:'El cliente se conecta con un token de sesión de corta duración y declara los canales que necesita.'},
        {n:'2',t:'Suscripción',d:'Cada canal se autoriza por separado; una suscripción no autorizada se rechaza sin cerrar la conexión.'},
        {n:'3',t:'Heartbeat',d:'Latido cada —— s. Sin respuesta en —— s la conexión se considera perdida.'},
        {n:'4',t:'Expiración del token',d:'El cliente renueva antes de expirar; si no lo hace, el servidor cierra la conexión con motivo.'},
        {n:'5',t:'Reconexión',d:'Reintentos con espera creciente y variación aleatoria, hasta —— intentos.'},
        {n:'6',t:'Recuperación de estado',d:'Al reconectar se consulta el estado actual por API; los mensajes perdidos no se reenvían.'},
        {n:'7',t:'Modo degradado',d:'Tras —— intentos fallidos, el cliente pasa a consulta periódica y lo indica en pantalla.'},
        {n:'8',t:'Cierre',d:'Al cerrar la vista se cancelan las suscripciones y se libera la conexión.'}]},
      list:{t:'Métricas de conexión',exp:false,cols:['Métrica','Uso','Alarma'],rows:[
        {c:['Conexiones activas','Capacidad y costo','Sobre —— conexiones'],st:'ok',pill:'Vigilada'},
        {c:['Suscripciones por conexión','Detecta clientes que piden demasiado','Sobre —— canales'],st:'warn',pill:'Vigilada'},
        {c:['Reconexiones por minuto','Salud de la red y del servicio','Sobre —— por minuto'],st:'warn',pill:'Vigilada'},
        {c:['Suscripciones rechazadas','Posible intento de acceso indebido','Cualquier repetición'],st:'bad',pill:'Con alerta'},
        {c:['Latencia de publicación','Experiencia en el mapa','Sobre —— ms'],st:'warn',pill:'Vigilada'},
        {c:['Clientes en modo degradado','Alcance del problema','Sobre —— % de clientes'],st:'warn',pill:'Vigilada'}]},
      note:'Los mensajes perdidos durante una desconexión no se reenvían: al reconectar se consulta el estado actual. Reproducir mensajes viejos mostraría posiciones antiguas como nuevas.'
    },
    distribution: {
      title:'Distribución de posiciones', sub:'El camino completo, desde el envío del dispositivo hasta el vehículo moviéndose en el mapa.',
      steps:{t:'Ocho pasos',items:[
        {n:'1',t:'El API recibe la posición',d:'API Gateway autentica, aplica límite de tasa y añade el correlation ID.'},
        {n:'2',t:'El servicio valida',d:'Autorización, ruta, turno, calidad y duplicados.'},
        {n:'3',t:'El tracker procesa',d:'Amazon Location aplica su filtro y evalúa las geocercas vinculadas.'},
        {n:'4',t:'La base de datos registra',d:'Posición actual para consulta rápida e historial para reproducción.'},
        {n:'5',t:'AppSync publica',d:'Un mensaje por canal autorizado, con la precisión que corresponde a cada uno.'},
        {n:'6',t:'El mapa actualiza el vehículo',d:'El cliente interpola entre la posición anterior y la nueva.'},
        {n:'7',t:'El ETA se recalcula si aplica',d:'Solo cuando la diferencia supera el umbral configurado.'},
        {n:'8',t:'CloudWatch registra',d:'Latencia por tramo, resultado y volumen por organización.'}]},
      list:{t:'Presupuesto de latencia',exp:false,cols:['Tramo','Objetivo','Aceptable','Alarma'],rows:[
        {c:['Dispositivo a API','—— ms','—— ms','Sobre —— ms'],st:'ok',pill:'Definido'},
        {c:['Validación','—— ms','—— ms','Sobre —— ms'],st:'ok',pill:'Definido'},
        {c:['Tracker','—— ms','—— ms','Sobre —— ms'],st:'ok',pill:'Definido'},
        {c:['Base de datos','—— ms','—— ms','Sobre —— ms'],st:'ok',pill:'Definido'},
        {c:['Publicación en vivo','—— ms','—— ms','Sobre —— ms'],st:'ok',pill:'Definido'},
        {c:['Total dispositivo a mapa','—— ms','—— ms','Sobre —— ms'],st:'warn',pill:'Vigilado'}]},
      note:'El mapa muestra la hora de captura, no la de llegada. Cuando el presupuesto de latencia se excede, la interfaz lo dice en lugar de presentar el dato como instantáneo.'
    },
    gmaps: {
      title:'Integración con Google Maps JavaScript', sub:'Google Maps representa; Amazon Location es la fuente de la posición. La visualización no decide el dato.',
      list:{t:'Uso de la biblioteca',exp:false,cols:['Función','Implementación','Fuente del dato'],rows:[
        {c:['Mapa base','Estilo TR3SLOG en modo claro','Google Maps'],st:'ok',pill:'Definido'},
        {c:['Marcadores de vehículos','Marcadores propios con estado y rumbo','Amazon Location'],st:'ok',pill:'Definido'},
        {c:['Rutas','Trazado desde la ruta planificada y el recorrido registrado','Plataforma TR3SLOG'],st:'ok',pill:'Definido'},
        {c:['Paradas','Marcadores por tipo y orden','Plataforma TR3SLOG'],st:'ok',pill:'Definido'},
        {c:['Geocercas','Polígonos y círculos dibujados','Amazon Location'],st:'ok',pill:'Definido'},
        {c:['Ajuste de vista','Encaje a ruta o flota','Cliente'],st:'ok',pill:'Definido'},
        {c:['Agrupación de marcadores','Agrupación propia con excepciones críticas','Cliente'],st:'ok',pill:'Definido'},
        {c:['Tráfico','Capa opcional de Google','Google Maps'],st:'warn',pill:'Opcional'},
        {c:['Geocodificación','Solo para direcciones autorizadas','Google Maps'],st:'warn',pill:'Restringida'}]},
      panels:[{t:'Protección de claves',items:[{k:'Clave del navegador',v:'Restringida por dominio y por API'},{k:'Claves de servidor',v:'En Secrets Manager, nunca en el frontend'},{k:'Cuotas',v:'Límite diario y alarma al —— %'},{k:'Dominios permitidos',v:'Solo los de TR3SLOG'},{k:'Rotación',v:'Cada —— días y ante cualquier sospecha'},{k:'Uso en pruebas',v:'Clave separada por ambiente'}]},
        {t:'Costos que se vigilan',items:[{k:'Cargas de mapa',v:'Por sesión y por rol'},{k:'Llamadas de geocodificación',v:'Se cachean por dirección autorizada'},{k:'Capa de tráfico',v:'Desactivada por defecto'},{k:'Cálculo de rutas',v:'Se limita según la política de recalculo'}]}],
      note:'Las claves con permiso de servidor nunca llegan al navegador. La clave pública está restringida por dominio y por API, y su consumo se vigila con alarma de costo.'
    },
    fleetengine: {
      title:'Google Fleet Engine', sub:'Integración prevista para una etapa posterior. Hoy no está conectada y así se muestra en toda la plataforma.',
      list:{t:'Comparación de opciones',exp:false,cols:['Criterio','Maps JavaScript con Amazon Location','Fleet Engine','Decisión actual'],rows:[
        {c:['Fuente de posición','Amazon Location Tracker','Modelo de flota de Google','Amazon Location'],st:'ok',pill:'Definida'},
        {c:['Control visual','Total sobre marcadores y rutas','Limitado al modelo de Google','Maps JavaScript'],st:'ok',pill:'Definida'},
        {c:['Modelo de viajes y tareas','Propio de TR3SLOG','Administrado por Google','Propio'],st:'ok',pill:'Definida'},
        {c:['Escala de flota','Adecuado para la flota actual','Pensado para flotas grandes','Revisar al crecer'],st:'warn',pill:'A revisar'},
        {c:['Tareas programadas complejas','Implementación propia','Incluidas en el servicio','Propio por ahora'],st:'warn',pill:'A revisar'},
        {c:['Complejidad inicial','Menor','Mayor','Maps JavaScript'],st:'ok',pill:'Definida'},
        {c:['Costo','Predecible','Mayor y por vehículo','Maps JavaScript'],st:'ok',pill:'Definida'},
        {c:['Estado de la integración','En uso','Sin conectar','No implementado'],st:'neutral',pill:'No implementado'}]},
      panels:[{t:'Condiciones para retomarlo',items:[{k:'Tamaño de flota',v:'Sobre —— vehículos activos'},{k:'Complejidad de tareas',v:'Programación que el modelo propio no cubra'},{k:'Presupuesto',v:'Aprobado para el costo por vehículo'},{k:'Equipo',v:'Capacidad para mantener dos modelos de datos'},{k:'Decisión pendiente',v:'Aprobación de arquitectura y dirección'}]},
        {t:'Regla firme',items:[{k:'Dos fuentes maestras',v:'No se permite'},{k:'Amazon Location',v:'Fuente operacional única'},{k:'Fleet Engine',v:'Solo visualización si algún día se integra'},{k:'Migración',v:'Requiere plan de datos y de conciliación'}]}],
      note:'Mientras la integración no exista, Fleet Engine aparece como no implementado en cada pantalla que lo mencione. No se muestra como una capacidad disponible.'
    }
  };
})();
