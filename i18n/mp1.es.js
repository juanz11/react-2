// Mapas: dashboard, layouts, marcadores, rutas y paneles (261–273) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.mp1 = {
    shell: { portal:'Mapas · operación visual', account:'TR3SLOG · Centro de mapas', signout:'Cerrar sesión', searchPh:'Buscar tracking, ruta, vehículo, conductor o zona',
      demo:'Demo Data · sin GPS en vivo', section:{base:'Mapa y layouts',visual:'Lenguaje visual',panels:'Paneles'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Sin vehículos',error:'Error',offline:'Sin conexión'},
      roles:{ops:'Gerente de operaciones',disp:'Despachador',driver:'Conductor',clientadm:'Administrador de cliente',exec:'Dirección',support:'Soporte al cliente',privadm:'Administrador de privacidad',sysadmin:'Administrador del sistema'} },
    nav: { dash:'Estado de mapas', full:'Mapa operacional', desktop:'Layout desktop', tablet:'Layout tablet', mobile:'Layout móvil', tokens:'Sistema visual', basestyle:'Estilo del mapa base', vmarkers:'Marcadores de vehículos', smarkers:'Marcadores de paradas', routes:'Rutas y trayectorias', sidepanel:'Panel de operaciones', vdetail:'Detalle del vehículo', sdetail:'Detalle del envío' },
    common: { export:'Exportar', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay vehículos activos en este momento.', emptyHint:'Revise los filtros aplicados, los turnos abiertos y las rutas asignadas.',
      errorT:'No se pudo cargar el mapa', errorHint:'El proveedor de mapas no respondió. Código interno MAP-503.', retry:'Reintentar',
      offlineT:'Sin conexión', offlineHint:'Se muestra la última posición recibida, no la posición actual.',
      deniedT:'No tiene acceso a esta vista de mapa', deniedHint:'Cada rol ve solo la flota, las rutas y el detalle que le corresponden.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada.',
      restricted:'Vista limitada por permisos', loadingT:'Cargando ubicación y rutas operacionales.', loadingHint:'Si la carga supera los —— segundos se ofrece reintentar y se muestra el estado del proveedor.' },
    mstat: { routeTraveled:'Ruta recorrida', routePending:'Ruta pendiente', active:'En ruta', stopped:'Detenido', delayed:'Retrasado', nosignal:'Sin señal', offroute:'Fuera de ruta', incident:'Con incidencia', inactive:'Inactivo',
      updated:'Actualizado hace', live:'En vivo', paused:'Actualización pausada', accuracy:'Precisión', lastSignal:'Última señal', nextStop:'Próxima parada', eta:'ETA', cluster:'vehículos en esta zona', zoomIn:'Acercar', zoomOut:'Alejar', center:'Centrar', fit:'Ajustar a ruta', layers:'Capas', traffic:'Tráfico', geofences:'Geocercas', refresh:'Actualizar', fullscreen:'Pantalla completa', legend:'Leyenda', hideLegend:'Ocultar leyenda', panel:'Panel de flota', collapse:'Colapsar panel' },

    dash: {
      title:'Estado visual de los mapas', sub:'Salud del mapa antes de operar sobre él: proveedor, actualizaciones en vivo, señal y errores de carga.',
      stats:[{k:'Mapas activos',v:'——',d:'Referencia'},{k:'Vehículos visibles',v:'——',d:'Referencia'},{k:'Rutas en curso',v:'——',d:'Referencia'},{k:'Señal GPS débil',v:'——',d:'Posición aproximada'},{k:'Conductores sin conexión',v:'——',d:'Requiere revisión'},{k:'Errores de carga',v:'——',d:'Últimas 24 h'},{k:'Mapas sin datos',v:'——',d:'Con filtros activos'},{k:'Actualización promedio',v:'—— s',d:'Referencia'}],
      filters:['Todas las organizaciones','Miami','Ruta activa','Vehículo','Conductor','Con alertas'],
      list:{t:'Servicios del mapa',exp:true,cols:['Servicio','Función','Última respuesta','Latencia','Modo','Estado'],rows:[
        {c:['Proveedor de mapas','Teselas del mapa base','Hace —— s','—— ms','Normal'],st:'ok',pill:'Operativo'},
        {c:['Actualizaciones en vivo','Posiciones por WebSocket','Hace —— s','—— ms','Normal'],st:'ok',pill:'Conectado'},
        {c:['Servicio de rutas','Trazado y ETA','Hace —— s','—— ms','Normal'],st:'ok',pill:'Operativo'},
        {c:['Geocercas','Zonas y restricciones','Hace —— s','—— ms','Normal'],st:'ok',pill:'Operativo'},
        {c:['Tráfico','Capa opcional','Hace —— min','—— ms','Degradado'],st:'warn',pill:'Intermitente'},
        {c:['Ingesta de posiciones','Recepción desde dispositivos','Hace —— s','—— ms','Normal'],st:'ok',pill:'Operativo'}]},
      panels:[{t:'Alertas visuales abiertas',items:[{k:'Vehículos sin señal',v:'——'},{k:'Posiciones desactualizadas',v:'——'},{k:'Precisión bajo el mínimo',v:'——'},{k:'Rutas sin trazado',v:'——'},{k:'Mapas con error de carga',v:'——'},{k:'Filtros que dejan el mapa vacío',v:'——'}]}],
      note:'Cuando el proveedor de mapas o las actualizaciones en vivo fallan, el mapa lo dice en pantalla. Nunca se deja una vista quieta que parezca actualizada.'
    },
    full: {
      title:'Mapa operacional', sub:'El mapa es la pantalla, no un adorno dentro de ella. Los paneles se colapsan; el mapa nunca se reduce a una tarjeta.',
      map:{t:'Flota autorizada · Miami',panelT:'Flota',hint:'Mapa esquemático de referencia'},
      panels:[{t:'Proporción del mapa',items:[{k:'Desktop',v:'65 % a 80 % del área útil'},{k:'Tablet',v:'60 % a 75 %'},{k:'Móvil',v:'Vista principal completa'},{k:'Paneles',v:'Colapsables, nunca flotando sobre el trazado'},{k:'Controles',v:'En el borde, fuera de las rutas'},{k:'Detalle',v:'Máximo 35 % del mapa en desktop'}]}],
      note:'El mapa muestra vehículos, paradas, hubs, almacenes, incidencias, geocercas y zonas restringidas en una sola vista, con la hora de la última actualización siempre visible.'
    },
    desktop: {
      title:'Layout de mapa para desktop', sub:'Mapa amplio, barra superior con filtros y panel lateral fijo o colapsable.',
      map:{t:'Flota autorizada · Miami',panelT:'Flota',hint:'Panel lateral fijo · controles en el borde'},
      panels:[{t:'Regiones del layout',items:[{k:'Barra superior',v:'Buscador, organización, ruta e indicadores'},{k:'Panel lateral',v:'Lista de vehículos · colapsable y redimensionable'},{k:'Mapa',v:'Elemento principal'},{k:'Controles',v:'Columna derecha, separados de las rutas'},{k:'Leyenda',v:'Esquina inferior, colapsable'},{k:'Pie',v:'Última actualización y estado de conexión'}]},
        {t:'Lo que no se hace',items:[{k:'Tarjetas grandes sobre el mapa',v:'Ocultan la operación'},{k:'Modales que bloquean el mapa',v:'Interrumpen el despacho'},{k:'Controles apilados en un solo grupo',v:'Difíciles de alcanzar'},{k:'Leyenda siempre abierta y extensa',v:'Roba área útil'}]}],
      note:'Al abrir un panel, el mapa se reajusta: el trazado activo se mantiene visible en lugar de quedar debajo del panel.'
    },
    tablet: {
      title:'Layout de mapa para tablet', sub:'Mapa central con drawer lateral, filtros simplificados y controles táctiles grandes.',
      map:{t:'Flota autorizada · Miami',panelT:'Vehículos',hint:'Drawer lateral · controles de 44 px'},
      panels:[{t:'Adaptaciones',items:[{k:'Panel lateral',v:'Drawer que se desliza sobre el borde, no sobre el centro'},{k:'Filtros',v:'Conjunto reducido a los seis más usados'},{k:'Lista de vehículos',v:'Panel inferior desplegable'},{k:'Detalle',v:'Drawer lateral'},{k:'Orientación',v:'Vertical y horizontal'},{k:'Controles',v:'Mínimo 44 × 44 px con separación'}]}],
      note:'En tablet solo un panel permanece abierto a la vez. Abrir el detalle cierra la lista para no dejar el mapa reducido a una franja.'
    },
    mobile: {
      title:'Layout de mapa para móvil', sub:'El mapa es la vista. Barra superior compacta y hoja inferior deslizable con lo siguiente por hacer.',
      map:{t:'Mi ruta activa',panelT:'Próximas paradas',hint:'Hoja inferior deslizable'},
      panels:[{t:'Estructura',items:[{k:'Barra superior',v:'Buscar, filtros y centrar'},{k:'Mapa',v:'Vista principal'},{k:'Hoja inferior',v:'Estado, próxima parada, ETA y paradas'},{k:'Acción principal',v:'Siempre visible sin desplazar'},{k:'Paneles simultáneos',v:'Nunca más de uno'},{k:'Gestos',v:'Con alternativa por botón'}]}],
      note:'La hoja inferior tiene tres alturas: mínima con el estado, media con la próxima parada y completa con la lista. El mapa sigue visible en las dos primeras.'
    },
    tokens: {
      title:'Sistema visual TR3SLOG para mapas', sub:'Un color por significado. El mapa base se mantiene claro y la información operacional es lo que aporta color.',
      swatches:{t:'Colores y uso',items:[
        {hex:'#001B45',n:'Azul marino',u:'Navegación, títulos, controles y ruta recorrida'},
        {hex:'#087CF0',n:'Azul eléctrico',u:'Vehículos activos, rutas planificadas y acciones'},
        {hex:'#D99A00',n:'Dorado',u:'Alertas importantes, retrasos y desvíos'},
        {hex:'#FFFFFF',n:'Blanco',u:'Paneles, controles y fondo de tarjetas'},
        {hex:'#EEF4FC',n:'Fondo claro',u:'Fondo del mapa base y de la interfaz'},
        {hex:'#D9E2EC',n:'Gris de interfaz',u:'Bordes, separadores y datos inactivos'},
        {hex:'#10233F',n:'Texto principal',u:'Texto sobre fondos claros'},
        {hex:'#137A45',n:'Verde accesible',u:'Estados correctos y confirmaciones'},
        {hex:'#A93226',n:'Rojo accesible',u:'Incidencias críticas y fuera de ruta'}]},
      panels:[{t:'Reglas de aplicación',items:[{k:'Degradados',v:'Solo en el marcador activo, muy suaves'},{k:'Datos inactivos',v:'Gris, nunca color de estado'},{k:'Color como único indicador',v:'No se permite'},{k:'Sombras',v:'Mínimas, solo para separar paneles del mapa'},{k:'Iconos decorativos',v:'No se usan sobre el mapa'}]}],
      note:'El significado nunca depende solo del color: cada estado tiene además forma, icono o patrón de línea.'
    },
    basestyle: {
      title:'Estilo del mapa base', sub:'El mapa base es un plano de fondo silencioso. Todo lo que compite con las rutas se reduce.',
      map:{t:'Mapa base · densidad de etiquetas reducida',panelT:'',hint:'Sin panel · solo el plano y las rutas'},
      list:{t:'Reglas del plano base',exp:false,cols:['Elemento','Tratamiento','Motivo'],rows:[
        {c:['Fondo','Claro, azul grisáceo','Las rutas azules mantienen contraste'],st:'ok',pill:'Definido'},
        {c:['Calles principales','Blanco con borde gris suave','Jerarquía sin ruido'],st:'ok',pill:'Definido'},
        {c:['Calles secundarias','Gris muy claro y más delgadas','Reducen competencia visual'],st:'ok',pill:'Definido'},
        {c:['Etiquetas','Solo vías y zonas relevantes','Menos texto sobre el trazado'],st:'ok',pill:'Definido'},
        {c:['Puntos de interés','Ocultos salvo hubs y almacenes','El plano no es un directorio'],st:'ok',pill:'Definido'},
        {c:['Agua','Azul desaturado','Referencia sin protagonismo'],st:'ok',pill:'Definido'},
        {c:['Áreas verdes','Verde apagado','Referencia sin protagonismo'],st:'ok',pill:'Definido'},
        {c:['Límites de zona','Línea discontinua gris','Se distinguen de las rutas'],st:'ok',pill:'Definido'},
        {c:['Relieve y edificios 3D','No se muestran','No aportan a la operación'],st:'neutral',pill:'Descartado'}]},
      note:'El plano mostrado aquí es esquemático y sirve como referencia de estilo. La geografía real se toma del proveedor de mapas configurado.'
    },
    vmarkers: {
      title:'Marcadores de vehículos', sub:'Siete estados distinguibles por forma, borde e icono, no solo por color.',
      map:{t:'Estados de vehículo sobre el mapa',panelT:'Flota',hint:'Cada marcador indica dirección y estado'},
      markers:{t:'Vocabulario de marcadores',items:[
        {kind:'active',n:'En ruta',s:'Relleno azul eléctrico con punta de dirección · animación fluida'},
        {kind:'stopped',n:'Detenido',s:'Relleno azul marino sin punta · tiempo detenido en el detalle'},
        {kind:'delayed',n:'Retrasado',s:'Borde dorado grueso y punta · minutos de retraso en el tooltip'},
        {kind:'nosignal',n:'Sin señal',s:'Relleno hueco con borde discontinuo gris · sin animación'},
        {kind:'offroute',n:'Fuera de ruta',s:'Borde rojo con línea al trazado planificado'},
        {kind:'incident',n:'Con incidencia',s:'Triángulo rojo sobre el marcador'},
        {kind:'inactive',n:'Inactivo',s:'Gris claro y semitransparente · no se anima'}]},
      panels:[{t:'Cada marcador informa',items:[{k:'Identificador',v:'Placa o código de vehículo'},{k:'Estado',v:'Uno de los siete estados'},{k:'Dirección',v:'Punta orientada al rumbo real'},{k:'Última actualización',v:'Segundos o minutos transcurridos'},{k:'Precisión GPS',v:'Metros reportados'},{k:'Agrupación',v:'Se agrupan al bajar el zoom'}]}],
      note:'Un vehículo sin señal deja de animarse y su marcador cambia de forma: nunca se sigue moviendo con datos viejos.'
    },
    smarkers: {
      title:'Marcadores de paradas', sub:'Cada tipo de parada tiene forma propia, icono y etiqueta.',
      map:{t:'Paradas de la ruta',panelT:'Paradas',hint:'Forma e icono distinguen el tipo'},
      markers:{t:'Tipos de parada',items:[
        {kind:'pickpend',n:'Recogido pendiente',s:'Círculo con borde azul marino'},
        {kind:'pickdone',n:'Recogido completado',s:'Círculo relleno con marca de verificación'},
        {kind:'delpend',n:'Entrega pendiente',s:'Cuadrado con borde azul eléctrico'},
        {kind:'deldone',n:'Entrega completada',s:'Cuadrado relleno verde con marca'},
        {kind:'delfail',n:'Entrega fallida',s:'Cuadrado rojo con equis'},
        {kind:'hub',n:'Hub',s:'Rombo relleno azul marino'},
        {kind:'wh',n:'Almacén',s:'Rombo con borde y trama'},
        {kind:'transfer',n:'Punto de transferencia',s:'Cápsula con doble flecha'},
        {kind:'incident',n:'Incidencia',s:'Triángulo dorado con signo de admiración'}]},
      panels:[{t:'Reglas',items:[{k:'Color como único indicador',v:'No se permite'},{k:'Orden de la parada',v:'Número dentro del marcador'},{k:'Etiqueta',v:'Aparece al acercar o al enfocar'},{k:'Tamaño táctil',v:'44 × 44 px de área activa'},{k:'Superposición',v:'Se separan o se agrupan'}]}],
      note:'Con paradas muy cercanas los marcadores se agrupan y muestran la cantidad. Al acercar se separan y recuperan su forma individual.'
    },
    routes: {
      title:'Rutas y trayectorias', sub:'Siete tipos de trazado diferenciados por grosor, patrón y color, legibles en escala de grises.',
      map:{t:'Trazados sobre el mapa',panelT:'Ruta',hint:'Recorrido, pendiente, desvío y alternativa'},
      lines:{t:'Tipos de trazado',items:[
        {kind:'planned',n:'Ruta planificada',s:'Línea sólida azul eléctrico de grosor medio'},
        {kind:'traveled',n:'Ruta recorrida',s:'Línea sólida azul marino más gruesa'},
        {kind:'pending',n:'Ruta pendiente',s:'Línea discontinua azul eléctrico'},
        {kind:'detour',n:'Desvío',s:'Línea discontinua dorada con etiqueta del motivo'},
        {kind:'alt',n:'Ruta alternativa',s:'Línea punteada gris, sin protagonismo'},
        {kind:'delayed',n:'Segmento con retraso',s:'Línea roja gruesa sobre el segmento afectado'},
        {kind:'restricted',n:'Zona restringida',s:'Área con trama diagonal y borde discontinuo'}]},
      panels:[{t:'Legibilidad',items:[{k:'Grosor mínimo',v:'3 px en desktop · 4 px en móvil'},{k:'Contraste sobre el plano',v:'Verificado a 3:1'},{k:'Escala de grises',v:'Los siete tipos siguen siendo distinguibles'},{k:'Etiquetas',v:'Solo en desvíos y segmentos con retraso'},{k:'Cruces',v:'La ruta activa se dibuja encima'}]}],
      note:'La ruta recorrida se dibuja con la posición realmente registrada. Cuando falta señal, el tramo aparece interrumpido en lugar de completarse con una línea supuesta.'
    },
    sidepanel: {
      title:'Panel lateral de operaciones', sub:'La lista de flota vive al lado del mapa, no encima. Colapsable en desktop, drawer en tablet, hoja inferior en móvil.',
      map:{t:'Flota autorizada · Miami',panelT:'Flota',hint:'Panel colapsable y redimensionable'},
      list:{t:'Columnas de la lista',exp:false,cols:['Columna','Contenido','Visible en móvil'],rows:[
        {c:['Vehículo','Código y tipo','Sí'],st:'ok',pill:'Siempre'},
        {c:['Estado','Uno de los siete estados','Sí'],st:'ok',pill:'Siempre'},
        {c:['Conductor','Nombre autorizado','Sí'],st:'ok',pill:'Siempre'},
        {c:['Ruta','Código de ruta','No'],st:'neutral',pill:'Al desplegar'},
        {c:['Próxima parada','Parada y orden','Sí'],st:'ok',pill:'Siempre'},
        {c:['ETA','Hora estimada','Sí'],st:'ok',pill:'Siempre'},
        {c:['Última señal','Tiempo transcurrido','Sí'],st:'ok',pill:'Siempre'},
        {c:['Precisión GPS','Metros','No'],st:'neutral',pill:'Al desplegar'},
        {c:['Alertas','Cantidad y severidad','Sí'],st:'ok',pill:'Siempre'}]},
      note:'Seleccionar una fila enfoca el vehículo en el mapa y anuncia el cambio a los lectores de pantalla, sin abrir una ventana que tape el trazado.'
    },
    vdetail: {
      title:'Detalle del vehículo', sub:'Panel acotado: en desktop nunca cubre más del 35 % del mapa.',
      map:{t:'TR3-204 enfocado',panelT:'TR3-204',hint:'Detalle acotado · el mapa se reajusta'},
      panels:[{t:'Datos del vehículo',items:[{k:'Vehículo',v:'TR3-204'},{k:'Conductor',v:'—— ——'},{k:'Ruta',v:'RUT-0112'},{k:'Estado',v:'En ruta'},{k:'Velocidad',v:'—— km/h'},{k:'Dirección',v:'Noreste'},{k:'Última actualización',v:'Hace —— s'},{k:'Precisión GPS',v:'—— m'}]},
        {t:'Progreso y acciones',items:[{k:'Próxima parada',v:'Parada 4 · —— ——'},{k:'Distancia restante',v:'—— km'},{k:'ETA',v:'——:——'},{k:'Alertas',v:'——'},{k:'Acciones autorizadas',v:'Enfocar · reasignar · contactar'},{k:'Acciones no disponibles',v:'Se muestran deshabilitadas con el motivo'}]}],
      note:'Las acciones dependen del rol. Un despachador reasigna; soporte solo consulta. Lo que no está permitido se ve deshabilitado y explicado, no oculto sin razón.'
    },
    sdetail: {
      title:'Detalle del envío', sub:'Vista de seguimiento de un envío. La precisión y el detalle siguen los permisos definidos en privacidad.',
      map:{t:'TRK-0000-0000 · progreso del envío',panelT:'Envío',hint:'Posición aproximada · sin otros vehículos'},
      panels:[{t:'Envío',items:[{k:'Tracking',v:'TRK-0000-0000'},{k:'Estado',v:'En tránsito'},{k:'Origen',v:'Hub Miami'},{k:'Destino',v:'Sector autorizado'},{k:'Vehículo asignado',v:'Identificador interno'},{k:'ETA',v:'——:——'},{k:'Progreso',v:'—— de —— paradas'},{k:'Próxima actualización',v:'En —— min'}]},
        {t:'Lo que no se muestra',items:[{k:'Coordenadas exactas',v:'Se reduce a sector'},{k:'Otros vehículos',v:'No visibles'},{k:'Otras rutas',v:'No visibles'},{k:'Domicilios no relacionados',v:'No visibles'},{k:'Contacto del conductor',v:'Canal intermediado'}]}],
      note:'La vista de envío muestra solo lo que el cliente tiene derecho a ver. La posición se presenta como aproximada porque eso es lo que realmente se autoriza.'
    }
  };
})();
