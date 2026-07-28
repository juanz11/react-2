// Operaciones avanzadas, automatización y personal (103–110) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.ops = {
    shell: { portal:'Operaciones avanzadas', account:'TR3SLOG · Administración de operaciones', signout:'Cerrar sesión', searchPh:'Buscar envío, ruta, regla, tarea o turno',
      demo:'Cifras de referencia', section:{control:'Control y planificación',automation:'Automatización y personal'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error'},
      roles:{super:'Superadministrador',exec:'Dirección ejecutiva',finance:'Gerente de finanzas',ops:'Gerente de operaciones',support:'Agente de soporte',compliance:'Revisor de cumplimiento',partner:'Socio'} },
    nav: { tower:'Torre de control', routeopt:'Optimización de rutas', forecast:'Pronóstico de demanda', capplan:'Planificación de capacidad', assign:'Reglas de asignación', exrules:'Reglas de excepción', tasks:'Tareas operativas', shifts:'Turnos y personal' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste los filtros o el período para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      deniedT:'No tiene acceso a esta sección', deniedHint:'El control operativo está limitado a roles autorizados. Solicite acceso a un administrador de la organización.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial de auditoría', auditNote:'Los registros de auditoría son inmutables y no pueden ser editados por administradores.',
      restricted:'Restringido a roles autorizados' },
    tower: {
      title:'Torre de control de operaciones', sub:'Panorama operativo en vivo con navegación al detalle de cada incidencia.',
      stats:[{k:'Envíos en tránsito',v:'——',d:'Ahora'},{k:'Rutas activas',v:'——',d:'Ahora'},{k:'Retrasos',v:'——',d:'Requiere acción'},{k:'Excepciones de paquetes',v:'——',d:'Requiere acción'},{k:'Faltas de capacidad',v:'——',d:'Próximas 24 h'},{k:'Retenciones internacionales',v:'——',d:'Aduanas'}],
      filters:['Todos los mercados','Estados Unidos','Puerto Rico','República Dominicana','Prioridad alta','Solo retrasos'],
      issues:{t:'Incidencias abiertas',exp:true,cols:['Incidencia','Referencia','Mercado','Detección','Impacto','Responsable','Prioridad','Estado'],rows:[
        {c:['Ruta atrasada','RT-4412','San Juan, PR','2026-07-27 09:10','9 paradas en riesgo','Despachador','Alta'],st:'bad',pill:'Abierta'},
        {c:['Falta de capacidad','Bayamón · tarde','Puerto Rico','2026-07-27 08:40','—— paradas sin asignar','Operaciones','Alta'],st:'warn',pill:'En proceso'},
        {c:['Retención aduanal','CN-0421','US → DO','2026-07-26 16:20','—— paquetes','Cumplimiento','Media'],st:'warn',pill:'En proceso'},
        {c:['Escaneo fallido','PKG-88412','Miami, FL','2026-07-27 07:05','1 paquete','Almacén','Media'],st:'info',pill:'En revisión'},
        {c:['Aviso por clima','Santo Domingo','República Dominicana','2026-07-27 06:00','Rutas retrasadas','Operaciones','Baja'],st:'info',pill:'En monitoreo'}]},
      priority:{t:'Envíos de alta prioridad',cols:['Envío','Cuenta','Compromiso','Estado','Riesgo'],rows:[
        {c:['TR3-884120','Distribuidora Caribe','Hoy · 14:00','En reparto'],st:'bad',pill:'En riesgo'},
        {c:['TR3-884077','Almacén Bayamón','Hoy · 16:00','En tránsito'],st:'warn',pill:'En observación'},
        {c:['TR3-883940','Importadora RD','2026-07-29','Retención aduanal'],st:'warn',pill:'En observación'}]},
      panels:[{t:'Indicadores de riesgo operativo',items:[{k:'Riesgo de puntualidad hoy',v:'—— % de envíos'},{k:'Rutas sobre capacidad',v:'——'},{k:'Capacidad de socios disponible',v:'—— %'},{k:'Excepciones abiertas más de 4 h',v:'——'},{k:'Escalamientos hoy',v:'——'}]},
        {t:'Ir al detalle',items:[{k:'Ruta atrasada',v:'Abrir ruta RT-4412'},{k:'Falta de capacidad',v:'Abrir planificación de capacidad'},{k:'Retención aduanal',v:'Abrir documentación aduanal'},{k:'Escaneo fallido',v:'Abrir historial del paquete'}]}],
      note:'Cada indicador enlaza al registro subyacente; la torre de control reporta incidencias pero no las resuelve automáticamente.'
    },
    routeopt: {
      title:'Optimización avanzada de rutas', sub:'Plan recomendado con las restricciones que lo generaron y opción de anulación manual.',
      stats:[{k:'Conductores incluidos',v:'——',d:'Referencia'},{k:'Vehículos incluidos',v:'——',d:'Referencia'},{k:'Paradas planificadas',v:'——',d:'Referencia'},{k:'Costo estimado',v:'$ ——',d:'Estimado'}],
      filters:['Plan recomendado','Alternativa A','Alternativa B','Plan actual'],
      compare:{t:'Comparación de optimización',exp:true,cols:['Plan','Rutas','Conductores','Distancia','Duración','Costo','Ventanas cumplidas','Restricciones incumplidas','Selección'],rows:[
        {c:['Recomendado','——','——','—— mi','—— h','$ ——','—— %','0'],st:'ok',pill:'Recomendado'},
        {c:['Alternativa A','——','——','—— mi','—— h','$ ——','—— %','1 · jornada laboral'],st:'warn',pill:'No seleccionado'},
        {c:['Alternativa B','——','——','—— mi','—— h','$ ——','—— %','2 · capacidad'],st:'bad',pill:'No seleccionado'},
        {c:['Plan actual','——','——','—— mi','—— h','$ ——','—— %','1 · zona restringida'],st:'neutral',pill:'En uso'}]},
      panels:[{t:'Por qué se recomendó este plan',items:[{k:'Ventanas de entrega',v:'Todas las ventanas comprometidas se cumplen'},{k:'Capacidad',v:'Ningún vehículo sobre el límite de peso o volumen'},{k:'Jornada laboral',v:'Ningún conductor sobre el límite diario'},{k:'Zonas restringidas',v:'Zona portuaria evitada · sin escolta disponible'},{k:'Costo',v:'Menor costo entre los planes que cumplen'}]},
        {t:'Restricciones aplicadas',items:[{k:'Vehículos',v:'—— unidades · capacidad por unidad'},{k:'Conductores',v:'—— disponibles · máx —— h'},{k:'Prioridades de recolección',v:'Cuentas empresariales primero'},{k:'Ventanas de entrega',v:'Según compromiso por envío'},{k:'Zonas restringidas',v:'2 zonas excluidas'}]}],
      routes:{t:'Rutas planificadas',cols:['Ruta','Conductor','Vehículo','Paradas','Ventana','Distancia','Duración','Estado'],rows:[
        {c:['RT-4419','R. Núñez','Van 214','18','08:00 – 14:00','—— mi','—— h'],st:'ok',pill:'Lista'},
        {c:['RT-4420','A. Bello','Van 208','15','08:30 – 14:30','—— mi','—— h'],st:'ok',pill:'Lista'},
        {c:['RT-4421','Última Milla PR','Socio','12','09:00 – 15:00','—— mi','—— h'],st:'warn',pill:'En licitación'}]},
      steps:{t:'Aprobación del plan',items:['Generado','Revisado por despacho','Ajustado','Aprobado','Publicado a conductores'],action:'Avanzar plan',ok:'Plan avanzado y registrado en la auditoría.'},
      note:'El despachador puede anular cualquier recomendación; se registran el motivo y la restricción afectada.'
    },
    forecast: {
      title:'Pronóstico de demanda', sub:'Son estimaciones, no resultados garantizados: cada cifra incluye un rango de confianza.',
      stats:[{k:'Volumen proyectado · 7 días',v:'——',d:'Estimado'},{k:'Volumen proyectado · 30 días',v:'——',d:'Estimado'},{k:'Brecha de capacidad',v:'——',d:'Estimado'},{k:'Rango de confianza',v:'± —— %',d:'Estimado'}],
      filters:['Por día','Por mercado','Por servicio','Por cliente','Tendencia estacional'],
      list:{t:'Pronóstico',exp:true,cols:['Período','Mercado','Servicio','Volumen proyectado','Estimación baja','Estimación alta','Capacidad disponible','Brecha','Confianza'],rows:[
        {c:['2026-07-28','Puerto Rico','Paquetería nacional','——','——','——','——','——'],st:'ok',pill:'Media'},
        {c:['2026-07-29','Puerto Rico','Paquetería nacional','——','——','——','——','——'],st:'warn',pill:'Baja'},
        {c:['2026-07-30','República Dominicana','Consolidado','——','——','——','——','——'],st:'ok',pill:'Media'},
        {c:['Semana 32','Estados Unidos','Almacenaje','——','——','——','——','——'],st:'ok',pill:'Alta'},
        {c:['Agosto','Todos los mercados','Todos los servicios','——','——','——','——','——'],st:'warn',pill:'Baja'}]},
      panels:[{t:'Necesidades de recursos (estimadas)',items:[{k:'Conductores necesarios',v:'—— por día'},{k:'Vehículos necesarios',v:'—— por día'},{k:'Capacidad de socios necesaria',v:'—— paradas'},{k:'Espacio de almacén',v:'—— tarimas'}]},
        {t:'Cómo se construye la estimación',items:[{k:'Volumen histórico',v:'Últimos 12 meses'},{k:'Estacionalidad',v:'Calendarios de feriados y escolares'},{k:'Compromisos empresariales',v:'Volúmenes contratados'},{k:'Confianza',v:'Rango más amplio con menos historia'},{k:'Limitación',v:'No es un resultado garantizado'}]}],
      note:'Los pronósticos se identifican como estimaciones y no deben presentarse al cliente como compromisos.'
    },
    capplan: {
      title:'Planificación de capacidad', sub:'Demanda pronosticada frente a capacidad disponible, con acciones operativas recomendadas.',
      stats:[{k:'Conductores requeridos',v:'——',d:'Estimado'},{k:'Conductores disponibles',v:'——',d:'Confirmado'},{k:'Vehículos requeridos',v:'——',d:'Estimado'},{k:'Faltante',v:'——',d:'Requiere acción'}],
      filters:['Próximos 7 días','Próximos 30 días','Por hub','Por mercado','Escenarios'],
      list:{t:'Capacidad vs. demanda',exp:true,cols:['Período','Hub o mercado','Demanda pronosticada','Capacidad propia','Capacidad de socios','Total disponible','Faltante','Acción recomendada','Estado'],rows:[
        {c:['2026-07-28','Hub Miami','——','——','——','——','—','Mantener el plan'],st:'ok',pill:'Cubierto'},
        {c:['2026-07-29','Hub San Juan','——','——','——','——','——','Reservar capacidad de socio'],st:'warn',pill:'Faltante'},
        {c:['2026-07-30','Santo Domingo','——','——','——','——','——','Agregar ruta · ampliar ventana'],st:'warn',pill:'Faltante'},
        {c:['Semana 32','Todos los mercados','——','——','——','——','—','Mantener el plan'],st:'ok',pill:'Cubierto'}]},
      panels:[{t:'Escenarios de planificación',items:[{k:'Escenario base',v:'Pronóstico según estimación'},{k:'Escenario alto',v:'+—— % de volumen'},{k:'Escenario bajo',v:'-—— % de volumen'},{k:'Socio no disponible',v:'Solo flota propia'},{k:'Escenario seleccionado',v:'Base'}]},
        {t:'Acciones recomendadas',items:[{k:'San Juan · 07-29',v:'Reservar capacidad de socio'},{k:'Santo Domingo · 07-30',v:'Agregar ruta · ampliar ventana'},{k:'Miami · semana 32',v:'Sin acción requerida'},{k:'Aprobación',v:'Gerente de operaciones'}]}],
      note:'Las acciones de capacidad son propuestas: un gerente de operaciones confirma cada una antes de cambiar el plan.'
    },
    assign: {
      title:'Reglas de asignación automatizada', sub:'Cómo se propone el trabajo a conductores y socios, con orden de prioridad y anulación manual.',
      filters:['Todas','Elegibilidad del conductor','Capacidad','Área de servicio','Prioridad','Carga de trabajo'],
      list:{t:'Reglas',exp:true,cols:['Prioridad','Regla','Condición','Aplica a','Acción','Anulación','Estado'],rows:[
        {c:['1','Coincidencia de área','La zona del conductor coincide con la del envío','Todos los envíos','Elegible','No permitida'],st:'ok',pill:'Activa'},
        {c:['2','Capacidad del vehículo','Peso y volumen dentro de límites','Todos los envíos','Elegible','No permitida'],st:'ok',pill:'Activa'},
        {c:['3','Disponibilidad del conductor','En turno y sin carga máxima','Todos los envíos','Elegible','Permitida con motivo'],st:'ok',pill:'Activa'},
        {c:['4','Requisito del cliente','La cuenta exige conductor certificado','Cuentas empresariales','Restringir','Permitida con motivo'],st:'ok',pill:'Activa'},
        {c:['5','Prioridad del envío','Prioridad alta primero','Todos los envíos','Ordenar','Permitida con motivo'],st:'ok',pill:'Activa'},
        {c:['6','Preferencia de socio','Socio contratado para la zona','Última milla','Preferir','Permitida con motivo'],st:'warn',pill:'Borrador'},
        {c:['7','Carga máxima','—— paradas por conductor por día','Todos los conductores','Bloquear','Permitida con motivo'],st:'ok',pill:'Activa'}]},
      toggles:{t:'Comportamiento de las reglas',items:[
        {k:'Proponer asignaciones automáticamente',on:true},{k:'Requerir confirmación del despachador antes de publicar',on:true},
        {k:'Permitir anulación manual con motivo registrado',on:true},{k:'Respetar límites de jornada del conductor',on:true},
        {k:'Asignar fuera del área de servicio',on:false}]},
      hist:{t:'Historial de auditoría',cols:['Fecha','Usuario','Cambio','Valor anterior','Valor nuevo'],rows:[
        {c:['2026-07-24 10:22','J. Rivas','Prioridad de regla modificada','5','4']},
        {c:['2026-07-20 15:40','J. Rivas','Carga máxima actualizada','—— paradas','—— paradas']},
        {c:['2026-07-18 09:05','Superadministrador','Regla creada','—','Preferencia de socio']}]},
      note:'Las asignaciones son propuestas: ningún trabajo se publica a un conductor sin confirmación del despachador.'
    },
    exrules: {
      title:'Reglas de automatización de excepciones', sub:'Qué dispara un caso, a quién se notifica y qué evidencia se requiere para cerrarlo.',
      filters:['Todas','Retrasos','Escaneos','Rutas','Evidencia','Pagos'],
      list:{t:'Reglas',exp:true,cols:['Disparador','Umbral','Crea caso','Escala a','Canal','Requiere revisión humana','Estado'],rows:[
        {c:['Retraso en entrega','Más de —— h del compromiso','Sí','Despachador','Push · correo','Sí'],st:'ok',pill:'Activa'},
        {c:['Escaneo fallido','Sin escaneo en el hub esperado','Sí','Líder de almacén','Correo','Sí'],st:'ok',pill:'Activa'},
        {c:['Desvío de ruta','Fuera del área planificada','Sí','Gerente de operaciones','Push','Sí'],st:'ok',pill:'Activa'},
        {c:['Falta prueba de entrega','Entregado sin firma ni foto','Sí','Despachador','Correo','Sí'],st:'ok',pill:'Activa'},
        {c:['Envío de alto valor','Valor declarado sobre $ ——','Sí','Revisor de cumplimiento','Correo','Sí'],st:'ok',pill:'Activa'},
        {c:['Condición de manejo','Cadena de frío o frágil incumplida','Sí','Líder de almacén','Push · correo','Sí'],st:'warn',pill:'Borrador'},
        {c:['Queja del cliente','Severidad alta','Sí','Líder de soporte','Correo','Sí'],st:'ok',pill:'Activa'},
        {c:['Problema de pago','Pago fallido en envío activo','Sí','Gerente de finanzas','Correo','Sí'],st:'ok',pill:'Activa'}]},
      toggles:{t:'Límites de la automatización',items:[
        {k:'Crear el caso automáticamente',on:true},{k:'Notificar al responsable de inmediato',on:true},
        {k:'Cerrar casos automáticamente',on:false},{k:'Requerir evidencia antes de cerrar',on:true},
        {k:'Escalar si no hay respuesta en —— h',on:true}]},
      panels:[{t:'Requisitos de cierre',items:[{k:'Caso por retraso',v:'Nuevo compromiso comunicado'},{k:'Escaneo fallido',v:'Paquete localizado y escaneado'},{k:'Falta prueba',v:'Evidencia adjunta o excepción registrada'},{k:'Queja',v:'Resumen de resolución y respuesta al cliente'},{k:'Cerrado por',v:'Siempre un usuario identificado'}]}],
      note:'La automatización abre y encamina casos; nunca cierra un incidente sin verificación humana.'
    },
    tasks: {
      title:'Gestión de tareas operativas', sub:'Tareas vinculadas a envíos, rutas, clientes y departamentos.',
      stats:[{k:'Tareas abiertas',v:'——',d:'Referencia'},{k:'Vencen hoy',v:'——',d:'Referencia'},{k:'Vencidas',v:'——',d:'Requiere acción'},{k:'Sin asignar',v:'——',d:'Requiere asignación'}],
      filters:['Todas','Mías','Sin asignar','Vencidas','Almacén','Despacho','Soporte','Finanzas'],
      list:{t:'Tareas',exp:true,cols:['Tarea','Relacionada con','Departamento','Asignada a','Prioridad','Vencimiento','Adjuntos','Estado'],rows:[
        {c:['Reubicar paquete tras escaneo fallido','PKG-88412','Almacén','C. Méndez','Alta','2026-07-27','1'],st:'warn',pill:'En proceso'},
        {c:['Confirmar nueva ventana de entrega','TR3-884120','Despacho','J. Rivas','Alta','2026-07-27','0'],st:'bad',pill:'Vencida'},
        {c:['Recuperar prueba de entrega','TR3-883712','Despacho','R. Núñez','Media','2026-07-28','0'],st:'warn',pill:'En proceso'},
        {c:['Solicitar documento fiscal faltante','Distribuidora Caribe','Cumplimiento','C. Herrera','Media','2026-07-30','2'],st:'info',pill:'Esperando al cliente'},
        {c:['Preparar liquidación ST-5120','Última Milla PR','Finanzas','A. Peralta','Baja','2026-07-31','3'],st:'ok',pill:'Abierta'}]},
      form:{t:'Nueva tarea',fields:[{l:'Título de la tarea',ph:'Qué debe hacerse',span:2},{l:'Registro relacionado',ph:'Envío, ruta, cliente…',span:1},{l:'Departamento',ph:'Almacén, despacho, soporte…',span:1},{l:'Asignada a',ph:'Miembro del equipo',span:1},{l:'Fecha de vencimiento',ph:'AAAA-MM-DD',span:1},{l:'Comentarios',ph:'Contexto, instrucciones o evidencia requerida',span:2}],submit:'Crear tarea',ok:'Tarea creada y asignada.'},
      panels:[{t:'Evidencia de cumplimiento',items:[{k:'Reubicar paquete',v:'Se requiere nuevo escaneo'},{k:'Confirmar ventana',v:'Confirmación del cliente'},{k:'Recuperar prueba',v:'Firma o foto'},{k:'Documento fiscal',v:'Archivo en expediente'},{k:'Liquidación',v:'Aprobación de finanzas'}]}],
      note:'Una tarea se completa solo con la evidencia que su tipo requiere; los comentarios y adjuntos quedan en el registro.'
    },
    shifts: {
      title:'Turnos y programación de personal', sub:'Cobertura por rol y turno, con conflictos, ausencias y flujo de aprobación.',
      stats:[{k:'Programados hoy',v:'——',d:'Referencia'},{k:'Brechas de cobertura',v:'——',d:'Requiere acción'},{k:'Horas extra',v:'——',d:'Semana'},{k:'Aprobaciones pendientes',v:'——',d:'Cambios · ausencias'}],
      filters:['Hoy','Esta semana','Conductores','Despachadores','Almacén','Conflictos'],
      list:{t:'Programación',exp:true,cols:['Empleado','Rol','Turno','Horas','Mercado','Disponibilidad','Horas extra','Estado'],rows:[
        {c:['R. Núñez','Conductor','06:00 – 14:00','8','Puerto Rico','Confirmada','0'],st:'ok',pill:'Programado'},
        {c:['A. Bello','Conductor','08:00 – 16:00','8','Puerto Rico','Confirmada','—'],st:'ok',pill:'Programado'},
        {c:['C. Méndez','Almacén','05:00 – 13:00','8','Miami','Confirmada','——'],st:'warn',pill:'Horas extra'},
        {c:['J. Rivas','Despachador','07:00 – 15:00','8','Todos','Confirmada','0'],st:'ok',pill:'Programado'},
        {c:['L. Ortega','Conductor','—','—','República Dominicana','Ausencia solicitada','—'],st:'bad',pill:'Brecha de cobertura'},
        {c:['M. Peña','Conductor','09:00 – 17:00','8','República Dominicana','Cambio solicitado','0'],st:'info',pill:'En espera de aprobación'}]},
      panels:[{t:'Conflictos y brechas',items:[{k:'Santo Domingo · 07-30',v:'Falta 1 conductor'},{k:'Miami · almacén',v:'Horas extra sobre el límite'},{k:'Cambio M. Peña ↔ L. Ortega',v:'En espera de aprobación'},{k:'Doble asignación',v:'Ninguna detectada'}]},
        {t:'Flujo de aprobación',items:[{k:'Solicitud de ausencia',v:'Gerente de operaciones'},{k:'Cambio de turno',v:'Gerente de operaciones'},{k:'Horas extra sobre el límite',v:'Gerente de operaciones · visible a finanzas'},{k:'Publicación del calendario',v:'Gerente de operaciones'}]}],
      steps:{t:'Aprobación del calendario',items:['Borrador','Conflictos revisados','Aprobado','Publicado','Confirmado'],action:'Avanzar calendario',ok:'Calendario avanzado y registrado en la auditoría.'},
      note:'Los límites de jornada se aplican al asignar rutas: un turno con horas extra sin aprobar no puede publicarse.'
    }
  };
})();
