// Seguridad, gobernanza y contenido (77–84) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.gov = {
    shell: { portal:'Seguridad y gobernanza', account:'TR3SLOG · Administración interna', signout:'Cerrar sesión', searchPh:'Buscar usuario, rol, registro o clave de traducción',
      demo:'Cifras de referencia', section:{security:'Seguridad y gobernanza',platform:'Notificaciones y contenido'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error'},
      roles:{super:'Superadministrador',finance:'Gerente de finanzas',support:'Agente de soporte',compliance:'Revisor de cumplimiento',ops:'Gerente de operaciones'} },
    nav: { roles:'Roles y accesos', sec:'Centro de seguridad', audit:'Registros de auditoría', privacy:'Solicitudes de privacidad', ntpl:'Plantillas de notificación', nrules:'Reglas de notificación', cms:'Gestión de contenido', trans:'Gestión de traducciones' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste los filtros o el período para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      deniedT:'No tiene acceso a esta sección', deniedHint:'La seguridad y la gobernanza están limitadas a administradores. Solicite acceso a un superadministrador.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial de auditoría', auditNote:'Los registros de auditoría son inmutables y no pueden ser editados por administradores.',
      restricted:'Restringido a roles autorizados' },
    roles: {
      title:'Administración de roles y accesos', sub:'Roles del sistema y personalizados con grupos de permisos y asignación de usuarios.',
      filters:['Todos los roles','Roles del sistema','Roles personalizados','Permisos financieros','Permisos de exportación'],
      list:{t:'Roles',exp:true,cols:['Rol','Tipo','Usuarios','Datos financieros','Exportaciones','Datos sensibles','Estado'],rows:[
        {c:['Superadministrador','Sistema','2','Total','Total','Total'],st:'ok',pill:'Activo'},
        {c:['Administrador de organización','Sistema','3','Lectura','Sí','Limitado'],st:'ok',pill:'Activo'},
        {c:['Gerente de operaciones','Sistema','4','No','Sí','Limitado'],st:'ok',pill:'Activo'},
        {c:['Despachador','Sistema','6','No','No','No'],st:'ok',pill:'Activo'},
        {c:['Personal de almacén','Sistema','9','No','No','No'],st:'ok',pill:'Activo'},
        {c:['Gerente de finanzas','Sistema','2','Total','Sí','Limitado'],st:'ok',pill:'Activo'},
        {c:['Agente de soporte','Sistema','7','No','No','Limitado'],st:'ok',pill:'Activo'},
        {c:['Revisor de cumplimiento','Sistema','2','Lectura','Sí','Total'],st:'ok',pill:'Activo'},
        {c:['Conductor','Sistema','18','No','No','No'],st:'ok',pill:'Activo'},
        {c:['Auditor regional','Personalizado','1','Lectura','Sí','Limitado'],st:'warn',pill:'Pendiente de aprobación'}]},
      toggles:{t:'Grupos de permisos · Gerente de operaciones',items:[
        {k:'Ver envíos y rutas',on:true},{k:'Reasignar rutas y conductores',on:true},{k:'Aprobar artículos restringidos',on:true},
        {k:'Ver datos financieros',on:false},{k:'Exportar reportes operativos',on:true},{k:'Acceder a datos sensibles del cliente',on:false},
        {k:'Gestionar usuarios y roles',on:false}]},
      panels:[{t:'Asignación de usuarios',items:[{k:'A. Peralta',v:'Gerente de finanzas'},{k:'C. Herrera',v:'Revisor de cumplimiento'},{k:'M. Solano',v:'Agente de soporte'},{k:'J. Rivas',v:'Gerente de operaciones'},{k:'R. Núñez',v:'Conductor'}]},
        {t:'Roles a nivel empresa',items:[{k:'Distribuidora Caribe',v:'Admin de cuenta · 2 usuarios'},{k:'Retail Miami LLC',v:'Admin de cuenta · 1 usuario'},{k:'Textiles Santiago',v:'Consulta · 3 usuarios'}]}],
      hist:{t:'Historial de cambios de rol',cols:['Fecha','Usuario','Cambio','Valor anterior','Valor nuevo'],rows:[
        {c:['2026-07-24 09:40','A. Peralta','Rol asignado','Despachador','Gerente de operaciones']},
        {c:['2026-07-20 14:05','Superadministrador','Rol personalizado creado','—','Auditor regional']},
        {c:['2026-07-11 11:22','A. Peralta','Permiso revocado','Exportar datos financieros','—']}]},
      note:'Los cambios de rol se aplican en el siguiente inicio de sesión y siempre quedan registrados en la auditoría.'
    },
    sec: {
      title:'Centro de seguridad', sub:'Sesiones, actividad de inicio de sesión y políticas de protección de cuentas.',
      stats:[{k:'Sesiones activas',v:'——',d:'Referencia'},{k:'Inicios fallidos (24 h)',v:'——',d:'Referencia'},{k:'Cuentas bloqueadas',v:'——',d:'Referencia'},{k:'Doble factor activo',v:'—— %',d:'Referencia'},{k:'Alertas sospechosas',v:'——',d:'Requiere revisión'},{k:'Eventos de seguridad de API',v:'——',d:'Referencia'}],
      filters:['Todos','Sesiones activas','Intentos fallidos','Bloqueos','Eventos de API'],
      sessions:{t:'Sesiones activas',cols:['Usuario','Rol','Dispositivo','Ubicación','Inicio','Última actividad','Acción','Estado'],rows:[
        {c:['A. Peralta','Gerente de finanzas','macOS · Chrome','Miami, FL','2026-07-27 08:02','2026-07-27 09:41'],act:'Cerrar sesión',st:'ok',pill:'Activa'},
        {c:['C. Herrera','Revisor de cumplimiento','Windows · Edge','San Juan, PR','2026-07-27 07:15','2026-07-27 09:38'],act:'Cerrar sesión',st:'ok',pill:'Activa'},
        {c:['R. Núñez','Conductor','Android · app','Ruta RT-4412','2026-07-27 06:30','2026-07-27 09:40'],act:'Cerrar sesión',st:'ok',pill:'Activa'}]},
      logins:{t:'Historial de inicios y alertas',exp:true,cols:['Fecha','Usuario','Resultado','Dispositivo','IP','Nota'],rows:[
        {c:['2026-07-27 08:02','A. Peralta','Correcto','macOS · Chrome','Registrada','—'],st:'ok',pill:'Normal'},
        {c:['2026-07-27 07:44','desconocido@—','Fallido','Linux · script','Registrada','3 intentos'],st:'bad',pill:'Bloqueado'},
        {c:['2026-07-26 22:10','M. Solano','Correcto','iOS · Safari','Registrada','Dispositivo nuevo'],st:'warn',pill:'Verificar'},
        {c:['2026-07-26 19:02','api · clave ····8812','Correcto','Servidor','Registrada','Límite de solicitudes'],st:'info',pill:'API'}]},
      toggles:{t:'Políticas de protección',items:[
        {k:'Exigir doble factor a administradores',on:true},{k:'Exigir doble factor a todo el personal',on:false},
        {k:'Bloquear cuenta tras 5 intentos fallidos',on:true},{k:'Rotación de contraseña cada 90 días',on:true},
        {k:'Mínimo 12 caracteres con mayúsculas y números',on:true},{k:'Alertar al iniciar sesión desde un dispositivo nuevo',on:true},
        {k:'Cerrar sesiones inactivas tras 30 minutos',on:true}]},
      note:'Las direcciones IP se registran solo cuando es legalmente apropiado y son visibles para administradores con acceso a datos sensibles.'
    },
    audit: {
      title:'Registros de auditoría', sub:'Registro inmutable de cada acción sobre datos sensibles, con valor anterior y nuevo.',
      stats:[{k:'Eventos (24 h)',v:'——',d:'Referencia'},{k:'Exportaciones',v:'——',d:'Referencia'},{k:'Cambios de permisos',v:'——',d:'Referencia'},{k:'Eliminaciones',v:'——',d:'Referencia'}],
      filters:['Todos los módulos','Finanzas','Reclamos','Soporte','Cumplimiento','Seguridad','Configuración','Exportaciones'],
      log:{t:'Eventos',exp:true,cols:['Fecha','Usuario','Acción','Módulo','Registro','Valor anterior','Valor nuevo','IP','Sesión'],rows:[
        {c:['2026-07-27 09:41','A. Peralta','Exportación','Finanzas','Reporte de ingresos','—','PDF','Registrada','ses_ph_41'],st:'info',pill:'Exportación'},
        {c:['2026-07-27 09:12','C. Herrera','Actualización','Cumplimiento','CMP-2210','Pendiente','En revisión','Registrada','ses_ph_38'],st:'ok',pill:'Actualización'},
        {c:['2026-07-27 08:55','A. Peralta','Aprobación','Finanzas','ADJ-3069','En espera','Aprobado','Registrada','ses_ph_41'],st:'ok',pill:'Aprobación'},
        {c:['2026-07-26 17:30','Superadministrador','Cambio de permiso','Seguridad','Rol · Despachador','Ver facturas','—','Registrada','ses_ph_22'],st:'warn',pill:'Permiso'},
        {c:['2026-07-26 16:04','M. Solano','Creación','Soporte','TCK-58120','—','Nuevo','Registrada','ses_ph_19'],st:'ok',pill:'Creación'}]},
      note:'Los registros de auditoría no pueden editarse ni eliminarse por administradores ordinarios. Las exportaciones del registro también se auditan.'
    },
    privacy: {
      title:'Solicitudes de privacidad de datos', sub:'Solicitudes de acceso, corrección, eliminación y retiro de consentimiento con solicitantes verificados.',
      stats:[{k:'Solicitudes abiertas',v:'——',d:'Referencia'},{k:'En espera de verificación',v:'——',d:'Referencia'},{k:'Vencen en 7 días',v:'——',d:'Referencia'},{k:'Completadas (mes)',v:'——',d:'Referencia'}],
      filters:['Todas','Acceso','Corrección','Eliminación','Retiro de consentimiento','Vencidas'],
      list:{t:'Solicitudes',exp:true,cols:['Solicitud','Tipo','Solicitante','Jurisdicción','Verificación','Revisor','Vencimiento','Estado'],rows:[
        {c:['DPR-1120','Eliminación','J. Medina','Estados Unidos','Verificado','A. Peralta','2026-08-05'],st:'warn',pill:'En proceso'},
        {c:['DPR-1118','Acceso','Distribuidora Caribe','República Dominicana','Verificado','A. Peralta','2026-08-02'],st:'warn',pill:'En proceso'},
        {c:['DPR-1115','Corrección','L. Ortega','Puerto Rico','Faltan documentos','—','2026-07-30'],st:'neutral',pill:'Pendiente'},
        {c:['DPR-1109','Retiro de consentimiento','R. Salas','Estados Unidos','Verificado','C. Herrera','2026-07-28'],st:'ok',pill:'Completada'}]},
      panels:[{t:'Verificación del solicitante',items:[{k:'Solicitud',v:'DPR-1120'},{k:'Documento de identidad',v:'Verificado 2026-07-23'},{k:'Coincidencia con la cuenta',v:'Confirmada'},{k:'Jurisdicción',v:'Estados Unidos'},{k:'Base legal',v:'Solicitud de eliminación'}]},
        {t:'Historial de procesamiento',items:[{k:'2026-07-22',v:'Solicitud recibida'},{k:'2026-07-23',v:'Identidad verificada'},{k:'2026-07-24',v:'Inventario de registros preparado'},{k:'Pendiente',v:'Revisión de retención'},{k:'Evidencia de cumplimiento',v:'—'}]}],
      form:{t:'Resolución',fields:[{l:'Resultado',ph:'Completada, parcial o rechazada',span:1},{l:'Excepción de retención',ph:'Obligación legal o contable, si aplica',span:1},{l:'Evidencia de cumplimiento',ph:'Describa los registros afectados y adjunte la confirmación',span:2}],submit:'Registrar resolución',ok:'Resolución registrada con evidencia de cumplimiento.'},
      steps:{t:'Flujo de la solicitud',items:['Recibida','Solicitante verificado','En revisión','Ejecutada','Evidencia registrada'],action:'Avanzar etapa',ok:'Etapa avanzada y registrada en la auditoría.'},
      note:'Las solicitudes de eliminación respetan las obligaciones legales de retención; todo lo que se conserve queda documentado con su base.'
    },
    ntpl: {
      title:'Plantillas de notificación', sub:'Plantillas por canal e idioma, con variables, previsualización e historial de versiones.',
      filters:['Todos los canales','Correo','SMS','Push','WhatsApp'],
      list:{t:'Plantillas',exp:true,cols:['Plantilla','Canal','Evento disparador','Idiomas','Versión','Actualizada','Estado'],rows:[
        {c:['Envío recolectado','Correo','Estado · recolectado','EN · ES · ZH','v4','2026-07-12'],st:'ok',pill:'Activa'},
        {c:['En reparto','SMS','Estado · en reparto','EN · ES · ZH','v3','2026-07-12'],st:'ok',pill:'Activa'},
        {c:['Entregado','Push','Estado · entregado','EN · ES · ZH','v5','2026-07-18'],st:'ok',pill:'Activa'},
        {c:['Pago fallido','Correo','Pago · fallido','EN · ES','v2','2026-06-30'],st:'warn',pill:'Falta ZH'},
        {c:['Decisión de reclamo','Correo','Reclamo · resuelto','EN · ES · ZH','v1','2026-07-20'],st:'neutral',pill:'Borrador'},
        {c:['Actualización por WhatsApp','WhatsApp','—','—','—','—'],st:'neutral',pill:'No disponible'}]},
      form:{t:'Editor de plantilla · En reparto',fields:[{l:'Nombre de la plantilla',ph:'En reparto',span:1},{l:'Canal',ph:'Correo, SMS o push',span:1},{l:'Evento disparador',ph:'Estado · en reparto',span:1},{l:'Idioma',ph:'EN · ES · ZH',span:1},{l:'Cuerpo del mensaje',ph:'Su envío {{tracking}} está en reparto hoy.',span:2}],submit:'Guardar borrador',ok:'Plantilla guardada como borrador. Se activa cuando los tres idiomas estén completos.'},
      panels:[{t:'Variables disponibles',items:[{k:'{{tracking}}',v:'Número de rastreo'},{k:'{{customer}}',v:'Nombre del cliente'},{k:'{{eta}}',v:'Entrega estimada'},{k:'{{driver}}',v:'Nombre del conductor'},{k:'{{invoice}}',v:'Referencia de factura'}]},
        {t:'Previsualización y prueba',items:[{k:'Vista del canal',v:'SMS · 148 caracteres'},{k:'Destinatario de prueba',v:'Solo direcciones internas'},{k:'Última prueba',v:'2026-07-12'},{k:'Versión',v:'v3'}]}],
      hist:{t:'Historial de versiones',cols:['Versión','Fecha','Editor','Idiomas','Estado'],rows:[
        {c:['v3','2026-07-12','L. Duarte','EN · ES · ZH'],st:'ok',pill:'Activa'},
        {c:['v2','2026-04-02','L. Duarte','EN · ES · ZH'],st:'neutral',pill:'Archivada'}]},
      note:'Las plantillas de WhatsApp permanecen no disponibles hasta que la integración sea funcional.'
    },
    nrules: {
      title:'Reglas de notificación', sub:'Qué eventos notifican a quién, por qué canal, con reintentos y horas de silencio.',
      filters:['Todas','Envíos','Pagos','Reclamos','Soporte','Conductores','Administrativas'],
      list:{t:'Reglas',exp:true,cols:['Evento disparador','Audiencia','Canales','Reintentos','Horas de silencio','Estado'],rows:[
        {c:['Envío · recolectado','Cliente','Correo · Push','1','Respetadas'],st:'ok',pill:'Activa'},
        {c:['Envío · entregado','Cliente','Correo · Push · SMS','2','Respetadas'],st:'ok',pill:'Activa'},
        {c:['Envío · entrega fallida','Cliente · Operaciones','Correo · Push','2','Ignoradas'],st:'ok',pill:'Activa'},
        {c:['Pago · fallido','Cliente · Finanzas','Correo','3','Respetadas'],st:'ok',pill:'Activa'},
        {c:['Reclamo · decisión','Cliente · Soporte','Correo','1','Respetadas'],st:'ok',pill:'Activa'},
        {c:['Conductor · ruta asignada','Conductor','Push','2','Ignoradas'],st:'ok',pill:'Activa'},
        {c:['Documento · por vencer','Cumplimiento','Correo','1','Respetadas'],st:'warn',pill:'Borrador'}]},
      toggles:{t:'Configuración de envío',items:[
        {k:'Respetar preferencias de canal del cliente',on:true},{k:'Horas de silencio 21:00 – 07:00 hora local',on:true},
        {k:'Ignorar horas de silencio en alertas operativas críticas',on:true},{k:'Reintentar mensajes fallidos hasta 3 veces',on:true},
        {k:'Usar correo cuando falla el push',on:true}]},
      panels:[{t:'Preferencias del cliente',items:[{k:'Correo',v:'Transaccional siempre activo'},{k:'SMS',v:'Con autorización por cuenta'},{k:'Push',v:'Permiso del dispositivo'},{k:'WhatsApp',v:'No disponible'}]}],
      note:'Las reglas nunca envían por un canal para el que el cliente no otorgó consentimiento.'
    },
    cms: {
      title:'Gestión de contenido', sub:'Secciones del sitio público, anuncios y banners con borrador, programación y publicación.',
      stats:[{k:'Elementos publicados',v:'——',d:'Referencia'},{k:'Borradores',v:'——',d:'Referencia'},{k:'Programados',v:'——',d:'Referencia'},{k:'Traducción faltante',v:'——',d:'Requiere revisión'}],
      filters:['Todos','Inicio','Servicios','Cobertura','Anuncios','Preguntas frecuentes','Banners'],
      list:{t:'Elementos de contenido',exp:true,cols:['Elemento','Sección','Idiomas','Responsable','Actualizado','Fecha de publicación','Estado'],rows:[
        {c:['Portada principal','Inicio','EN · ES · ZH','L. Duarte','2026-07-20','—'],st:'ok',pill:'Publicado'},
        {c:['Página de servicio consolidado','Servicios','EN · ES · ZH','J. Rivas','2026-07-18','—'],st:'ok',pill:'Publicado'},
        {c:['Cobertura · República Dominicana','Cobertura','EN · ES · ZH','J. Rivas','2026-07-15','—'],st:'ok',pill:'Publicado'},
        {c:['Venezuela · expansión futura','Cobertura','EN · ES · ZH','J. Rivas','2026-07-15','—'],st:'warn',pill:'Expansión futura'},
        {c:['Anuncio de agosto','Anuncios','EN · ES','L. Duarte','2026-07-24','2026-08-01'],st:'info',pill:'Programado'},
        {c:['Banner promocional','Banners','EN','L. Duarte','2026-07-25','—'],st:'neutral',pill:'Borrador'}]},
      form:{t:'Nuevo elemento de contenido',fields:[{l:'Título',ph:'Título del elemento',span:1},{l:'Sección',ph:'Inicio, servicios, cobertura…',span:1},{l:'Responsable',ph:'Miembro del equipo a cargo',span:1},{l:'Fecha programada de publicación',ph:'AAAA-MM-DD',span:1},{l:'Contenido',ph:'Contenido que se muestra en el sitio público',span:2}],submit:'Guardar borrador',ok:'Contenido guardado como borrador con su fecha de publicación programada.'},
      note:'Nada se publica en el sitio público hasta que sus versiones en inglés, español y chino simplificado estén completas.'
    },
    trans: {
      title:'Gestión de traducciones', sub:'Claves de traducción por módulo con estado de revisión y completitud.',
      stats:[{k:'Claves totales',v:'——',d:'Referencia'},{k:'Faltantes · español',v:'——',d:'Referencia'},{k:'Faltantes · chino simplificado',v:'——',d:'Referencia'},{k:'En espera de revisión',v:'——',d:'Referencia'}],
      filters:['Todos los módulos','Sitio público','App del cliente','App del conductor','Portal empresarial','Administración','Notificaciones'],
      list:{t:'Claves',exp:true,cols:['Clave','Módulo','Inglés','Español','Chino simplificado','Revisor','Estado'],rows:[
        {c:['nav.tracking','Sitio público','Completo','Completo','Completo','L. Duarte'],st:'ok',pill:'Publicada'},
        {c:['quote.form.value','Sitio público','Completo','Completo','Completo','L. Duarte'],st:'ok',pill:'Publicada'},
        {c:['claims.policy.exclusions','Administración','Completo','Completo','Faltante','—'],st:'bad',pill:'Faltante'},
        {c:['notify.payment.failed','Notificaciones','Completo','Completo','Faltante','—'],st:'bad',pill:'Faltante'},
        {c:['driver.offline.banner','App del conductor','Completo','Completo','En revisión','C. Herrera'],st:'warn',pill:'En revisión'}]},
      panels:[{t:'Completitud',items:[{k:'Inglés',v:'100 %'},{k:'Español',v:'—— %'},{k:'Chino simplificado',v:'—— %'},{k:'Claves por revisar',v:'——'}]},
        {t:'Notas del traductor',items:[{k:'claims.policy.exclusions',v:'Texto legal · requiere revisión'},{k:'notify.payment.failed',v:'No traducir los nombres de variables'},{k:'driver.offline.banner',v:'Acortar para pantallas pequeñas'}]}],
      form:{t:'Controles de publicación',fields:[{l:'Módulo',ph:'Notificaciones',span:1},{l:'Idioma',ph:'Chino simplificado',span:1},{l:'Revisor',ph:'Revisor responsable',span:2}],submit:'Publicar claves revisadas',ok:'Claves revisadas publicadas. Las claves incompletas no se publican.'},
      note:'Las claves sin traducir nunca se muestran al cliente: la interfaz recurre a un idioma publicado.'
    }
  };
})();
