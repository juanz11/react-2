// Mapas: accesibilidad, tiempo real y vistas por rol (286–300) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.mp3 = {
    shell: { portal:'Mapas · calidad y roles', account:'TR3SLOG · Centro de mapas', signout:'Cerrar sesión', searchPh:'Buscar tracking, ruta, vehículo, conductor o zona',
      demo:'Demo Data · sin GPS en vivo', section:{a11y:'Accesibilidad',live:'Tiempo real y densidad',roles:'Vistas por rol'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Sin vehículos',error:'Error',offline:'Sin conexión'},
      roles:{ops:'Gerente de operaciones',disp:'Despachador',driver:'Conductor',clientadm:'Administrador de cliente',exec:'Dirección',support:'Soporte al cliente',privadm:'Administrador de privacidad',sysadmin:'Administrador del sistema'} },
    nav: { lightmode:'Modo claro', contrast:'Contraste AA', keyboard:'Teclado', screenreader:'Lectores de pantalla', touch:'Tamaños táctiles', animation:'Animación de vehículos', realtime:'Actualización en vivo', clustering:'Agrupación', overlap:'Superposición', tooltips:'Información contextual', clientmap:'Mapa de cliente', drivermap:'Mapa de conductor', dispatchmap:'Mapa de dispatcher', execmap:'Mapa ejecutivo', settings:'Configuración visual' },
    common: { export:'Exportar', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay vehículos activos en este momento.', emptyHint:'Revise los filtros aplicados, los turnos abiertos y las rutas asignadas.',
      errorT:'No se pudo cargar el mapa', errorHint:'El proveedor de mapas no respondió. Código interno MAP-503.', retry:'Reintentar',
      offlineT:'Sin conexión', offlineHint:'Se muestra la última posición recibida, no la posición actual.',
      deniedT:'No tiene acceso a esta vista de mapa', deniedHint:'Cada rol ve solo la flota, las rutas y el detalle que le corresponden.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada.',
      restricted:'Vista limitada por permisos', loadingT:'Cargando ubicación y rutas operacionales.', loadingHint:'Si la carga supera los —— segundos se ofrece reintentar y se muestra el estado del proveedor.' },
    mstat: { routeTraveled:'Ruta recorrida', routePending:'Ruta pendiente', active:'En ruta', stopped:'Detenido', delayed:'Retrasado', nosignal:'Sin señal', offroute:'Fuera de ruta', incident:'Con incidencia', inactive:'Inactivo',
      updated:'Actualizado hace', live:'En vivo', paused:'Actualización pausada', accuracy:'Precisión', lastSignal:'Última señal', nextStop:'Próxima parada', eta:'ETA', cluster:'vehículos en esta zona', zoomIn:'Acercar', zoomOut:'Alejar', center:'Centrar', fit:'Ajustar a ruta', layers:'Capas', traffic:'Tráfico', geofences:'Geocercas', refresh:'Actualizar', fullscreen:'Pantalla completa', legend:'Leyenda', hideLegend:'Ocultar leyenda', panel:'Panel de flota', collapse:'Colapsar panel' },

    lightmode: {
      title:'Modo claro', sub:'El modo claro es el estándar. El mapa se ve profesional sin depender de un tema oscuro.',
      map:{t:'Mapa en modo claro',panelT:'Flota',hint:'Fondo claro · sombras mínimas'},
      list:{t:'Decisiones del modo claro',exp:false,cols:['Elemento','Tratamiento','Contraste'],rows:[
        {c:['Fondo del mapa','Blanco azulado','Base de todo el sistema'],st:'ok',pill:'Definido'},
        {c:['Calles','Blanco con borde gris suave','Jerarquía por grosor'],st:'ok',pill:'Definido'},
        {c:['Texto','Azul muy oscuro sobre claro','Supera 7:1'],st:'ok',pill:'AAA'},
        {c:['Controles','Blanco con borde gris','Borde a 3:1'],st:'ok',pill:'AA'},
        {c:['Rutas','Azul eléctrico y azul marino','Verificado a 3:1'],st:'ok',pill:'AA'},
        {c:['Sombras','Solo bajo paneles','Separan sin oscurecer'],st:'ok',pill:'Definido'},
        {c:['Modo oscuro','No es el estándar','Solo si el usuario lo activa'],st:'neutral',pill:'Opcional'}]},
      note:'El modo oscuro puede existir como preferencia, pero ninguna decisión visual se toma pensando primero en él: la operación diurna sobre pantalla clara es el caso real.'
    },
    contrast: {
      title:'Contraste WCAG 2.2 AA', sub:'Cada combinación usada en el mapa está verificada. Lo que no cumple, no se usa.',
      list:{t:'Combinaciones verificadas',exp:true,cols:['Uso','Color','Sobre','Relación','Requisito','Resultado'],rows:[
        {c:['Texto normal','#10233F','#FFFFFF','15.1:1','4.5:1'],st:'ok',pill:'Cumple'},
        {c:['Texto normal sobre fondo claro','#10233F','#EEF4FC','13.3:1','4.5:1'],st:'ok',pill:'Cumple'},
        {c:['Texto secundario','#4A6183','#FFFFFF','6.2:1','4.5:1'],st:'ok',pill:'Cumple'},
        {c:['Título grande','#001B45','#EEF4FC','14.6:1','3:1'],st:'ok',pill:'Cumple'},
        {c:['Acción principal','#FFFFFF','#087CF0','3.6:1','4.5:1 texto grande'],st:'warn',pill:'Solo 15 px o más'},
        {c:['Borde de control','#D9E2EC','#FFFFFF','1.4:1','3:1'],st:'bad',pill:'Se refuerza a #A8BCD4'},
        {c:['Ruta sobre el mapa','#087CF0','#EEF4FC','3.4:1','3:1'],st:'ok',pill:'Cumple'},
        {c:['Alerta dorada','#8A6300','#FFFFFF','5.1:1','4.5:1'],st:'ok',pill:'Cumple'},
        {c:['Incidencia roja','#A93226','#FFFFFF','5.4:1','4.5:1'],st:'ok',pill:'Cumple'},
        {c:['Foco visible','#087CF0','Cualquier fondo','Contorno de 3 px','3:1'],st:'ok',pill:'Cumple'}]},
      panels:[{t:'Reglas adicionales',items:[{k:'Texto mínimo',v:'13 px en interfaz, 15 px en móvil'},{k:'Estado sin color',v:'Forma, icono o patrón siempre presente'},{k:'Foco',v:'Contorno de 3 px con separación'},{k:'Texto sobre el mapa',v:'Siempre con fondo propio'},{k:'Marcadores',v:'Borde claro para separarlos del plano'}]}],
      note:'Los valores de contraste se recalculan cuando cambia un color. Un color nuevo no entra al sistema sin su verificación registrada.'
    },
    keyboard: {
      title:'Accesibilidad por teclado', sub:'Todo el mapa se opera sin mouse, en un orden predecible.',
      list:{t:'Recorrido con teclado',exp:false,cols:['Orden','Elemento','Tecla','Resultado'],rows:[
        {c:['1','Buscador','Tabulador','Foco en la entrada'],st:'ok',pill:'Disponible'},
        {c:['2','Filtros','Tabulador y Enter','Abre el panel de filtros'],st:'ok',pill:'Disponible'},
        {c:['3','Lista de vehículos','Flechas','Recorre la flota'],st:'ok',pill:'Disponible'},
        {c:['4','Vehículo seleccionado','Enter','Enfoca y abre el detalle'],st:'ok',pill:'Disponible'},
        {c:['5','Detalle','Tabulador','Recorre acciones autorizadas'],st:'ok',pill:'Disponible'},
        {c:['6','Cerrar paneles','Escape','Cierra el panel superior'],st:'ok',pill:'Disponible'},
        {c:['7','Controles del mapa','Tabulador','Recorre la columna de controles'],st:'ok',pill:'Disponible'},
        {c:['8','Capas','Tecla L','Alterna la capa activa'],st:'ok',pill:'Disponible'},
        {c:['9','Leyenda','Tecla Y','Abre y cierra la leyenda'],st:'ok',pill:'Disponible'},
        {c:['10','Reintentar carga','Enter en el botón','Vuelve a solicitar datos'],st:'ok',pill:'Disponible'},
        {c:['11','Desplazar el mapa','Flechas con el mapa enfocado','Mueve la vista'],st:'ok',pill:'Disponible'}]},
      panels:[{t:'Reglas',items:[{k:'Trampas de foco',v:'No existen; Escape siempre sale'},{k:'Orden de tabulación',v:'Sigue el orden visual'},{k:'Foco al abrir un panel',v:'Va al título del panel'},{k:'Foco al cerrar',v:'Vuelve al elemento que lo abrió'},{k:'Gestos exclusivos',v:'Siempre tienen equivalente en botón'}]}],
      note:'Ningún control depende de arrastrar o de mantener presionado. Redimensionar el panel se hace con flechas cuando el separador tiene el foco.'
    },
    screenreader: {
      title:'Compatibilidad con lectores de pantalla', sub:'Cada elemento del mapa se anuncia con nombre, estado y dato útil, no como “imagen”.',
      list:{t:'Anuncios',exp:false,cols:['Elemento','Anuncio','Tipo','Actualización'],rows:[
        {c:['Marcador de vehículo','Vehículo TR3-204, en ruta, última actualización hace 12 segundos','Imagen con etiqueta','Al cambiar de estado'],st:'ok',pill:'Definido'},
        {c:['Marcador de parada','Parada 4, entrega pendiente, ventana ——:—— a ——:——','Imagen con etiqueta','Al completarse'],st:'ok',pill:'Definido'},
        {c:['Fila de la lista','TR3-118, retrasado —— minutos, próxima parada 7','Botón','Al ordenar la lista'],st:'ok',pill:'Definido'},
        {c:['Control de zoom','Acercar, nivel actual —— de ——','Botón','Al usarse'],st:'ok',pill:'Definido'},
        {c:['Capa activa','Geocercas, activada','Interruptor','Al alternar'],st:'ok',pill:'Definido'},
        {c:['Estado sin señal','Aviso: sin señal de dos vehículos','Región activa','Al detectarse'],st:'ok',pill:'Definido'},
        {c:['Error del mapa','Alerta: no se pudo cargar el mapa, código MAP-503','Alerta','Inmediata'],st:'ok',pill:'Definido'},
        {c:['Agrupación','Grupo de 6 vehículos, activar para acercar','Botón','Al cambiar el zoom'],st:'ok',pill:'Definido'}]},
      panels:[{t:'Qué se anuncia siempre',items:[{k:'Nombre',v:'Identificador legible'},{k:'Estado',v:'Con la misma palabra de la leyenda'},{k:'Valor actual',v:'Tiempo, distancia o cantidad'},{k:'Tipo de elemento',v:'Botón, interruptor o imagen'},{k:'Instrucción',v:'Qué ocurre al activarlo'}]},
        {t:'Alternativa al mapa',items:[{k:'Lista equivalente',v:'Toda la información del mapa en texto'},{k:'Orden',v:'Por prioridad operativa'},{k:'Cambios en vivo',v:'Anunciados con moderación'},{k:'Silencio',v:'Opción para pausar los anuncios'}]}],
      note:'Los cambios en vivo no se anuncian uno por uno: se agrupan cada cierto intervalo para no interrumpir a quien está leyendo la lista.'
    },
    touch: {
      title:'Tamaños táctiles', sub:'En tablet y móvil todo lo accionable mide al menos 44 × 44 px, con separación real.',
      map:{t:'Mapa táctil',panelT:'Próximas paradas',hint:'Controles y marcadores con área de 44 px'},
      list:{t:'Medidas',exp:false,cols:['Elemento','Área táctil','Separación','Nota'],rows:[
        {c:['Controles del mapa','44 × 44 px','8 px','Columna en el borde'],st:'ok',pill:'Cumple'},
        {c:['Marcador de vehículo','44 × 44 px','Agrupación al acercarse','El icono visible mide 26 px'],st:'ok',pill:'Cumple'},
        {c:['Marcador de parada','44 × 44 px','Agrupación al acercarse','El icono visible mide 24 px'],st:'ok',pill:'Cumple'},
        {c:['Filas de la lista','56 px de alto','Separador visible','Toda la fila es accionable'],st:'ok',pill:'Cumple'},
        {c:['Chips de filtro','44 px de alto','8 px','Se envuelven en varias líneas'],st:'ok',pill:'Cumple'},
        {c:['Cerrar panel','44 × 44 px','En la esquina alcanzable','También se cierra deslizando'],st:'ok',pill:'Cumple'},
        {c:['Acción principal',' 52 px de alto','Anclada abajo','Siempre visible en móvil'],st:'ok',pill:'Cumple'}]},
      panels:[{t:'Gestos y alternativas',items:[{k:'Pinza para zoom',v:'También botones de acercar y alejar'},{k:'Arrastrar el panel',v:'También botón de expandir'},{k:'Deslizar para cerrar',v:'También botón de cerrar'},{k:'Mantener presionado',v:'No se usa como única forma'},{k:'Doble toque',v:'No se usa para acciones críticas'}]}],
      note:'El área táctil puede ser mayor que el icono visible. Un marcador de 26 px se toca en un área de 44 px sin que el mapa se vea más pesado.'
    },
    animation: {
      title:'Animación de vehículos', sub:'El movimiento representa datos reales. Si no llegan datos nuevos, nada se mueve.',
      map:{t:'Movimiento interpolado',panelT:'Flota',hint:'Interpolación entre posiciones confirmadas'},
      list:{t:'Reglas de animación',exp:false,cols:['Situación','Comportamiento','Duración','Motivo'],rows:[
        {c:['Posición nueva recibida','Interpolación suave hasta el punto','Igual al intervalo de envío','Evita saltos bruscos'],st:'ok',pill:'Animado'},
        {c:['Cambio de rumbo','La punta gira gradualmente','—— ms','Refleja el giro real'],st:'ok',pill:'Animado'},
        {c:['Precisión baja','Movimiento reducido y halo visible','Sin interpolación fina','No se finge exactitud'],st:'warn',pill:'Reducido'},
        {c:['Sin señal','La animación se detiene','—','No se simula avance'],st:'bad',pill:'Detenido'},
        {c:['Vehículo inactivo','Sin animación','—','No hay operación'],st:'neutral',pill:'Detenido'},
        {c:['Salto imposible','Se descarta la posición y se marca','—','Probable error de GPS'],st:'bad',pill:'Descartado'},
        {c:['Preferencia de movimiento reducido',' Sin interpolación, solo cambio de posición','—','Ajuste de accesibilidad'],st:'ok',pill:'Respetado'}]},
      note:'Interpolar entre dos posiciones confirmadas es representar el trayecto. Continuar el movimiento sin datos nuevos sería inventarlo, y eso no se hace.'
    },
    realtime: {
      title:'Actualización en tiempo real', sub:'El mapa siempre dice si lo que se ve es en vivo, periódico o histórico.',
      map:{t:'Mapa en vivo',panelT:'Flota',hint:'Conexión activa · frecuencia visible'},
      list:{t:'Modos de actualización',exp:false,cols:['Modo','Origen','Frecuencia','Indicador','Cuándo se usa'],rows:[
        {c:['En vivo','Conexión persistente','Cada —— s','Punto verde y “En vivo”','Conexión estable'],st:'ok',pill:'Preferido'},
        {c:['Periódico','Consulta programada','Cada —— s','Punto ámbar y “Modo periódico”','Conexión inestable'],st:'warn',pill:'Degradado'},
        {c:['Manual','Botón de actualizar','A demanda','“Actualizado hace ——”','Red muy limitada'],st:'warn',pill:'Degradado'},
        {c:['Histórico','Consulta por fecha','No aplica','“No es en vivo”','Rango de fechas'],st:'neutral',pill:'Consulta'},
        {c:['Sin conexión','Datos en caché','No aplica','Franja de sin conexión','Sin red'],st:'bad',pill:'Degradado'}]},
      panels:[{t:'Al perder el tiempo real',items:[{k:'Reintentos',v:'—— intentos con espera creciente'},{k:'Cambio de modo',v:'Se anuncia en pantalla'},{k:'Etiqueta “En vivo”',v:'Se retira de inmediato'},{k:'Hora del dato',v:'Pasa a primer plano'},{k:'ETA',v:'Se marca como estimada'},{k:'Recuperación',v:'Se avisa cuando vuelve el tiempo real'}]}],
      note:'La palabra “En vivo” solo aparece con conexión activa y datos recientes. En cuanto una de las dos condiciones falla, la etiqueta desaparece.'
    },
    clustering: {
      title:'Agrupación de marcadores', sub:'Cuando hay demasiados marcadores juntos, se agrupan sin esconder lo crítico.',
      map:{t:'Agrupación activa',panelT:'Flota',hint:'Grupo con cantidad y estados críticos'},
      list:{t:'Cuándo y cómo',exp:false,cols:['Condición','Comportamiento','Contenido del grupo'],rows:[
        {c:['Más de —— vehículos en el área','Se agrupan por proximidad','Cantidad y estados críticos'],st:'ok',pill:'Agrupa'},
        {c:['Paradas a menos de —— m','Se agrupan por punto','Cantidad y orden de paradas'],st:'ok',pill:'Agrupa'},
        {c:['Zoom bajo','Agrupación por zona','Cantidad y área aproximada'],st:'ok',pill:'Agrupa'},
        {c:['Vehículo con incidencia','Nunca se oculta dentro del grupo','Marcador propio visible'],st:'bad',pill:'Excepción'},
        {c:['Vehículo sin señal','Se cuenta y se señala en el grupo','Indicador dentro del grupo'],st:'warn',pill:'Excepción'},
        {c:['Zoom alto','El grupo se separa','Marcadores individuales'],st:'ok',pill:'Separa'}]},
      panels:[{t:'El grupo muestra',items:[{k:'Cantidad',v:'Número de elementos'},{k:'Estados críticos',v:'Incidencias y sin señal destacados'},{k:'Área aproximada',v:'Extensión que cubre'},{k:'Acción',v:'Acercar al grupo'},{k:'Anuncio',v:'Grupo de —— vehículos, activar para acercar'}]}],
      note:'Una incidencia nunca queda escondida dentro de un grupo. Lo crítico se dibuja siempre por separado, incluso con el zoom más bajo.'
    },
    overlap: {
      title:'Manejo de superposición', sub:'Nada tapa nada: el mapa se reajusta antes que dejar información oculta.',
      map:{t:'Panel abierto con reajuste',panelT:'TR3-204',hint:'El trazado activo permanece visible'},
      list:{t:'Reglas de superposición',exp:false,cols:['Riesgo','Regla','Comportamiento'],rows:[
        {c:['Marcadores sobre controles','Los controles siempre arriba','El mapa se desplaza al enfocar'],st:'ok',pill:'Resuelto'},
        {c:['Paneles sobre datos','El panel ocupa su propia columna','El mapa se reencuadra'],st:'ok',pill:'Resuelto'},
        {c:['Tarjetas sobre rutas','No se usan tarjetas grandes','El detalle vive en el panel'],st:'ok',pill:'Resuelto'},
        {c:['Tooltip fuera de pantalla','Se reposiciona al lado contrario','Siempre dentro del área visible'],st:'ok',pill:'Resuelto'},
        {c:['Modal sobre el mapa','Solo para confirmaciones críticas','El resto usa paneles'],st:'ok',pill:'Resuelto'},
        {c:['Leyenda sobre marcadores','Se puede cerrar y no cubre el centro','Esquina inferior'],st:'ok',pill:'Resuelto'},
        {c:['Banner sobre la ruta','Se ubica en el borde superior','Ancho limitado'],st:'ok',pill:'Resuelto'}]},
      note:'Al abrir un panel, el mapa recalcula su encuadre para mantener visible la ruta activa. La operación no obliga a cerrar el panel para ver dónde va el vehículo.'
    },
    tooltips: {
      title:'Información contextual', sub:'Tooltips breves con lo justo para decidir; el detalle completo vive en el panel.',
      map:{t:'Tooltip compacto',panelT:'Flota',hint:'Máximo tres líneas por tooltip'},
      list:{t:'Contenido por elemento',exp:false,cols:['Elemento','Tooltip','Detalle completo en'],rows:[
        {c:['Vehículo','Código, estado y última señal','Panel de detalle del vehículo'],st:'ok',pill:'Tres líneas'},
        {c:['Parada','Orden, tipo y ventana horaria','Panel de la parada'],st:'ok',pill:'Tres líneas'},
        {c:['Ruta','Código, paradas y avance','Panel de la ruta'],st:'ok',pill:'Dos líneas'},
        {c:['Geocerca','Nombre y tipo de restricción','Configuración de zonas'],st:'ok',pill:'Dos líneas'},
        {c:['Incidencia','Tipo y hora de detección','Panel de la incidencia'],st:'ok',pill:'Dos líneas'},
        {c:['Almacén','Código y estado operativo','Módulo de almacén'],st:'ok',pill:'Dos líneas'}]},
      panels:[{t:'Reglas',items:[{k:'Longitud',v:'Máximo tres líneas'},{k:'Sin acciones',v:'El tooltip no contiene botones'},{k:'Aparición',v:'Al enfocar o al pasar el cursor'},{k:'Móvil',v:'Un toque muestra el tooltip, el segundo abre el panel'},{k:'Datos sensibles',v:'Nunca en el tooltip'}]}],
      note:'Si un tooltip necesita más de tres líneas, el contenido pertenece al panel. El tooltip sirve para decidir si vale la pena abrirlo.'
    },
    clientmap: {
      title:'Mapa de cliente', sub:'Solo el envío autorizado. Todo lo demás no aparece, ni atenuado ni sugerido.',
      map:{t:'TRK-0000-0000',panelT:'Envío',hint:'Posición aproximada · sector'},
      list:{t:'Qué ve y qué no',exp:false,cols:['Elemento','Cliente','Motivo'],rows:[
        {c:['Envío autorizado','Visible','Es su envío'],st:'ok',pill:'Visible'},
        {c:['Ruta relevante','Visible en forma simplificada','Ayuda a entender el avance'],st:'ok',pill:'Visible'},
        {c:['Posición aproximada','Visible por sector','Protección de terceros'],st:'ok',pill:'Visible'},
        {c:['Progreso y ETA','Visible','Información del servicio'],st:'ok',pill:'Visible'},
        {c:['Próxima actualización','Visible','Evita recargas innecesarias'],st:'ok',pill:'Visible'},
        {c:['Otros vehículos','No visible','No le corresponden'],st:'bad',pill:'Oculto'},
        {c:['Otras rutas','No visible','Información operativa'],st:'bad',pill:'Oculto'},
        {c:['Otros clientes','No visible','Separación de datos'],st:'bad',pill:'Oculto'},
        {c:['Coordenadas exactas','No visible','Regla de privacidad'],st:'bad',pill:'Oculto'},
        {c:['Domicilios no relacionados','No visible','Protección de domicilio'],st:'bad',pill:'Oculto'}]},
      note:'El cliente ve el avance de su envío, no la operación de TR3SLOG. Esa frontera es la misma que definen los permisos de privacidad.'
    },
    drivermap: {
      title:'Mapa de conductor', sub:'Una ruta, una próxima parada y una acción principal. El resto se retira de la vista.',
      map:{t:'Mi ruta activa',panelT:'Próximas paradas',hint:'Hoja inferior · acción principal visible'},
      panels:[{t:'Contenido',items:[{k:'Ruta activa',v:'Solo la del turno'},{k:'Próxima parada',v:'Dirección autorizada y ventana'},{k:'Distancia',v:'—— km'},{k:'ETA',v:'——:——'},{k:'Navegación',v:'Abre la app de mapas del dispositivo'},{k:'Estado GPS',v:'Precisión y advertencia si es baja'},{k:'Estado de conexión',v:'En vivo o sin conexión'},{k:'Confirmar llegada',v:'Acción principal, siempre visible'}]},
        {t:'Menos distracción',items:[{k:'Otros vehículos',v:'No se muestran'},{k:'Paradas futuras',v:'Solo en la lista, no sobre el mapa'},{k:'Notificaciones',v:'Agrupadas, nunca sobre la ruta'},{k:'Botón de emergencia',v:'Presente y separado del resto'},{k:'Instrucciones',v:'Texto corto, una a la vez'},{k:'Con el vehículo en movimiento',v:'Formularios bloqueados'}]}],
      note:'La pantalla del conductor no compite por su atención. Cuando el vehículo está en movimiento, solo quedan disponibles la navegación, la llegada y la emergencia.'
    },
    dispatchmap: {
      title:'Mapa de dispatcher', sub:'Flota completa autorizada y acciones rápidas sin salir del mapa.',
      map:{t:'Flota y rutas del turno',panelT:'Flota',hint:'Acciones rápidas desde el panel'},
      list:{t:'Acciones sin abrir otra página',exp:false,cols:['Acción','Desde','Confirmación','Registro'],rows:[
        {c:['Reasignar parada','Panel del vehículo','Confirmación breve','Sí'],st:'ok',pill:'Disponible'},
        {c:['Reasignar ruta','Panel de la ruta','Confirmación con motivo','Sí'],st:'ok',pill:'Disponible'},
        {c:['Contactar conductor','Panel del vehículo','Canal registrado','Sí'],st:'ok',pill:'Disponible'},
        {c:['Marcar incidencia','Marcador o panel','Tipo y nota','Sí'],st:'ok',pill:'Disponible'},
        {c:['Autorizar desvío','Panel de la ruta','Motivo obligatorio','Sí'],st:'ok',pill:'Disponible'},
        {c:['Reordenar paradas','Panel de la ruta','Confirmación','Sí'],st:'ok',pill:'Disponible'},
        {c:['Cerrar turno','Panel del vehículo','Confirmación','Sí'],st:'warn',pill:'Con verificación'}]},
      panels:[{t:'Siempre a la vista',items:[{k:'Alertas abiertas',v:'Ordenadas por severidad'},{k:'Vehículos sin señal',v:'Separados del resto'},{k:'Desvíos activos',v:'Con motivo declarado'},{k:'Rutas en riesgo de SLA',v:'Marcadas'},{k:'Geocercas',v:'Capa activa por defecto'}]}],
      note:'Cada acción rápida queda registrada con usuario, hora y motivo. La velocidad en el despacho no sustituye la trazabilidad.'
    },
    execmap: {
      title:'Mapa ejecutivo', sub:'Información agregada por mercado. Sin domicilios, sin coordenadas y sin nombres de personas.',
      map:{t:'Cobertura por mercado',panelT:'',hint:'Vista agregada · sin detalle individual'},
      stats:[{k:'Vehículos activos',v:'——',d:'Referencia'},{k:'Rutas activas',v:'——',d:'Referencia'},{k:'Mercados operando',v:'——',d:'Referencia'},{k:'Incidencias abiertas',v:'——',d:'Referencia'},{k:'Rutas con retraso',v:'——',d:'Referencia'},{k:'Cumplimiento de SLA',v:'—— %',d:'Referencia'},{k:'Cobertura de zonas',v:'—— %',d:'Referencia'},{k:'Capacidad utilizada',v:'—— %',d:'Referencia'}],
      panels:[{t:'Lo que no incluye',items:[{k:'Domicilios',v:'No se muestran'},{k:'Coordenadas detalladas',v:'No se muestran'},{k:'Vehículo individual',v:'No es el foco'},{k:'Conductores por nombre',v:'No se muestran'},{k:'Datos de un solo cliente',v:'Solo agregados'}]}],
      note:'La vista ejecutiva sirve para decidir sobre mercados y capacidad. Cuando una decisión necesita el detalle, se pide al equipo de operaciones con el permiso correspondiente.'
    },
    settings: {
      title:'Configuración visual de mapas', sub:'Preferencias por usuario y por rol. El nivel de detalle nunca supera lo que el rol tiene permitido.',
      list:{t:'Preferencias',exp:false,cols:['Preferencia','Valores','Por defecto','Alcance'],rows:[
        {c:['Tema','Claro','Claro','Usuario'],st:'ok',pill:'Activo'},
        {c:['Densidad de etiquetas','Baja, media y alta','Baja','Usuario'],st:'ok',pill:'Activo'},
        {c:['Tamaño de marcadores','Normal y grande','Normal','Usuario'],st:'ok',pill:'Activo'},
        {c:['Capas visibles','Paradas, geocercas y zonas','Paradas y geocercas','Usuario'],st:'ok',pill:'Activo'},
        {c:['Tráfico','Activado o desactivado','Desactivado','Usuario'],st:'neutral',pill:'Opcional'},
        {c:['Agrupación','Activada o desactivada','Activada','Usuario'],st:'ok',pill:'Activo'},
        {c:['Animación','Completa, reducida o ninguna','Completa','Usuario'],st:'ok',pill:'Activo'},
        {c:['Frecuencia visual','Cada —— s','Según el modo','Rol'],st:'ok',pill:'Activo'},
        {c:['Movimiento reducido','Sigue al sistema operativo','Automático','Usuario'],st:'ok',pill:'Activo'},
        {c:['Alto contraste','Activado o desactivado','Desactivado','Usuario'],st:'neutral',pill:'Opcional'},
        {c:['Nivel de detalle','Exacto, sector o ciudad','Según el rol','Rol'],st:'warn',pill:'Limitado por permisos'}]},
      panels:[{t:'Límites',items:[{k:'Detalle por rol',v:'La preferencia nunca amplía permisos'},{k:'Coordenadas exactas',v:'Solo si el rol las tiene autorizadas'},{k:'Capas restringidas',v:'No aparecen si no hay permiso'},{k:'Persistencia',v:'Por usuario y dispositivo'},{k:'Restablecer',v:'Vuelve a los valores por defecto'}]}],
      note:'La configuración visual cambia cómo se ve el mapa, nunca qué datos se pueden ver. Los permisos siguen definiéndose en el módulo de privacidad.'
    }
  };
})();
