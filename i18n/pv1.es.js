// Autorización de rastreo GPS y privacidad del conductor (221–228) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.pv1 = {
    shell: { portal:'Privacidad · rastreo GPS', account:'TR3SLOG · Privacidad y seguridad', signout:'Cerrar sesión', searchPh:'Buscar conductor, ruta, sesión o dispositivo',
      demo:'Cifras de referencia', section:{overview:'Panorama y autorización',driver:'Experiencia del conductor'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{privadm:'Administrador de privacidad',secadm:'Administrador de seguridad',compliance:'Revisor de cumplimiento',orgowner:'Propietario de la organización',ops:'Gerente de operaciones',disp:'Despachador',support:'Soporte al cliente',clientadm:'Administrador de cliente',driver:'Conductor',auditor:'Auditor',sysadmin:'Administrador del sistema'} },
    nav: { pdash:'Panel de privacidad', auth:'Autorización de rastreo', startstop:'Inicio y fin del rastreo', indicator:'Indicador de rastreo activo', perms:'Permisos del dispositivo', consent:'Consentimiento y aviso', prefs:'Preferencias del conductor', history:'Historial personal de rastreo' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste la organización, el conductor o la fecha para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Las posiciones se guardan en el dispositivo y se sincronizan al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Los datos de ubicación siguen el principio de acceso mínimo necesario. Solicite acceso al administrador de privacidad.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada con enlace cifrado y temporal.',
      auditT:'Historial de acceso', auditNote:'El historial de acceso a ubicaciones es inmutable.',
      restricted:'Restringido a roles autorizados' },
    pdash: {
      title:'Panel de privacidad y seguridad', sub:'Actividad de rastreo, acceso a datos de ubicación y carga de solicitudes.',
      stats:[{k:'Rastreo GPS activo',v:'——',d:'Sesiones autorizadas'},{k:'Conductores rastreados',v:'——',d:'Ahora'},{k:'Rutas autorizadas',v:'——',d:'Hoy'},{k:'Sesiones fuera de horario',v:'——',d:'Requiere revisión'},{k:'Intentos de acceso no autorizado',v:'——',d:'Requiere acción'},{k:'Ubicaciones consultadas',v:'——',d:'Últimas 24 h'}],
      filters:['Todas las organizaciones','Distribuidora Caribe','Retail Miami LLC','Hoy','Esta semana','Riesgo alto'],
      alerts:{t:'Alertas de seguridad',exp:true,cols:['Alerta','Tipo','Usuario o conductor','Organización','Detección','Riesgo','Acción recomendada','Estado'],rows:[
        {c:['Rastreo activo tras finalizar ruta','Rastreo','R. Núñez','TR3SLOG','09:41','Alto','Finalizar sesión y revisar dispositivo'],st:'bad',pill:'Abierta'},
        {c:['Consulta masiva de ubicaciones','Acceso','soporte · M. Solano','TR3SLOG','09:20','Medio','Verificar motivo con el agente'],st:'warn',pill:'En investigación'},
        {c:['Acceso desde dispositivo desconocido','Sesión','despacho · J. Rivas','TR3SLOG','08:55','Medio','Exigir MFA y registrar dispositivo'],st:'warn',pill:'En investigación'},
        {c:['Consulta entre organizaciones bloqueada','Acceso','admin cliente · M. Batista','Distribuidora Caribe','08:10','Bajo','Sin acción · intento bloqueado'],st:'ok',pill:'Bloqueada'}]},
      posture:{t:'Postura de privacidad',cols:['Control','Estado','Cobertura','Última revisión'],rows:[
        {c:['Cifrado en tránsito','TLS obligatorio','Todos los endpoints','2026-07-20'],st:'ok',pill:'Conforme'},
        {c:['Cifrado en almacenamiento','Gestionado por claves','GPS · direcciones · evidencias','2026-07-20'],st:'ok',pill:'Conforme'},
        {c:['Políticas de retención','Configuradas','Todas las organizaciones','2026-07-15'],st:'ok',pill:'Conforme'},
        {c:['Datos próximos a eliminarse','—— registros','Vencen en 7 días','2026-07-27'],st:'warn',pill:'Programado'},
        {c:['Solicitudes de privacidad abiertas','——','Acceso · eliminación','2026-07-27'],st:'warn',pill:'En proceso'},
        {c:['Incidentes abiertos','——','Exposición de ubicación','2026-07-26'],st:'bad',pill:'Abierto'}]},
      note:'Los conteos provienen de los registros de acceso y sesión; en este panel no se muestra ninguna coordenada GPS.'
    },
    auth: {
      title:'Autorización de rastreo GPS', sub:'El rastreo solo puede iniciar con ruta autorizada y turno activo.',
      stats:[{k:'Autorizaciones activas',v:'——',d:'Ahora'},{k:'En espera de aprobación',v:'——',d:'Referencia'},{k:'Expiran en 1 h',v:'——',d:'Requiere acción'},{k:'Revocadas hoy',v:'——',d:'Referencia'}],
      filters:['Todas','Pendiente','Autorizado','Activo','Pausado','Finalizado','Revocado','Expirado'],
      list:{t:'Autorizaciones',exp:true,cols:['Autorización','Conductor','Vehículo','Ruta','Turno autorizado','Inicio','Fin','Organización','Motivo','Autorizado por','Aprobación','Estado'],rows:[
        {c:['GA-4412','R. Núñez','Van 214','RT-4419','06:00 – 14:00','07:40','—','TR3SLOG','Ruta de entrega','J. Rivas','2026-07-27 06:05'],st:'ok',pill:'Activo'},
        {c:['GA-4410','A. Bello','Van 208','RT-4420','08:00 – 16:00','08:05','—','TR3SLOG','Ruta de entrega','J. Rivas','2026-07-27 07:50'],st:'ok',pill:'Activo'},
        {c:['GA-4407','L. Ortega','—','—','—','—','—','TR3SLOG','Sin ruta asignada','—','—'],st:'neutral',pill:'Pendiente'},
        {c:['GA-4402','M. Peña','Van 210','RT-4415','06:00 – 14:00','06:10','13:55','TR3SLOG','Ruta de entrega','J. Rivas','2026-07-26'],st:'info',pill:'Finalizado'},
        {c:['GA-4398','R. Núñez','Van 214','RT-4408','06:00 – 14:00','06:05','09:30','TR3SLOG','Ruta reasignada','J. Rivas','2026-07-26'],st:'bad',pill:'Revocado'}]},
      toggles:{t:'Reglas de bloqueo',items:[
        {k:'Bloquear rastreo sin ruta asignada',on:true},{k:'Bloquear rastreo antes de iniciar el turno',on:true},
        {k:'Bloquear rastreo si el conductor no está disponible',on:true},{k:'Finalizar rastreo al expirar la autorización',on:true},
        {k:'Finalizar rastreo cuando el conductor cierra su jornada',on:true},{k:'Bloquear posiciones de dispositivos no registrados',on:true}]},
      panels:[{t:'Qué registra cada autorización',items:[{k:'Motivo',v:'Por qué se requiere el rastreo'},{k:'Alcance',v:'Ruta, turno y vehículo'},{k:'Autorizador',v:'Usuario identificado y hora'},{k:'Expiración',v:'Fin del turno autorizado'},{k:'Revocación',v:'Motivo y hora registrados'}]}],
      note:'Ningún rastreo continuo inicia sin autorización: sin ruta, turno o dispositivo registrado, las posiciones se rechazan.'
    },
    startstop: {
      title:'Inicio y fin del rastreo', sub:'Inicio confirmado por el conductor con verificaciones, y fin que siempre registra un motivo.',
      steps:{t:'Flujo de inicio',items:['Turno confirmado','Ruta asignada','Permisos verificados','Conductor confirma','Rastreo activo'],action:'Avanzar flujo',ok:'Flujo avanzado y registrado en el historial de sesiones.'},
      checks:{t:'Verificaciones previas',cols:['Verificación','Resultado','Detalle'],rows:[
        {c:['Turno activo','Aprobada','06:00 – 14:00'],st:'ok',pill:'OK'},
        {c:['Ruta asignada','Aprobada','RT-4419 · 18 paradas'],st:'ok',pill:'OK'},
        {c:['Vehículo asignado','Aprobada','Van 214'],st:'ok',pill:'OK'},
        {c:['Permiso de ubicación','Aprobada','Precisa · segundo plano permitido'],st:'ok',pill:'OK'},
        {c:['Dispositivo registrado','Aprobada','Android · DEV-0412'],st:'ok',pill:'OK'},
        {c:['Confirmación del conductor','Aprobada','07:40'],st:'ok',pill:'OK'},
        {c:['Conexión','Degradada','Intermitente · posiciones en cola'],st:'warn',pill:'Advertencia'}]},
      list:{t:'Sesiones recientes',exp:true,cols:['Sesión','Conductor','Ruta','Dispositivo','Iniciada por','Inicio','Ubicación inicial','Fin','Motivo de finalización','Ubicación final','Estado'],rows:[
        {c:['GS-8812','R. Núñez','RT-4419','DEV-0412','Conductor','07:40','Hub Miami','—','—','—'],st:'ok',pill:'Activa'},
        {c:['GS-8810','A. Bello','RT-4420','DEV-0408','Conductor','08:05','Hub Miami','—','—','—'],st:'ok',pill:'Activa'},
        {c:['GS-8804','M. Peña','RT-4415','DEV-0410','Conductor','06:10','Santo Domingo','13:55','Ruta completada','Santo Domingo'],st:'info',pill:'Finalizada'},
        {c:['GS-8798','R. Núñez','RT-4408','DEV-0412','Conductor','06:05','Hub Miami','09:30','Jornada cerrada por el conductor','Doral'],st:'info',pill:'Finalizada'},
        {c:['GS-8790','L. Ortega','RT-4402','DEV-0415','Despachador','06:00','Santo Domingo','12:40','Autorización revocada','Santiago'],st:'bad',pill:'Revocada'}]},
      note:'Cada sesión registra quién la inició, desde qué dispositivo, con qué ruta y por qué finalizó, con ubicación inicial y final únicamente.'
    },
    indicator: {
      title:'Indicador de rastreo activo', sub:'Permanentemente visible en la app del conductor mientras haya rastreo activo.',
      panels:[{t:'Contenido del indicador',items:[{k:'Inglés',v:'GPS Tracking Active'},{k:'Español',v:'Rastreo GPS activo'},{k:'Chino simplificado',v:'GPS 跟踪已启用'},{k:'Hora de inicio',v:'07:40'},{k:'Ruta activa',v:'RT-4419'},{k:'Última actualización',v:'hace 2 minutos'}]},
        {t:'Señal y precisión',items:[{k:'Señal',v:'Buena'},{k:'Nivel de precisión',v:'Precisa'},{k:'Frecuencia de actualización',v:'Cada —— segundos'},{k:'Posiciones en cola',v:'——'},{k:'Acciones',v:'Ver detalles · finalizar ruta cuando esté permitido'}]}],
      rules:{t:'Reglas de ubicación en pantalla',cols:['Regla','Requisito'],rows:[
        {c:['Visibilidad','Siempre visible mientras el rastreo esté activo'],st:'ok',pill:'Obligatorio'},
        {c:['Ubicación en la app','Barra fija en todas las pantallas'],st:'ok',pill:'Obligatorio'},
        {c:['Oculto en configuraciones','No permitido'],st:'ok',pill:'Obligatorio'},
        {c:['Descartable por el conductor','No permitido mientras esté activo'],st:'ok',pill:'Obligatorio'},
        {c:['Acción de finalizar ruta','Visible cuando el turno lo permite'],st:'ok',pill:'Obligatorio'},
        {c:['Idiomas','EN · ES · ZH completos'],st:'ok',pill:'Obligatorio'}]},
      note:'El indicador nunca puede ocultarse dentro de configuraciones ni en un menú secundario mientras el rastreo esté activo.'
    },
    perms: {
      title:'Estado de permisos del dispositivo', sub:'Qué puede y qué no puede hacer la app en cada dispositivo registrado.',
      stats:[{k:'Dispositivos con ubicación precisa',v:'——',d:'Referencia'},{k:'Solo aproximada',v:'——',d:'Requiere acción'},{k:'Segundo plano denegado',v:'——',d:'Requiere acción'},{k:'Dispositivos no reconocidos',v:'——',d:'Bloqueados'}],
      filters:['Todos','Precisa','Aproximada','Permiso denegado','GPS desactivado','Ahorro de batería','No reconocidos'],
      list:{t:'Dispositivos',exp:true,cols:['Dispositivo','Conductor','Sistema','Versión de app','Ubicación','Precisión','Segundo plano','GPS','Internet','Ahorro de batería','Última actualización','Estado'],rows:[
        {c:['DEV-0412','R. Núñez','Android 15','4.2.1','Permitida','Precisa','Permitido','Activo','En línea','Desactivado','hace 2 min'],st:'ok',pill:'Listo'},
        {c:['DEV-0408','A. Bello','Android 14','4.2.1','Permitida','Precisa','Permitido','Activo','En línea','Activado','hace 3 min'],st:'warn',pill:'Ahorro de batería activo'},
        {c:['DEV-0410','M. Peña','iOS 18','4.2.0','Permitida','Aproximada','Denegado','Activo','En línea','Desactivado','2026-07-26'],st:'bad',pill:'Solo aproximada'},
        {c:['DEV-0415','L. Ortega','Android 13','4.1.8','Denegada','—','Denegado','Desactivado','En línea','Desactivado','2026-07-26'],st:'bad',pill:'Permiso denegado'},
        {c:['DEV-0420','—','Android 15','4.2.1','—','—','—','—','—','—','—'],st:'neutral',pill:'No reconocido · bloqueado'}]},
      panels:[{t:'Alertas y efectos',items:[{k:'Permiso denegado',v:'El rastreo no puede iniciar'},{k:'Solo aproximada',v:'Guía de ruta limitada · se notifica al despachador'},{k:'GPS desactivado',v:'Sesión pausada hasta restablecerse'},{k:'Segundo plano denegado',v:'Las posiciones se detienen al cerrar la app'},{k:'Dispositivo no reconocido',v:'Posiciones rechazadas'}]}],
      note:'Las posiciones de dispositivos no registrados se rechazan; el conductor debe completar la verificación del dispositivo.'
    },
    consent: {
      title:'Consentimiento y aviso de rastreo', sub:'Qué se recopila, quién puede verlo y por cuánto tiempo, consultable por el conductor en cualquier momento.',
      panels:[{t:'Aviso vigente · v3',items:[{k:'Propósito',v:'Operación de rutas, evidencia de entrega y seguridad'},{k:'Horarios autorizados',v:'Solo el turno asignado'},{k:'Datos recopilados',v:'Posición durante la ruta, estado del dispositivo, horas'},{k:'Quién puede consultarlo',v:'Despachador, gerente de operaciones, cumplimiento'},{k:'Retención',v:'Según política de la organización'},{k:'Derechos',v:'Acceso, corrección, canal de reporte'}]},
        {t:'Aceptación',items:[{k:'Versión',v:'v3 · vigente desde 2026-06-01'},{k:'Aceptado el',v:'2026-06-03'},{k:'Idiomas',v:'EN · ES · ZH'},{k:'Canal para reportar',v:'privacy@placeholder.com'},{k:'Consultable',v:'En cualquier momento desde la app'}]}],
      list:{t:'Historial de consentimiento',exp:true,cols:['Conductor','Versión del aviso','Idioma','Aceptado el','Método','Evidencia','Estado'],rows:[
        {c:['R. Núñez','v3','ES','2026-06-03','En la app','Registro firmado'],st:'ok',pill:'Vigente'},
        {c:['A. Bello','v3','ES','2026-06-04','En la app','Registro firmado'],st:'ok',pill:'Vigente'},
        {c:['M. Peña','v2','ES','2026-02-11','En la app','Registro firmado'],st:'warn',pill:'Actualización pendiente'},
        {c:['L. Ortega','v3','EN','2026-06-10','En la app','Registro firmado'],st:'ok',pill:'Vigente'}]},
      note:'Aceptar el aviso nunca sustituye los controles técnicos: el rastreo sigue requiriendo autorización, ruta y turno activo.'
    },
    prefs: {
      title:'Preferencias de privacidad del conductor', sub:'Qué puede consultar y solicitar el conductor sobre sus propios datos.',
      panels:[{t:'Mi rastreo',items:[{k:'Estado actual',v:'Activo · ruta RT-4419'},{k:'Horarios autorizados',v:'06:00 – 14:00'},{k:'Dispositivos autorizados',v:'DEV-0412'},{k:'Datos de ubicación conservados',v:'—— sesiones'},{k:'Retención aplicable',v:'Según política de la organización'}]},
        {t:'Mis solicitudes',items:[{k:'Solicitud de acceso',v:'Disponible'},{k:'Solicitud de corrección',v:'Disponible'},{k:'Solicitud de eliminación',v:'Disponible · sujeta a obligaciones de conservación'},{k:'Consentimientos',v:'Aviso v3 aceptado'},{k:'Avisos de privacidad',v:'Siempre consultables'}]}],
      list:{t:'Mis solicitudes',exp:true,cols:['Solicitud','Tipo','Enviada','Período solicitado','Revisor','Fecha límite','Estado'],rows:[
        {c:['DR-1120','Acceso','2026-07-20','Junio 2026','Administrador de privacidad','2026-08-04'],st:'warn',pill:'En proceso'},
        {c:['DR-1112','Corrección','2026-07-02','Turno 2026-06-28','Gerente de operaciones','2026-07-16'],st:'ok',pill:'Completada'},
        {c:['DR-1105','Eliminación','2026-06-15','Antes de 2026-01-01','Administrador de privacidad','2026-06-30'],st:'info',pill:'Parcialmente aprobada'}]},
      note:'El conductor no puede eliminar unilateralmente registros operacionales sujetos a conservación legítima; esas solicitudes se revisan y se responden con motivos.'
    },
    history: {
      title:'Historial personal de rastreo', sub:'Sesiones que el conductor puede revisar, sin exponer coordenadas exactas.',
      stats:[{k:'Sesiones del mes',v:'——',d:'Referencia'},{k:'Horas rastreadas',v:'—— h',d:'Referencia'},{k:'Puntos conservados',v:'——',d:'Referencia'},{k:'Próxima eliminación',v:'2026-08-15',d:'Según política'}],
      filters:['Esta semana','Este mes','Últimos 3 meses','Por ruta','Por vehículo'],
      list:{t:'Mis sesiones',exp:true,cols:['Fecha','Ruta','Inicio','Fin','Duración','Vehículo','Organización','Motivo','Autorizado por','Puntos GPS conservados','Eliminación prevista','Estado'],rows:[
        {c:['2026-07-27','RT-4419','07:40','—','—','Van 214','TR3SLOG','Ruta de entrega','J. Rivas','——','2026-08-27'],st:'ok',pill:'Activa'},
        {c:['2026-07-26','RT-4408','06:05','09:30','3 h 25 min','Van 214','TR3SLOG','Ruta reasignada','J. Rivas','——','2026-08-26'],st:'info',pill:'Finalizada'},
        {c:['2026-07-25','RT-4401','06:00','14:02','8 h 2 min','Van 214','TR3SLOG','Ruta de entrega','J. Rivas','——','2026-08-25'],st:'info',pill:'Finalizada'},
        {c:['2026-07-24','RT-4396','06:02','13:48','7 h 46 min','Van 214','TR3SLOG','Ruta de entrega','J. Rivas','——','2026-08-24'],st:'info',pill:'Finalizada'},
        {c:['2026-06-30','RT-4310','06:00','14:00','8 h','Van 214','TR3SLOG','Ruta de entrega','J. Rivas','——','2026-07-30'],st:'warn',pill:'Eliminación programada'}]},
      note:'Esta vista muestra sesiones, duraciones y fechas de eliminación, no coordenadas exactas; las posiciones detalladas requieren un rol autorizado y un motivo registrado.'
    }
  };
})();
