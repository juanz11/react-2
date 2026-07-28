// Mapas: controles, filtros, búsqueda, leyenda y estados (274–285) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.mp2 = {
    shell: { portal:'Mapas · controles y estados', account:'TR3SLOG · Centro de mapas', signout:'Cerrar sesión', searchPh:'Buscar tracking, ruta, vehículo, conductor o zona',
      demo:'Demo Data · sin GPS en vivo', section:{ctrl:'Controles y búsqueda',states:'Estados del mapa',data:'Ausencia de datos'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Sin vehículos',error:'Error',offline:'Sin conexión'},
      roles:{ops:'Gerente de operaciones',disp:'Despachador',driver:'Conductor',clientadm:'Administrador de cliente',exec:'Dirección',support:'Soporte al cliente',privadm:'Administrador de privacidad',sysadmin:'Administrador del sistema'} },
    nav: { controls:'Controles del mapa', filters:'Barra de filtros', search:'Buscador del mapa', legend:'Leyenda visual', sloading:'Carga del mapa', snosignal:'Sin señal', sweak:'GPS débil', serror:'Error del mapa', snovehicles:'Sin vehículos activos', snoroutes:'Sin rutas', snotracking:'Sin datos de tracking', soffline:'Modo sin conexión' },
    common: { export:'Exportar', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay vehículos activos en este momento.', emptyHint:'Revise los filtros aplicados, los turnos abiertos y las rutas asignadas.',
      errorT:'No se pudo cargar el mapa', errorHint:'El proveedor de mapas no respondió. Código interno MAP-503.', retry:'Reintentar',
      offlineT:'Sin conexión', offlineHint:'Se muestra la última posición recibida, no la posición actual.',
      deniedT:'No tiene acceso a esta vista de mapa', deniedHint:'Cada rol ve solo la flota, las rutas y el detalle que le corresponden.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada.',
      restricted:'Vista limitada por permisos', loadingT:'Cargando ubicación y rutas operacionales.', loadingHint:'Si la carga supera los —— segundos se ofrece reintentar y se muestra el estado del proveedor.' },
    mstat: { routeTraveled:'Ruta recorrida', routePending:'Ruta pendiente', active:'En ruta', stopped:'Detenido', delayed:'Retrasado', nosignal:'Sin señal', offroute:'Fuera de ruta', incident:'Con incidencia', inactive:'Inactivo',
      updated:'Actualizado hace', live:'En vivo', paused:'Actualización pausada', accuracy:'Precisión', lastSignal:'Última señal', nextStop:'Próxima parada', eta:'ETA', cluster:'vehículos en esta zona', zoomIn:'Acercar', zoomOut:'Alejar', center:'Centrar', fit:'Ajustar a ruta', layers:'Capas', traffic:'Tráfico', geofences:'Geocercas', refresh:'Actualizar', fullscreen:'Pantalla completa', legend:'Leyenda', hideLegend:'Ocultar leyenda', panel:'Panel de flota', collapse:'Colapsar panel' },

    controls: {
      title:'Controles del mapa', sub:'Once controles en el borde del mapa, alcanzables con teclado y con el pulgar, sin taparse entre sí.',
      map:{t:'Controles sobre el mapa',panelT:'Flota',hint:'Controles de 44 px en el borde derecho'},
      list:{t:'Inventario de controles',exp:false,cols:['Control','Función','Atajo de teclado','Tamaño táctil','Estado visible'],rows:[
        {c:['Acercar','Aumenta el nivel de zoom','Signo más','44 × 44 px','Hover y focus'],st:'ok',pill:'Disponible'},
        {c:['Alejar','Reduce el nivel de zoom','Signo menos','44 × 44 px','Hover y focus'],st:'ok',pill:'Disponible'},
        {c:['Centrar','Vuelve al área operativa','Tecla C','44 × 44 px','Hover y focus'],st:'ok',pill:'Disponible'},
        {c:['Ajustar a ruta','Encaja la ruta completa','Tecla R','44 × 44 px','Hover y focus'],st:'ok',pill:'Disponible'},
        {c:['Mostrar todos los vehículos','Encaja la flota visible','Tecla V','44 × 44 px','Hover y focus'],st:'ok',pill:'Disponible'},
        {c:['Cambiar capa','Alterna el mapa base permitido','Tecla L','44 × 44 px','Presionado'],st:'ok',pill:'Disponible'},
        {c:['Mostrar tráfico','Capa opcional de tráfico','Tecla T','44 × 44 px','Presionado'],st:'warn',pill:'Intermitente'},
        {c:['Mostrar geocercas','Muestra zonas y restricciones','Tecla G','44 × 44 px','Presionado'],st:'ok',pill:'Activo'},
        {c:['Actualizar','Solicita datos nuevos','Tecla F5 del panel','44 × 44 px','Cargando'],st:'ok',pill:'Disponible'},
        {c:['Pantalla completa','Oculta la interfaz alrededor','Tecla F','44 × 44 px','Presionado'],st:'ok',pill:'Disponible'},
        {c:['Abrir leyenda','Muestra el significado de los símbolos','Tecla Y','44 × 44 px','Presionado'],st:'ok',pill:'Disponible'}]},
      panels:[{t:'Reglas de los controles',items:[{k:'Etiqueta accesible',v:'Cada control la tiene, no solo un icono'},{k:'Agrupación',v:'Máximo siete en una columna'},{k:'Ubicación',v:'Borde derecho, fuera del trazado'},{k:'Estado presionado',v:'Visible para capas activas'},{k:'Solo con mouse',v:'No se permite'},{k:'Doble función en un botón',v:'No se permite'}]}],
      note:'Los controles nunca se colocan sobre las rutas ni sobre los marcadores. Si el espacio se reduce, la columna se acorta y los controles menos usados pasan al menú de capas.'
    },
    filters: {
      title:'Barra de filtros', sub:'Filtros sobre el mapa, no dentro de una ventana. En móvil se abren como panel independiente.',
      map:{t:'Flota filtrada',panelT:'Flota',hint:'El resultado se refleja en el mapa y en la lista'},
      filters:['Todos','Con alertas','Retrasados','Sin señal','Fuera de ruta','Detenidos'],
      list:{t:'Filtros disponibles',exp:false,cols:['Filtro','Tipo','Valores','Efecto en el mapa'],rows:[
        {c:['Organización','Selección única','Organizaciones autorizadas','Cambia toda la vista'],st:'ok',pill:'Obligatorio'},
        {c:['Conductor','Búsqueda con sugerencias','Conductores en turno','Enfoca su vehículo'],st:'ok',pill:'Opcional'},
        {c:['Vehículo','Búsqueda con sugerencias','Flota autorizada','Enfoca el vehículo'],st:'ok',pill:'Opcional'},
        {c:['Ruta','Selección múltiple','Rutas del día','Muestra solo esos trazados'],st:'ok',pill:'Opcional'},
        {c:['Estado','Selección múltiple','Siete estados de vehículo','Oculta los no seleccionados'],st:'ok',pill:'Opcional'},
        {c:['Almacén','Selección múltiple','Almacenes activos','Resalta sus paradas'],st:'ok',pill:'Opcional'},
        {c:['Mercado','Selección única','Mercados activos','Reencuadra el mapa'],st:'ok',pill:'Opcional'},
        {c:['Fecha','Rango','Hoy o rango cerrado','Cambia a modo histórico'],st:'warn',pill:'Cambia el modo'},
        {c:['Nivel de alerta','Selección múltiple','Alta, media y baja','Filtra por severidad'],st:'ok',pill:'Opcional'},
        {c:['Señal GPS','Selección múltiple','Normal, débil y sin señal','Filtra por calidad de posición'],st:'ok',pill:'Opcional'}]},
      panels:[{t:'Comportamiento',items:[{k:'Filtros activos',v:'Siempre visibles como chips'},{k:'Limpiar filtros',v:'Acción presente cuando hay alguno aplicado'},{k:'Resultado vacío',v:'Se explica y se ofrece limpiar'},{k:'Fecha en el pasado',v:'El mapa avisa que no es en vivo'},{k:'Móvil',v:'Panel independiente a pantalla completa'}]}],
      note:'Cuando un filtro deja el mapa sin vehículos, el mensaje lo dice y muestra qué filtro lo causó, en lugar de dejar el mapa vacío sin explicación.'
    },
    search: {
      title:'Buscador global del mapa', sub:'Una sola entrada para encontrar cualquier cosa del mapa, con sugerencias y errores explicados.',
      map:{t:'Resultado enfocado',panelT:'Resultados',hint:'El resultado se enfoca sin abrir una ventana'},
      list:{t:'Qué se puede buscar',exp:false,cols:['Entrada','Ejemplo','Resultado en el mapa','Permiso requerido'],rows:[
        {c:['Tracking','TRK-0000-0000','Enfoca el envío y su ruta','Cliente o interno'],st:'ok',pill:'Disponible'},
        {c:['Ruta','RUT-0112','Ajusta el mapa a la ruta','Interno'],st:'ok',pill:'Disponible'},
        {c:['Vehículo','TR3-204','Enfoca el vehículo','Interno'],st:'ok',pill:'Disponible'},
        {c:['Conductor','Nombre autorizado','Enfoca su vehículo en turno','Interno'],st:'ok',pill:'Disponible'},
        {c:['Cliente','Nombre o código','Muestra sus envíos activos','Interno'],st:'ok',pill:'Disponible'},
        {c:['Almacén','Código de almacén','Enfoca el almacén','Interno'],st:'ok',pill:'Disponible'},
        {c:['Dirección autorizada','Dirección de una parada','Enfoca el sector','Con permiso de dirección'],st:'warn',pill:'Restringido'},
        {c:['Zona','Nombre de zona o geocerca','Encaja la zona','Interno'],st:'ok',pill:'Disponible'},
        {c:['Orden','ORD-0000','Enfoca su parada','Interno'],st:'ok',pill:'Disponible'},
        {c:['Incidencia','INC-0000','Enfoca el punto de la incidencia','Interno'],st:'ok',pill:'Disponible'}]},
      panels:[{t:'Sugerencias',items:[{k:'Desde el segundo carácter',v:'Sugerencias agrupadas por tipo'},{k:'Coincidencia exacta',v:'Se enfoca directamente'},{k:'Varias coincidencias',v:'Lista con tipo y estado'},{k:'Historial',v:'Últimas cinco búsquedas del usuario'},{k:'Teclado',v:'Flechas para navegar y Enter para enfocar'}]},
        {t:'Errores de búsqueda',items:[{k:'Sin resultados',v:'Se sugiere revisar el formato y los filtros'},{k:'Resultado fuera de permisos',v:'Se informa que existe pero no es visible'},{k:'Formato no reconocido',v:'Se muestran los formatos válidos'},{k:'Servicio caído',v:'Se ofrece reintentar y se indica el código'},{k:'Resultado sin posición',v:'Se explica que aún no tiene rastreo'}]}],
      note:'Cuando un resultado existe pero el rol no puede verlo, se dice con claridad. No se responde “sin resultados” a algo que sí existe.'
    },
    legend: {
      title:'Leyenda visual', sub:'La leyenda explica todos los símbolos del mapa y se puede cerrar cuando no se necesita.',
      map:{t:'Leyenda abierta sobre el mapa',panelT:'Flota',hint:'Colapsable · esquina inferior izquierda'},
      list:{t:'Contenido de la leyenda',exp:false,cols:['Grupo','Elementos','Distinción'],rows:[
        {c:['Estados de vehículo','Siete estados','Color, borde y forma del marcador'],st:'ok',pill:'Incluido'},
        {c:['Estados de ruta','Planificada, recorrida y pendiente','Grosor y patrón de línea'],st:'ok',pill:'Incluido'},
        {c:['Tipos de parada','Nueve tipos','Forma, icono y etiqueta'],st:'ok',pill:'Incluido'},
        {c:['Incidencias','Punto y segmento afectado','Triángulo y línea roja'],st:'ok',pill:'Incluido'},
        {c:['Geocercas','Zonas operativas','Borde discontinuo'],st:'ok',pill:'Incluido'},
        {c:['Zonas restringidas','Áreas no permitidas','Trama diagonal'],st:'ok',pill:'Incluido'},
        {c:['GPS débil','Posición aproximada','Halo de precisión'],st:'ok',pill:'Incluido'},
        {c:['Sin señal','Posición desactualizada','Borde discontinuo sin animación'],st:'ok',pill:'Incluido'},
        {c:['Agrupación','Varios vehículos juntos','Círculo con cantidad'],st:'ok',pill:'Incluido'}]},
      panels:[{t:'Comportamiento',items:[{k:'Estado inicial',v:'Abierta en desktop, cerrada en móvil'},{k:'Preferencia',v:'Se recuerda por usuario'},{k:'Tamaño',v:'Nunca cubre más del 20 % del mapa'},{k:'Lector de pantalla',v:'Lista con nombre y descripción'},{k:'Sin color',v:'Cada entrada nombra también la forma'}]}],
      note:'La leyenda se escribe con los mismos términos que aparecen en el panel y en los reportes, para que un estado tenga siempre un solo nombre.'
    },
    sloading: {
      title:'Estado de carga del mapa', sub:'Mientras el mapa carga, la interfaz alrededor ya es visible y el mensaje explica qué se está trayendo.',
      map:{t:'Mapa cargando',panelT:'Flota',hint:'Controles en esqueleto · sin datos aún'},
      panels:[{t:'Qué se muestra',items:[{k:'Mensaje',v:'Cargando ubicación y rutas operacionales.'},{k:'Indicador',v:'Progreso continuo, sin porcentaje falso'},{k:'Controles',v:'Visibles y deshabilitados'},{k:'Panel de flota',v:'Esqueleto de filas'},{k:'Tiempo máximo',v:'—— segundos antes de ofrecer reintentar'},{k:'Estado del proveedor',v:'Enlace a la salud del servicio'}]},
        {t:'Qué no se hace',items:[{k:'Mapa en blanco sin mensaje',v:'No se permite'},{k:'Posición anterior mientras carga',v:'No se muestra como actual'},{k:'Barra de progreso inventada',v:'No se usa'},{k:'Bloquear toda la pantalla',v:'No se hace'}]}],
      note:'Si la carga supera el tiempo máximo, el estado cambia a error con código interno y acción de reintento en lugar de quedarse girando.'
    },
    snosignal: {
      title:'Estado sin señal', sub:'Cuando la posición dejó de llegar, el mapa lo dice y la última posición se marca como antigua.',
      map:{t:'Vehículos sin señal',panelT:'Flota',hint:'Sin animación · posición marcada como antigua',banner:{kind:'warn',title:'Sin señal de dos vehículos',detail:'Se muestra la última posición conocida con su hora. No representa la posición actual.',retry:true}},
      list:{t:'Vehículos afectados',exp:true,cols:['Vehículo','Conductor','Ruta','Última señal','Última posición','Causa probable','Acción sugerida','Severidad'],rows:[
        {c:['TR3-231','—— ——','RUT-0121','Hace —— min','Sector registrado','Sin datos móviles','Contactar al conductor','Media'],st:'warn',pill:'Sin señal'},
        {c:['TR3-058','—— ——','RUT-0126','Hace —— min','Sector registrado','Dispositivo apagado','Verificar el dispositivo','Alta'],st:'bad',pill:'Sin señal'},
        {c:['TR3-090','—— ——','RUT-0109','Hace —— s','Sector registrado','Conexión intermitente','Observar','Baja'],st:'ok',pill:'Recuperando'}]},
      panels:[{t:'Cuándo se activa',items:[{k:'Conductor sin conexión',v:'La app no alcanza el servidor'},{k:'Dispositivo sin envío',v:'No hay posiciones nuevas'},{k:'WebSocket desconectado',v:'Se pasa a consulta periódica'},{k:'Posición desactualizada',v:'Supera el umbral de —— minutos'}]},
        {t:'Regla firme',items:[{k:'Posición antigua',v:'Nunca se presenta como actual'},{k:'Animación',v:'Se detiene'},{k:'Marcador',v:'Cambia a borde discontinuo'},{k:'ETA',v:'Se marca como no confiable'},{k:'Hora',v:'Siempre visible junto a la posición'}]}],
      note:'La severidad depende del tiempo sin señal y de la criticidad de la ruta. Un vehículo con entregas comprometidas escala antes que uno regresando vacío.'
    },
    sweak: {
      title:'Estado de GPS débil', sub:'Cuando la precisión no alcanza el mínimo, la posición se presenta como aproximada, con su margen dibujado.',
      map:{t:'Precisión reducida',panelT:'Flota',hint:'Halo de precisión visible',banner:{kind:'warn',title:'La posición es aproximada debido a baja precisión GPS.',detail:'Precisión reportada: —— m · Umbral mínimo: —— m · Hora: ——:——',retry:false}},
      panels:[{t:'Qué se muestra',items:[{k:'Precisión reportada',v:'—— metros'},{k:'Hora de la lectura',v:'——:——'},{k:'Ubicación aproximada',v:'Halo alrededor del marcador'},{k:'Advertencia',v:'Texto junto al vehículo y en el panel'},{k:'ETA',v:'Se marca como estimada con margen'}]},
        {t:'Causas y acción',items:[{k:'Zona con edificios altos',v:'Esperar recuperación de señal'},{k:'Interior de un almacén',v:'Confirmar por escaneo, no por GPS'},{k:'Permiso de precisión aproximada',v:'Solicitar precisión exacta al conductor'},{k:'Ahorro de batería activo',v:'Pedir desactivarlo durante el turno'},{k:'Dispositivo antiguo',v:'Registrar para reemplazo'}]}],
      note:'Con precisión baja no se afirma que el vehículo esté en una dirección concreta. Se dibuja el área posible y se indica el margen en metros.'
    },
    serror: {
      title:'Estado de error del mapa', sub:'Ocho errores distintos con mensaje propio, código interno y acción. Nunca un mapa gris sin explicación.',
      map:{t:'Mapa con error',panelT:'Flota',hint:'Se conserva el contexto alrededor del mapa'},
      list:{t:'Errores contemplados',exp:true,cols:['Error','Mensaje al usuario','Código','Acción principal','Acción secundaria'],rows:[
        {c:['Proveedor de mapas','El mapa base no está disponible','MAP-503','Reintentar','Reportar'],st:'bad',pill:'Bloqueante'},
        {c:['Autenticación','La sesión del mapa expiró','MAP-401','Volver a iniciar sesión','Reportar'],st:'bad',pill:'Bloqueante'},
        {c:['Red','Sin conexión con el servidor','NET-000','Reintentar','Ver modo sin conexión'],st:'warn',pill:'Degradado'},
        {c:['Ubicación','No se pudo obtener la ubicación del dispositivo','GEO-100','Revisar permisos','Continuar sin centrar'],st:'warn',pill:'Parcial'},
        {c:['Permisos','El rol no puede ver esta flota','PRM-403','Solicitar acceso','Volver'],st:'neutral',pill:'Denegado'},
        {c:['Rutas','No se pudo trazar la ruta','RTE-422','Reintentar','Ver paradas en lista'],st:'warn',pill:'Parcial'},
        {c:['Sincronización','Los datos locales no coinciden con el servidor','SYN-409','Sincronizar','Ver diferencias'],st:'warn',pill:'Degradado'},
        {c:['Actualizaciones en vivo','La conexión en vivo se interrumpió','WSK-000','Reconectar','Continuar en modo periódico'],st:'warn',pill:'Degradado'}]},
      panels:[{t:'Estructura del mensaje',items:[{k:'Qué pasó',v:'En una frase, sin jerga'},{k:'Qué se puede hacer',v:'Una acción principal visible'},{k:'Código interno',v:'Para soporte, copiable'},{k:'Estado del sistema',v:'Enlace a la salud de servicios'},{k:'Datos disponibles',v:'Se indica qué sí se puede seguir usando'}]}],
      note:'Un error del trazado no oculta las paradas: si la ruta no se puede dibujar, la lista de paradas sigue disponible para operar.'
    },
    snovehicles: {
      title:'Sin vehículos activos', sub:'El mapa vacío se explica: qué se buscó, qué filtros están puestos y qué hacer.',
      map:{t:'Mapa sin vehículos',panelT:'Flota',hint:'Filtros activos visibles',banner:{kind:'warn',title:'No hay vehículos activos en este momento.',detail:'Última actualización ——:—— · Filtros activos: estado “en ruta” y mercado Miami.',retry:false}},
      panels:[{t:'Acciones ofrecidas',items:[{k:'Limpiar filtros',v:'Vuelve a la vista completa autorizada'},{k:'Revisar turnos',v:'Abre los turnos del día'},{k:'Revisar rutas',v:'Abre las rutas asignadas'},{k:'Ver histórico',v:'Consulta el último período con actividad'},{k:'Actualizar',v:'Solicita datos nuevos'}]},
        {t:'Causas frecuentes',items:[{k:'Fuera de horario operativo',v:'Ningún turno abierto'},{k:'Filtro de estado muy estrecho',v:'Solo un estado seleccionado'},{k:'Organización sin flota propia',v:'Opera con transportistas'},{k:'Rutas aún no iniciadas',v:'Comienzan más tarde'}]}],
      note:'Un mapa vacío por horario no es un error. La diferencia entre “no hay actividad” y “falló la carga” se dice de forma explícita.'
    },
    snoroutes: {
      title:'Sin rutas', sub:'Tres situaciones distintas con mensajes distintos, porque la acción también es distinta.',
      map:{t:'Mapa sin rutas',panelT:'Rutas',hint:'Sin trazados para el criterio actual',banner:{kind:'warn',title:'No hay rutas para el criterio seleccionado.',detail:'Sin rutas asignadas para hoy · sin rutas en el rango elegido · sin rutas para esta organización.',retry:false}},
      list:{t:'Situaciones y respuesta',exp:false,cols:['Situación','Mensaje','Acción principal','Rol que puede resolver'],rows:[
        {c:['Sin rutas asignadas','No hay rutas asignadas para hoy','Asignar ruta','Despachador'],st:'warn',pill:'Operativo'},
        {c:['Sin rutas en el rango','No hay rutas en el rango seleccionado','Ampliar el rango','Cualquiera'],st:'neutral',pill:'Filtro'},
        {c:['Organización sin rutas','Esta organización no tiene rutas activas','Revisar contrato y mercado','Gerente de operaciones'],st:'neutral',pill:'Configuración'},
        {c:['Rutas en borrador','Las rutas existen pero no están publicadas','Publicar rutas','Despachador'],st:'warn',pill:'Operativo'}]},
      panels:[{t:'Siempre visible',items:[{k:'Filtros aplicados',v:'Como chips, con opción de limpiar'},{k:'Rango consultado',v:'Fechas exactas'},{k:'Organización',v:'Nombre visible'},{k:'Acción de creación',v:'Solo para roles autorizados'}]}],
      note:'“Sin rutas” nunca se muestra como un error del sistema. Es un estado operativo y la acción propuesta corresponde al rol que puede resolverlo.'
    },
    snotracking: {
      title:'Sin datos de tracking', sub:'Cinco casos con explicación propia. El cliente entiende por qué todavía no ve un mapa.',
      map:{t:'Envío sin rastreo disponible',panelT:'Envío',hint:'Sin posición para mostrar',banner:{kind:'info',title:'El rastreo todavía no está disponible para este envío.',detail:'El mapa se activa cuando el envío se asigna a una ruta y el turno comienza.',retry:false}},
      list:{t:'Casos',exp:false,cols:['Caso','Mensaje al usuario','Qué se ofrece','Estado del envío'],rows:[
        {c:['Tracking no encontrado','No encontramos ese número de tracking','Revisar el formato y contactar soporte','Desconocido'],st:'bad',pill:'No existe'},
        {c:['Rastreo no iniciado','El rastreo comienza cuando el envío sale del hub','Notificarme al iniciar','Registrado'],st:'info',pill:'Pendiente'},
        {c:['Envío sin asignar','El envío aún no tiene ruta asignada','Ver estado y fecha estimada','En preparación'],st:'info',pill:'Pendiente'},
        {c:['Rastreo no disponible','Este servicio no incluye rastreo en vivo','Ver eventos del envío','Activo'],st:'neutral',pill:'Sin servicio'},
        {c:['Permiso insuficiente','No tiene permiso para ver la ubicación de este envío','Solicitar acceso al remitente','Activo'],st:'neutral',pill:'Denegado'}]},
      panels:[{t:'Siempre disponible',items:[{k:'Eventos del envío',v:'Historial en texto, sin mapa'},{k:'Fecha estimada',v:'Cuando exista'},{k:'Contacto',v:'Canal de soporte'},{k:'Aviso al iniciar',v:'Notificación opcional'}]}],
      note:'Nunca se muestra un mapa vacío sin explicación: si no hay posición, la pantalla dice por qué y ofrece la información que sí existe.'
    },
    soffline: {
      title:'Modo sin conexión', sub:'Cuatro fallas distintas, cuatro mensajes distintos: sin internet, sin GPS, API caída o mapa no disponible.',
      map:{t:'Última información en caché',panelT:'Flota',hint:'Datos locales · sincronización pendiente'},
      list:{t:'Tipos de falla',exp:false,cols:['Falla','Qué sigue funcionando','Qué no funciona','Mensaje'],rows:[
        {c:['Sin internet','Lista y última posición en caché','Actualizaciones y acciones','Sin conexión: se muestra la última información recibida'],st:'warn',pill:'Degradado'},
        {c:['GPS sin señal','Mapa y lista','Posición propia y del vehículo','Sin señal GPS: la posición no está disponible'],st:'warn',pill:'Parcial'},
        {c:['API no disponible','Mapa base','Datos operacionales','El servicio de datos no responde · código SRV-503'],st:'bad',pill:'Bloqueante'},
        {c:['Mapa no disponible','Lista y detalle','Vista de mapa','El mapa base no está disponible · se muestra la lista'],st:'warn',pill:'Alternativa'}]},
      panels:[{t:'Qué se muestra',items:[{k:'Indicador offline',v:'Franja permanente en la parte superior'},{k:'Última posición disponible',v:'Con su hora'},{k:'Datos locales',v:'Qué quedó guardado en el dispositivo'},{k:'Última sincronización',v:'——:——'},{k:'Sincronización pendiente',v:'—— cambios en cola'},{k:'Reintento',v:'Manual y automático al recuperar la red'}]}],
      note:'En modo sin conexión no se permiten acciones que requieran confirmación del servidor. Lo que se registra queda en cola, marcado como pendiente hasta sincronizar.'
    }
  };
})();
