// Retención, eliminación, derechos, incidentes y configuración de privacidad (248–260) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.pv4 = {
    shell: { portal:'Privacidad · retención y derechos', account:'TR3SLOG · Privacidad y cumplimiento', signout:'Cerrar sesión', searchPh:'Buscar solicitud, caso, registro o incidente',
      demo:'Cifras de referencia', section:{ret:'Retención y eliminación',rights:'Derechos de las personas',gov:'Incidentes y configuración'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{privadm:'Administrador de privacidad',secadm:'Administrador de seguridad',compliance:'Revisor de cumplimiento',orgowner:'Propietario de la organización',ops:'Gerente de operaciones',disp:'Despachador',support:'Soporte al cliente',clientadm:'Administrador de cliente',driver:'Conductor',auditor:'Auditor',sysadmin:'Administrador del sistema'} },
    nav: { rules:'Reglas de retención', hold:'Retención legal', queue:'Cola de eliminación', secdel:'Eliminación segura', anon:'Anonimización', reqaccess:'Solicitudes de acceso', reqfix:'Solicitudes de corrección', reqdel:'Solicitudes de eliminación', incidents:'Centro de incidentes', response:'Respuesta a incidentes', cfgaudit:'Auditoría de configuración', reports:'Reportes de privacidad', settings:'Configuración de privacidad GPS' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filtros', search:'Buscar', save:'Guardar cambios', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste el período, el tipo de dato o el estado para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Los cambios se guardan y se sincronizan al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Retención, eliminación y derechos están limitados a privacidad y cumplimiento. Solicite acceso al administrador de privacidad.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada con enlace cifrado y temporal.',
      restricted:'Restringido a roles autorizados' },

    rules: {
      title:'Reglas de retención recomendadas', sub:'Cada dato de ubicación tiene un plazo definido, una base y una acción al vencer. Ningún dato se conserva sin regla.',
      list:{t:'Reglas por tipo de dato',exp:true,cols:['Dato','Plazo recomendado','Base','Acción al vencer','Excepción','Aprobación','Estado'],rows:[
        {c:['Posiciones en vivo','Se descartan al cerrar el turno','Operación','Eliminación','Incidente abierto','Privacidad'],st:'ok',pill:'Vigente'},
        {c:['Historial de ruta','—— días','Operación y reclamos','Anonimización','Reclamo o disputa','Privacidad'],st:'ok',pill:'Vigente'},
        {c:['Sesiones de rastreo','—— días','Auditoría','Eliminación','Retención legal','Privacidad'],st:'ok',pill:'Vigente'},
        {c:['Evidencia de entrega','—— meses','Contrato con el cliente','Eliminación','Reclamo abierto','Cumplimiento'],st:'ok',pill:'Vigente'},
        {c:['Direcciones residenciales','Mientras el envío esté activo','Necesidad operativa','Enmascaramiento permanente','Devolución en curso','Privacidad'],st:'ok',pill:'Vigente'},
        {c:['Registro de acceso a ubicaciones','—— meses','Auditoría inmutable','Se conserva','No aplica','Cumplimiento'],st:'info',pill:'Sin eliminación'},
        {c:['Exportaciones GPS','—— días','Auditoría','Eliminación del archivo','Investigación abierta','Seguridad'],st:'ok',pill:'Vigente'},
        {c:['Datos de dispositivo','Mientras esté autorizado','Seguridad','Eliminación al revocar','No aplica','Seguridad'],st:'ok',pill:'Vigente'},
        {c:['Coordenadas en reportes','No se conservan','Minimización','No se generan','Autorización expresa','Privacidad'],st:'ok',pill:'Vigente'},
        {c:['Datos de conductores inactivos','—— días tras la baja','Laboral y legal','Anonimización','Proceso abierto','Privacidad'],st:'warn',pill:'En revisión'}]},
      panels:[{t:'Cómo se aplica una regla',items:[{k:'1 · Vencimiento',v:'El sistema marca el registro, no lo elimina de inmediato'},{k:'2 · Verificación',v:'Se comprueba retención legal, reclamo o investigación'},{k:'3 · Aprobación',v:'Privacidad autoriza la acción'},{k:'4 · Ejecución',v:'Eliminación o anonimización registrada'},{k:'5 · Evidencia',v:'Certificado con fecha, usuario y alcance'}]},
        {t:'Nunca se elimina',items:[{k:'Registro de acceso',v:'Auditoría inmutable'},{k:'Cadena de custodia',v:'Auditoría inmutable'},{k:'Certificados de eliminación',v:'Prueba del proceso'},{k:'Historial de aprobaciones',v:'Trazabilidad'}]}],
      note:'Los plazos aparecen como marcadores. Deben definirse con asesoría legal por mercado antes de activarlos: Estados Unidos, Venezuela y China tienen requisitos distintos.'
    },
    hold: {
      title:'Retención legal', sub:'Una retención legal suspende cualquier eliminación o anonimización del dato alcanzado, incluso si su plazo ya venció.',
      stats:[{k:'Retenciones activas',v:'——',d:'Referencia'},{k:'Registros alcanzados',v:'——',d:'Referencia'},{k:'Por vencer',v:'——',d:'Requiere revisión'},{k:'Liberadas este mes',v:'——',d:'Referencia'}],
      filters:['Todas','Activas','Por vencer','Liberadas','Vencidas sin revisión'],
      list:{t:'Retenciones registradas',exp:true,cols:['Caso','Motivo','Solicitante','Alcance','Datos alcanzados','Inicio','Vigencia','Aprobación','Estado'],rows:[
        {c:['HOLD-0001','Litigio con cliente','Asesoría legal','Cliente · envíos del período','Historial de ruta y evidencia','2026-05-04','Indefinida','Legal'],st:'bad',pill:'Activa'},
        {c:['HOLD-0002','Investigación interna','Seguridad','Conductor · sesiones de rastreo','Sesiones y accesos','2026-06-18','2026-09-18','Legal'],st:'bad',pill:'Activa'},
        {c:['HOLD-0003','Reclamo de pérdida','Cumplimiento','Envío específico','Evidencia de entrega','2026-07-02','2026-08-02','Cumplimiento'],st:'warn',pill:'Por vencer'},
        {c:['HOLD-0004','Requerimiento de autoridad','Asesoría legal','Envíos internacionales','Documentos y ruta','2026-03-11','2026-07-30','Legal'],st:'warn',pill:'Por vencer'},
        {c:['HOLD-0005','Disputa laboral','Recursos humanos','Conductor · turnos','Sesiones de rastreo','2026-01-20','Liberada 2026-06-30','Legal'],st:'neutral',pill:'Liberada'}]},
      panels:[{t:'Efecto de una retención activa',items:[{k:'Eliminación programada',v:'Suspendida'},{k:'Anonimización',v:'Suspendida'},{k:'Exportación',v:'Permitida solo al caso'},{k:'Edición del dato',v:'Bloqueada'},{k:'Aviso al solicitar borrado',v:'Se informa la retención sin revelar el caso'},{k:'Liberación',v:'Requiere aprobación legal y queda registrada'}]}],
      note:'Una solicitud de eliminación no puede ejecutarse mientras exista retención legal. A la persona se le informa que la eliminación está suspendida por una obligación legal y se le indica la fecha de revisión.'
    },
    queue: {
      title:'Cola de eliminación', sub:'Registros vencidos esperando verificación y aprobación. La eliminación nunca es automática y silenciosa.',
      stats:[{k:'En cola',v:'——',d:'Referencia'},{k:'Bloqueados por retención',v:'——',d:'No se eliminan'},{k:'Aprobados hoy',v:'——',d:'Referencia'},{k:'Rechazados',v:'——',d:'Con motivo'}],
      filters:['Todos','Listos para aprobar','Bloqueados','Aprobados','Rechazados'],
      list:{t:'Registros vencidos',exp:true,cols:['Lote','Dato','Regla aplicada','Registros','Vencido el','Verificación','Aprobación','Acción','Estado'],rows:[
        {c:['DEL-0148','Sesiones de rastreo','Retención de sesiones','——','2026-07-20','Sin retención · sin reclamo','Pendiente','Eliminación'],st:'warn',pill:'Listo para aprobar'},
        {c:['DEL-0149','Historial de ruta','Retención de historial','——','2026-07-21','Sin retención · sin reclamo','Pendiente','Anonimización'],st:'warn',pill:'Listo para aprobar'},
        {c:['DEL-0150','Exportaciones GPS','Vencimiento de enlace','——','2026-07-24','Sin investigación','Automática','Eliminación del archivo'],st:'ok',pill:'Aprobado'},
        {c:['DEL-0151','Evidencia de entrega','Contrato con cliente','——','2026-07-10','Reclamo abierto','Bloqueado','Ninguna'],st:'bad',pill:'Bloqueado'},
        {c:['DEL-0152','Historial de ruta','Retención de historial','——','2026-06-30','Retención legal HOLD-0001','Bloqueado','Ninguna'],st:'bad',pill:'Bloqueado'},
        {c:['DEL-0153','Datos de conductor inactivo','Baja de personal','——','2026-07-15','Proceso laboral abierto','Bloqueado','Ninguna'],st:'bad',pill:'Bloqueado'},
        {c:['DEL-0154','Datos de dispositivo revocado','Revocación','——','2026-07-25','Sin pendientes','Pendiente','Eliminación'],st:'warn',pill:'Listo para aprobar'}]},
      steps:{t:'Aprobación del lote DEL-0148',items:['Verificar retención legal','Verificar reclamos y disputas','Revisar alcance del lote','Aprobar eliminación','Ejecutar y emitir certificado'],action:'Avanzar verificación',ok:'Verificación registrada con usuario, fecha y hora.'},
      note:'Ningún lote se ejecuta sin verificación completa. Si aparece una retención o un reclamo durante el proceso, el lote se detiene y regresa a revisión.'
    },
    secdel: {
      title:'Eliminación segura', sub:'Qué significa eliminar: el dato deja de ser recuperable en todos los sistemas donde existía.',
      list:{t:'Alcance de la eliminación',exp:true,cols:['Sistema','Acción','Plazo','Verificación','Responsable','Estado'],rows:[
        {c:['Base de datos principal','Eliminación del registro','Inmediata','Consulta de comprobación','Administrador del sistema'],st:'ok',pill:'Verificado'},
        {c:['Réplicas de lectura','Propagación de la eliminación','Minutos','Consulta de comprobación','Administrador del sistema'],st:'ok',pill:'Verificado'},
        {c:['Almacenamiento de objetos','Eliminación del archivo y versiones','Inmediata','Listado del bucket','Administrador del sistema'],st:'ok',pill:'Verificado'},
        {c:['Cachés y colas','Purga de claves','Inmediata','Revisión de claves','Administrador del sistema'],st:'ok',pill:'Verificado'},
        {c:['Índices de búsqueda','Reindexación','Minutos','Búsqueda de comprobación','Administrador del sistema'],st:'ok',pill:'Verificado'},
        {c:['Copias de seguridad','Se elimina al expirar la copia','Según ciclo de respaldo','Registro del ciclo','Administrador del sistema'],st:'warn',pill:'Diferido'},
        {c:['Exportaciones descargadas','Enlace invalidado','Inmediata','Registro de exportación','Administrador de seguridad'],st:'warn',pill:'Fuera de control'},
        {c:['Registro de acceso','No se elimina','No aplica','Auditoría inmutable','Cumplimiento'],st:'info',pill:'Se conserva'}]},
      timeline:{t:'Certificado de eliminación DEL-0147',items:[
        {t:'Lote vencido y verificado',d:'Sin retención legal ni reclamos · Revisor de cumplimiento'},
        {t:'Aprobación registrada',d:'Administrador de privacidad · 2026-07-24'},
        {t:'Eliminación ejecutada en sistemas primarios',d:'Base de datos, objetos, cachés e índices'},
        {t:'Verificación posterior',d:'Comprobación de ausencia del registro'},
        {t:'Certificado emitido',d:'Alcance, fecha, usuario y sistemas incluidos · PDF'},
        {t:'Pendiente: expiración de copias de seguridad',d:'Se completa al cerrar el ciclo de respaldo'}]},
      note:'El certificado indica con claridad qué quedó pendiente. Nunca se declara una eliminación completa mientras existan copias de seguridad vigentes o exportaciones ya descargadas.'
    },
    anon: {
      title:'Anonimización', sub:'Cuando el dato sigue siendo útil para operación pero ya no debe identificar a una persona.',
      list:{t:'Transformaciones aplicadas',exp:true,cols:['Dato original','Transformación','Resultado','Reversible','Uso permitido','Estado'],rows:[
        {c:['Coordenadas exactas','Reducción a sector','Sector aproximado','No','Análisis de zonas'],st:'ok',pill:'Aprobada'},
        {c:['Dirección residencial','Sector y ciudad','Sector · ciudad','No','Planificación de rutas'],st:'ok',pill:'Aprobada'},
        {c:['Identificador de conductor','Seudónimo estable','CONDUCTOR-A','No','Productividad agregada'],st:'ok',pill:'Aprobada'},
        {c:['Nombre de destinatario','Eliminación del campo','Sin dato','No','Estadísticas de entrega'],st:'ok',pill:'Aprobada'},
        {c:['Teléfono','Eliminación del campo','Sin dato','No','Estadísticas de entrega'],st:'ok',pill:'Aprobada'},
        {c:['Marca de tiempo exacta','Agrupación por hora','Franja horaria','No','Análisis de demanda'],st:'ok',pill:'Aprobada'},
        {c:['Ruta completa','Origen y destino por zona','Par de zonas','No','Optimización'],st:'ok',pill:'Aprobada'},
        {c:['Identificador de dispositivo','Seudónimo','DISPOSITIVO-A','No','Diagnóstico técnico'],st:'ok',pill:'Aprobada'},
        {c:['Datos de menos de —— registros','No se publica','Sin resultado','No aplica','Ninguno'],st:'warn',pill:'Suprimida'}]},
      panels:[{t:'Reglas de la anonimización',items:[{k:'Irreversible',v:'No se conserva tabla de reidentificación'},{k:'Umbral mínimo',v:'Resultados con muy pocos registros no se muestran'},{k:'Combinación de campos',v:'Se revisa el riesgo de reidentificación cruzada'},{k:'Aprobación',v:'Privacidad autoriza cada transformación'},{k:'Registro',v:'Se documenta el alcance y la fecha'}]},
        {t:'Lo que no se considera anonimización',items:[{k:'Ocultar el campo en la interfaz',v:'El dato sigue existiendo'},{k:'Seudónimo con tabla de equivalencia',v:'Es reversible'},{k:'Reducir decimales de la coordenada',v:'Puede seguir identificando un domicilio'},{k:'Cifrar el dato',v:'Es protección, no anonimización'}]}],
      note:'La anonimización se verifica antes de aprobarse. Un dato que puede volver a identificar a una persona al cruzarse con otro campo no se considera anónimo.'
    },
    reqaccess: {
      title:'Solicitudes de acceso a datos', sub:'Una persona pide saber qué datos de ubicación existen sobre ella y con qué finalidad.',
      stats:[{k:'Abiertas',v:'——',d:'Referencia'},{k:'Dentro de plazo',v:'——',d:'Referencia'},{k:'Por vencer',v:'——',d:'Requiere acción'},{k:'Completadas este mes',v:'——',d:'Referencia'}],
      filters:['Todas','Nuevas','Verificando identidad','En preparación','Entregadas','Rechazadas'],
      list:{t:'Solicitudes',exp:true,cols:['Solicitud','Solicitante','Relación','Datos pedidos','Recibida','Plazo','Identidad','Responsable','Estado'],rows:[
        {c:['ACC-0031','—— ——','Conductor','Sesiones e historial de rastreo','2026-07-22','2026-08-21','Verificada','Privacidad'],st:'info',pill:'En preparación'},
        {c:['ACC-0032','—— ——','Cliente','Ubicación de envíos y evidencia','2026-07-23','2026-08-22','Verificada','Privacidad'],st:'info',pill:'En preparación'},
        {c:['ACC-0033','—— ——','Destinatario','Dirección y eventos de entrega','2026-07-24','2026-08-23','Pendiente','Soporte'],st:'warn',pill:'Verificando identidad'},
        {c:['ACC-0034','—— ——','Conductor','Accesos a su ubicación','2026-07-25','2026-08-24','Verificada','Privacidad'],st:'warn',pill:'Nueva'},
        {c:['ACC-0029','—— ——','Conductor','Historial de turnos','2026-06-30','2026-07-30','Verificada','Privacidad'],st:'ok',pill:'Entregada'},
        {c:['ACC-0030','—— ——','Tercero sin relación','Ubicación de un conductor','2026-07-05','—','No corresponde','Privacidad'],st:'bad',pill:'Rechazada'}]},
      steps:{t:'Atención de ACC-0031',items:['Registrar solicitud','Verificar identidad','Determinar alcance','Preparar entrega sin datos de terceros','Revisión de privacidad','Entrega segura'],action:'Avanzar solicitud',ok:'Etapa registrada con usuario, fecha y hora.'},
      panels:[{t:'Qué incluye la entrega',items:[{k:'Datos existentes',v:'Sesiones, historial y accesos de la persona'},{k:'Finalidad',v:'Por qué se recopiló cada dato'},{k:'Quién accedió',v:'Roles y motivos registrados'},{k:'Plazo de conservación',v:'Regla aplicada y fecha de vencimiento'},{k:'Formato',v:'PDF legible y archivo de datos'},{k:'Entrega',v:'Enlace cifrado y temporal'}]},
        {t:'Qué no se entrega',items:[{k:'Datos de otras personas',v:'Se separan antes de entregar'},{k:'Investigaciones abiertas',v:'Se informa la existencia, no el contenido'},{k:'Casos legales',v:'Se responde según asesoría legal'},{k:'Información de seguridad interna',v:'Excluida'}]}],
      note:'La verificación de identidad es obligatoria: entregar datos de ubicación a la persona equivocada es una filtración. Una solicitud sin identidad verificada no avanza.'
    },
    reqfix: {
      title:'Solicitudes de corrección', sub:'Corregir un dato incorrecto sin borrar el registro anterior: la corrección se agrega, no reemplaza el historial.',
      filters:['Todas','Nuevas','En revisión','Corregidas','Rechazadas'],
      list:{t:'Solicitudes de corrección',exp:true,cols:['Solicitud','Dato','Valor registrado','Valor propuesto','Evidencia','Solicitante','Revisión','Estado'],rows:[
        {c:['FIX-0014','Dirección de entrega','Sector registrado','Sector corregido','Comprobante de domicilio','Destinatario','Privacidad'],st:'info',pill:'En revisión'},
        {c:['FIX-0015','Nombre del destinatario','—— ——','—— ——','Documento de identidad','Cliente','Soporte'],st:'info',pill:'En revisión'},
        {c:['FIX-0016','Turno atribuido','Turno registrado','Turno real','Registro de asistencia','Conductor','Operaciones'],st:'warn',pill:'Nueva'},
        {c:['FIX-0012','Teléfono de contacto','—— ——','—— ——','Confirmación del cliente','Cliente','Soporte'],st:'ok',pill:'Corregida'},
        {c:['FIX-0013','Coordenada de entrega','Punto registrado','Punto corregido','Fotografía con ubicación','Cliente','Operaciones'],st:'bad',pill:'Rechazada'}]},
      panels:[{t:'Cómo se aplica una corrección',items:[{k:'Registro original',v:'Se conserva y se marca como corregido'},{k:'Nuevo valor',v:'Se agrega con fecha, usuario y evidencia'},{k:'Historial',v:'Muestra ambos valores'},{k:'Aviso',v:'Se informa a la persona el resultado'},{k:'Rechazo',v:'Debe indicar el motivo por escrito'}]},
        {t:'No se puede corregir',items:[{k:'Eventos de rastreo automáticos',v:'Se anotan, no se reescriben'},{k:'Cadena de custodia',v:'Inmutable'},{k:'Registro de acceso',v:'Inmutable'},{k:'Evidencia fotográfica',v:'Se agrega evidencia nueva'}]}],
      note:'Un dato de ubicación generado por el dispositivo no se reescribe. Cuando la persona lo objeta, se registra la objeción junto al evento y queda visible en el historial.'
    },
    reqdel: {
      title:'Solicitudes de eliminación', sub:'Una persona pide borrar sus datos de ubicación. La respuesta indica con claridad qué se elimina, qué se conserva y por qué.',
      stats:[{k:'Abiertas',v:'——',d:'Referencia'},{k:'Con retención legal',v:'——',d:'Eliminación suspendida'},{k:'Parcialmente ejecutadas',v:'——',d:'Referencia'},{k:'Completadas',v:'——',d:'Con certificado'}],
      filters:['Todas','Nuevas','Verificando identidad','En evaluación','Ejecutadas','Suspendidas','Rechazadas'],
      list:{t:'Solicitudes',exp:true,cols:['Solicitud','Solicitante','Alcance pedido','Recibida','Plazo','Identidad','Evaluación','Resultado','Estado'],rows:[
        {c:['DER-0021','—— ——','Todo su historial de rastreo','2026-07-20','2026-08-19','Verificada','Sin retención','Eliminación total'],st:'ok',pill:'Ejecutada'},
        {c:['DER-0022','—— ——','Historial y evidencia de envíos','2026-07-22','2026-08-21','Verificada','Reclamo abierto','Eliminación parcial'],st:'warn',pill:'En evaluación'},
        {c:['DER-0023','—— ——','Dirección residencial','2026-07-24','2026-08-23','Verificada','Envío activo','Diferida al cierre'],st:'warn',pill:'En evaluación'},
        {c:['DER-0024','—— ——','Todo su historial','2026-07-25','2026-08-24','Pendiente','Sin evaluar','—'],st:'warn',pill:'Verificando identidad'},
        {c:['DER-0018','—— ——','Sesiones de rastreo','2026-06-15','2026-07-15','Verificada','Retención legal HOLD-0002','Suspendida'],st:'bad',pill:'Suspendida'},
        {c:['DER-0019','—— ——','Registro de acceso a su ubicación','2026-06-20','2026-07-20','Verificada','Auditoría inmutable','No procede'],st:'neutral',pill:'Rechazada'}]},
      steps:{t:'Atención de DER-0022',items:['Registrar solicitud','Verificar identidad','Evaluar retenciones y obligaciones','Definir alcance eliminable','Aprobación de privacidad','Ejecutar y certificar'],action:'Avanzar solicitud',ok:'Etapa registrada con usuario, fecha y hora.'},
      panels:[{t:'Respuesta a la persona',items:[{k:'Qué se eliminó',v:'Lista de datos y sistemas'},{k:'Qué se conservó',v:'Dato, motivo y plazo'},{k:'Base de la conservación',v:'Obligación legal, reclamo o auditoría'},{k:'Fecha de revisión',v:'Cuándo se volverá a evaluar'},{k:'Certificado',v:'PDF con alcance y fecha'},{k:'Cómo objetar',v:'Canal y plazo de respuesta'}]}],
      note:'Nunca se responde solo con una negativa. Cuando algo no puede eliminarse, se indica el dato exacto, la obligación que lo sostiene y la fecha en que se revisará de nuevo.'
    },
    incidents: {
      title:'Centro de incidentes de privacidad', sub:'Cualquier exposición, acceso indebido o pérdida de datos de ubicación se registra aquí desde su detección.',
      stats:[{k:'Incidentes abiertos',v:'——',d:'Referencia'},{k:'En contención',v:'——',d:'Requiere acción'},{k:'Con notificación pendiente',v:'——',d:'Plazo legal'},{k:'Cerrados este trimestre',v:'——',d:'Referencia'}],
      filters:['Todos','Detectados','En contención','En investigación','Notificados','Cerrados'],
      list:{t:'Incidentes registrados',exp:true,cols:['Incidente','Tipo','Origen','Datos afectados','Personas afectadas','Detectado','Severidad','Responsable','Estado'],rows:[
        {c:['INC-0041','Acceso sin motivo registrado','Usuario interno','Historial de ubicación','——','2026-07-25','Alta','Seguridad'],st:'bad',pill:'En contención'},
        {c:['INC-0042','Exportación no autorizada','Usuario interno','Exportación GPS','——','2026-07-24','Alta','Seguridad'],st:'bad',pill:'En investigación'},
        {c:['INC-0043','Dispositivo perdido','Conductor','App de conductor','——','2026-07-23','Media','Operaciones'],st:'warn',pill:'En contención'},
        {c:['INC-0044','Dirección visible a rol sin permiso','Configuración','Dirección residencial','——','2026-07-21','Media','Privacidad'],st:'warn',pill:'En investigación'},
        {c:['INC-0045','Envío de reporte a destinatario equivocado','Error humano','Reporte con ubicación','——','2026-07-19','Media','Cumplimiento'],st:'warn',pill:'Notificado'},
        {c:['INC-0038','Falla de integración con coordenadas en registro','Sistema','Coordenadas','——','2026-06-28','Baja','Administrador del sistema'],st:'ok',pill:'Cerrado'}]},
      note:'La severidad se asigna por el dato expuesto y el número de personas afectadas, no por la incomodidad que cause el reporte. Un solo historial de ubicación expuesto puede ser severidad alta.'
    },
    response: {
      title:'Respuesta a incidentes de ubicación', sub:'Secuencia obligatoria para el incidente INC-0041. Ninguna etapa se omite.',
      steps:{t:'Etapas de respuesta',items:['Detección y registro','Contención inmediata','Evaluación del alcance','Notificación interna','Notificación a personas y autoridades','Corrección','Cierre con lecciones'],action:'Avanzar etapa',ok:'Etapa registrada con usuario, fecha y hora.'},
      timeline:{t:'Historial de INC-0041',items:[
        {t:'Alerta de acceso anómalo',d:'Consulta de ubicación sin caso asociado · 2026-07-25'},
        {t:'Sesión revocada y acceso suspendido',d:'Administrador de seguridad · misma hora'},
        {t:'Alcance en evaluación',d:'Registros consultados, personas afectadas y período'},
        {t:'Notificación interna emitida',d:'Privacidad, cumplimiento y propietario de la organización'},
        {t:'Pendiente: decisión de notificación externa',d:'Según alcance confirmado y asesoría legal'}]},
      list:{t:'Acciones de contención disponibles',exp:false,cols:['Acción','Efecto','Autorización','Registro'],rows:[
        {c:['Revocar sesión','Cierre inmediato del acceso','Administrador de seguridad','Sí'],st:'ok',pill:'Ejecutada'},
        {c:['Suspender usuario','Bloqueo de todos los accesos','Administrador de seguridad','Sí'],st:'ok',pill:'Ejecutada'},
        {c:['Invalidar exportaciones','Enlaces sin efecto','Administrador de seguridad','Sí'],st:'ok',pill:'Ejecutada'},
        {c:['Revocar dispositivo','Deja de enviar y recibir datos','Operaciones','Sí'],st:'neutral',pill:'Disponible'},
        {c:['Reducir precisión temporalmente','Menos detalle visible','Privacidad','Sí'],st:'neutral',pill:'Disponible'},
        {c:['Suspender rastreo del área','Se detiene la recolección','Privacidad','Sí'],st:'neutral',pill:'Disponible'}]},
      panels:[{t:'Notificación',items:[{k:'Interna',v:'Inmediata al confirmar el incidente'},{k:'A las personas afectadas',v:'Qué dato, qué riesgo y qué hacer'},{k:'A la autoridad',v:'Según el mercado y la asesoría legal'},{k:'Idioma',v:'El de la persona afectada'},{k:'Registro',v:'Fecha, destinatarios y contenido enviado'},{k:'Prohibido',v:'Minimizar o retrasar el aviso para proteger la imagen'}]}],
      note:'Los plazos de notificación varían por mercado y no se asumen: deben confirmarse con asesoría legal para Estados Unidos, Venezuela y China antes de operar.'
    },
    cfgaudit: {
      title:'Auditoría de configuración', sub:'Cada cambio en permisos, precisión, retención o enmascaramiento queda registrado con quién, cuándo y qué valor cambió.',
      filters:['Todos','Permisos','Precisión','Retención','Enmascaramiento','Integraciones'],
      list:{t:'Cambios de configuración',exp:true,cols:['Fecha','Usuario','Rol','Ámbito','Parámetro','Valor anterior','Valor nuevo','Motivo','Aprobación'],rows:[
        {c:['2026-07-25 14:02','—— ——','Administrador de privacidad','Precisión','Precisión para soporte','Sector','Ciudad','Reducción de exposición','Privacidad'],st:'ok',pill:'Registrado'},
        {c:['2026-07-24 11:20','—— ——','Administrador de seguridad','Permisos','Acceso a historial · soporte','Con caso','Sin acceso','Hallazgo de auditoría','Seguridad'],st:'ok',pill:'Registrado'},
        {c:['2026-07-22 09:45','—— ——','Administrador de privacidad','Retención','Historial de ruta','—— días','—— días','Ajuste legal','Legal'],st:'ok',pill:'Registrado'},
        {c:['2026-07-20 16:30','—— ——','Administrador del sistema','Integraciones','Envío de coordenadas a reportes','Activo','Desactivado','Minimización','Privacidad'],st:'ok',pill:'Registrado'},
        {c:['2026-07-18 10:05','—— ——','Administrador de privacidad','Enmascaramiento','Dirección residencial en portal','Completa','Sector','Protección de domicilio','Privacidad'],st:'ok',pill:'Registrado'},
        {c:['2026-07-15 08:12','—— ——','Administrador de seguridad','Permisos','Acceso temporal · despacho','12 horas','8 horas','Reducción de ventana','Seguridad'],st:'ok',pill:'Registrado'}]},
      note:'Un cambio de configuración sin motivo escrito no se guarda. El historial de configuración es inmutable y se conserva incluso si el parámetro deja de existir.'
    },
    reports: {
      title:'Reportes de privacidad', sub:'Reportes agregados. Ninguno incluye coordenadas exactas ni identificadores personales.',
      cards:{t:'Reportes disponibles',items:[
        {t:'Accesos a ubicación por rol',s:'Volumen de consultas, motivos declarados y accesos sin caso asociado.'},
        {t:'Exportaciones GPS',s:'Solicitudes, aprobaciones, rechazos y enlaces vencidos por período.'},
        {t:'Solicitudes de las personas',s:'Acceso, corrección y eliminación: volumen, cumplimiento de plazo y resultado.'},
        {t:'Eliminaciones ejecutadas',s:'Lotes, datos alcanzados, certificados emitidos y pendientes por respaldo.'},
        {t:'Retenciones legales',s:'Retenciones activas, alcance, vigencia y liberaciones del período.'},
        {t:'Incidentes de privacidad',s:'Tipo, severidad, tiempo de contención y notificaciones realizadas.'},
        {t:'Cobertura de controles',s:'Cifrado, autenticación multifactor, dispositivos autorizados y sesiones activas.'},
        {t:'Cambios de configuración',s:'Cambios por ámbito, usuario y motivo declarado.'},
        {t:'Anonimización aplicada',s:'Transformaciones ejecutadas, datos alcanzados y supresiones por umbral.'}]},
      note:'Los reportes de privacidad se comparten con cifras agregadas. Cuando un resultado alcanza a muy pocas personas se suprime, porque el agregado dejaría de proteger a quienes lo componen.'
    },
    settings: {
      title:'Configuración general de privacidad GPS', sub:'Controles que se aplican a toda la plataforma. Los cambios requieren motivo y quedan registrados.',
      toggles:{t:'Controles activos',items:[
        {k:'Rastreo solo con ruta y turno activos',on:true},
        {k:'Indicador visible durante el rastreo',on:true},
        {k:'Detener rastreo al cerrar turno',on:true},
        {k:'Bloquear rastreo en dispositivos no registrados',on:true},
        {k:'Enmascarar direcciones residenciales por defecto',on:true},
        {k:'Reducir precisión según el rol',on:true},
        {k:'Exigir motivo para consultar ubicación',on:true},
        {k:'Exigir aprobación para exportar datos GPS',on:true},
        {k:'Enlaces de exportación con vencimiento',on:true},
        {k:'Autenticación multifactor para roles con acceso a ubicación',on:true},
        {k:'Registrar cada acceso a ubicación',on:true},
        {k:'Alertar accesos fuera de horario',on:true},
        {k:'Permitir coordenadas exactas en reportes',on:false},
        {k:'Permitir rastreo fuera del turno',on:false}]},
      panels:[{t:'Parámetros',items:[{k:'Frecuencia de posición',v:'—— segundos'},{k:'Retención de historial',v:'—— días'},{k:'Retención de sesiones',v:'—— días'},{k:'Vencimiento de exportaciones',v:'—— horas'},{k:'Acceso temporal máximo',v:'—— horas'},{k:'Precisión por defecto',v:'Sector'}]},
        {t:'Controles que no se pueden desactivar',items:[{k:'Registro de acceso',v:'Siempre activo'},{k:'Cadena de custodia',v:'Siempre activa'},{k:'Cifrado en tránsito y almacenamiento',v:'Siempre activo'},{k:'Separación por organización',v:'Siempre activa'},{k:'Indicador de rastreo activo',v:'Siempre visible'}]}],
      note:'Los controles marcados como no desactivables no tienen interruptor. Retirarlos requeriría un cambio de plataforma aprobado por privacidad, seguridad y la dirección, no un ajuste de configuración.'
    }
  };
})();
