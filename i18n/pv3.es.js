// Cifrado, claves, inventario de datos, accesos y dispositivos (236–247) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.pv3 = {
    shell: { portal:'Privacidad · controles de seguridad', account:'TR3SLOG · Privacidad y seguridad', signout:'Cerrar sesión', searchPh:'Buscar clave, dato, acceso, sesión o dispositivo',
      demo:'Cifras de referencia', section:{crypto:'Cifrado y datos',audit:'Accesos, sesiones y dispositivos'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{privadm:'Administrador de privacidad',secadm:'Administrador de seguridad',compliance:'Revisor de cumplimiento',orgowner:'Propietario de la organización',ops:'Gerente de operaciones',disp:'Despachador',support:'Soporte al cliente',clientadm:'Administrador de cliente',driver:'Conductor',auditor:'Auditor',sysadmin:'Administrador del sistema'} },
    nav: { transit:'Cifrado en tránsito', atrest:'Cifrado en almacenamiento', keys:'Gestión de claves', inventory:'Inventario de datos GPS', classification:'Clasificación de datos', accesslog:'Historial de acceso a ubicaciones', exportlog:'Historial de exportación GPS', anomalies:'Alertas de acceso anómalo', sessions:'Monitoreo de sesiones', mfa:'Autenticación multifactor', devices:'Dispositivos autorizados', retention:'Política de retención GPS' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste el período, el usuario o el sistema para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Los cambios se guardan y se sincronizan al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Los controles de seguridad están limitados a administradores. Solicite acceso al administrador de seguridad.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada con enlace cifrado y temporal.',
      auditT:'Historial de acceso', auditNote:'El historial de acceso y exportación es inmutable.',
      restricted:'Restringido a roles autorizados' },
    transit: {
      title:'Cifrado en tránsito', sub:'Ningún dato GPS viaja por una conexión sin cifrar.',
      list:{t:'Controles de transporte',exp:true,cols:['Control','Requisito','Estado','Cobertura','Última verificación'],rows:[
        {c:['HTTPS y TLS vigente','TLS 1.2 mínimo · 1.3 preferido','Obligatorio','Todos los endpoints','2026-07-27'],st:'ok',pill:'Conforme'},
        {c:['App a API','Certificate pinning','Obligatorio','Apps de conductor y cliente','2026-07-27'],st:'ok',pill:'Conforme'},
        {c:['WebSockets cifrados','Solo WSS','Obligatorio','Rastreo en vivo','2026-07-27'],st:'ok',pill:'Conforme'},
        {c:['Certificados válidos','Renovación automática','Obligatorio','Todos los dominios','2026-07-20'],st:'ok',pill:'Conforme'},
        {c:['Protocolos inseguros','Rechazados','Obligatorio','HTTP · TLS 1.0 · TLS 1.1','2026-07-20'],st:'ok',pill:'Rechazados'},
        {c:['Autenticación por solicitud','Token en cada petición','Obligatorio','Todas las API','2026-07-27'],st:'ok',pill:'Conforme'},
        {c:['Protección contra repetición','Nonce y marca de tiempo','Obligatorio','Ingesta de posiciones','2026-07-27'],st:'ok',pill:'Conforme'},
        {c:['Validación del dispositivo','Token de dispositivo registrado','Obligatorio','Ingesta de posiciones','2026-07-27'],st:'ok',pill:'Conforme'},
        {c:['Rotación de secretos','Cada —— días','Programada','Credenciales de API','2026-07-01'],st:'warn',pill:'Rotación pendiente'}]},
      panels:[{t:'Si la conexión no es segura',items:[{k:'Ingesta de posiciones',v:'Rechazada · quedan en cola en el dispositivo'},{k:'Consulta de ubicación',v:'Bloqueada'},{k:'Exportación',v:'Bloqueada'},{k:'Evento',v:'Se escribe en el registro de seguridad'},{k:'Alerta',v:'Administrador de seguridad'}]}],
      note:'Las posiciones nunca viajan por una conexión sin cifrar: el dispositivo las guarda en cola hasta tener un canal seguro.'
    },
    atrest: {
      title:'Cifrado en almacenamiento', sub:'Qué se cifra, con qué clave y en qué ambiente.',
      list:{t:'Datos protegidos',exp:true,cols:['Dato','Almacén','Clave','Ambiente','Restricción de acceso','Respaldos','Estado'],rows:[
        {c:['Coordenadas','Base de datos principal','KEY-GPS-01','Producción','Roles autorizados','Cifrados'],st:'ok',pill:'Cifrado'},
        {c:['Historial GPS','Base de datos principal','KEY-GPS-01','Producción','Roles autorizados','Cifrados'],st:'ok',pill:'Cifrado'},
        {c:['Direcciones','Base de datos principal','KEY-ADDR-01','Producción','Roles autorizados','Cifrados'],st:'ok',pill:'Cifrado'},
        {c:['Evidencias de entrega','Almacenamiento de objetos','KEY-DOC-01','Producción','Roles autorizados','Cifrados'],st:'ok',pill:'Cifrado'},
        {c:['Fotografías','Almacenamiento de objetos','KEY-DOC-01','Producción','Roles autorizados','Cifrados'],st:'ok',pill:'Cifrado'},
        {c:['Firmas','Almacenamiento de objetos','KEY-DOC-01','Producción','Roles autorizados','Cifrados'],st:'ok',pill:'Cifrado'},
        {c:['Documentos','Almacenamiento de objetos','KEY-DOC-01','Producción','Roles autorizados','Cifrados'],st:'ok',pill:'Cifrado'},
        {c:['Identificadores personales','Base de datos principal','KEY-PII-01','Producción','Usuarios designados','Cifrados'],st:'ok',pill:'Cifrado'},
        {c:['Tokens','Bóveda de secretos','KEY-SEC-01','Producción','Solo servicios','Sin respaldo'],st:'ok',pill:'Cifrado'},
        {c:['Copias de seguridad','Almacenamiento de respaldo','KEY-BKP-01','Producción','Restringido','Cifradas'],st:'ok',pill:'Cifrado'}]},
      panels:[{t:'Controles',items:[{k:'Gestión de claves',v:'Claves administradas por familia de datos'},{k:'Rotación',v:'Programada por clave'},{k:'Separación de ambientes',v:'Producción · staging · desarrollo'},{k:'Acceso a claves',v:'Restringido y registrado'},{k:'Recuperación',v:'Procedimiento documentado'},{k:'Revocación',v:'Inmediata ante compromiso'}]}],
      note:'Staging y desarrollo nunca usan claves de producción ni datos GPS reales.'
    },
    keys: {
      title:'Gestión de claves de cifrado', sub:'Inventario y rotación de claves. El material secreto nunca se muestra.',
      stats:[{k:'Claves activas',v:'——',d:'Referencia'},{k:'Rotación pendiente',v:'——',d:'Requiere acción'},{k:'Claves revocadas',v:'——',d:'Referencia'},{k:'Usuarios con acceso',v:'——',d:'Referencia'}],
      filters:['Todas','Producción','Staging','Rotación pendiente','Revocadas'],
      list:{t:'Claves',exp:true,cols:['Clave','Ambiente','Datos protegidos','Propietario','Creación','Última rotación','Próxima rotación','Usuarios autorizados','Incidentes','Estado'],rows:[
        {c:['KEY-GPS-01','Producción','Coordenadas e historial','Admin de seguridad','2026-01-10','2026-07-01','2026-10-01','2','0'],st:'ok',pill:'Activa'},
        {c:['KEY-ADDR-01','Producción','Direcciones','Admin de seguridad','2026-01-10','2026-06-15','2026-09-15','2','0'],st:'ok',pill:'Activa'},
        {c:['KEY-DOC-01','Producción','Evidencias y documentos','Admin de seguridad','2026-01-10','2026-04-02','2026-07-30','2','0'],st:'warn',pill:'Rotación pendiente'},
        {c:['KEY-PII-01','Producción','Identificadores personales','Admin de privacidad','2026-01-10','2026-07-01','2026-10-01','1','0'],st:'ok',pill:'Activa'},
        {c:['KEY-STG-01','Staging','Datos sintéticos','Admin del sistema','2026-02-01','2026-05-01','2026-08-01','3','0'],st:'ok',pill:'Activa'},
        {c:['KEY-GPS-00','Producción','Coordenadas heredadas','Admin de seguridad','2025-03-01','—','—','0','1'],st:'bad',pill:'Revocada'}]},
      panels:[{t:'Reglas',items:[{k:'Material secreto',v:'Nunca se muestra en la interfaz'},{k:'Rotación',v:'Programada y registrada'},{k:'Acceso',v:'Usuarios designados con MFA'},{k:'Uso',v:'Registrado por clave'},{k:'Revocación',v:'Inmediata, con plan de recifrado'}]}],
      note:'La interfaz muestra identificadores, propietarios y fechas de rotación, nunca el secreto en sí.'
    },
    inventory: {
      title:'Inventario de datos GPS', sub:'Qué se recopila, para qué, dónde reside y cómo se elimina.',
      filters:['Todos','Posición','Historial','Dirección','Evidencia','Dispositivo'],
      list:{t:'Inventario de datos',exp:true,cols:['Tipo de dato','Fuente','Propósito','Sistema receptor','Sistema que almacena','Usuarios con acceso','Retención','Base','Sensibilidad','Método de eliminación','Región'],rows:[
        {c:['Posición durante la ruta','App del conductor','Operación de rutas','API de rastreo','Base de datos principal','Despacho · operaciones','Según política','Operacional','Sensible','Eliminación definitiva','US'],st:'ok',pill:'Documentado'},
        {c:['Historial de ruta','API de rastreo','Trazabilidad y reclamos','API de rastreo','Base de datos principal','Operaciones · cumplimiento','Según política','Operacional · legal','Sensible','Eliminación definitiva','US'],st:'ok',pill:'Documentado'},
        {c:['Dirección de entrega','Orden','Entrega','API de órdenes','Base de datos principal','Despacho · conductor','Según política','Contractual','Restringido','Eliminación definitiva','US'],st:'ok',pill:'Documentado'},
        {c:['Evidencia de entrega','App del conductor','Prueba de entrega','API de almacenamiento','Almacenamiento de objetos','Operaciones · soporte','Según política','Contractual','Confidencial','Eliminación definitiva','US'],st:'ok',pill:'Documentado'},
        {c:['Datos del dispositivo','App del conductor','Seguridad y validación','API de dispositivos','Base de datos principal','Seguridad','Según política','Seguridad','Confidencial','Eliminación definitiva','US'],st:'ok',pill:'Documentado'},
        {c:['Métricas agregadas','Analítica','Planificación y reportes','Analítica','Almacén analítico','Ejecutivos','Extendida','Interés legítimo','Interno','Anonimización','US'],st:'info',pill:'Agregado'}]},
      note:'El inventario es la fuente de verdad para retención y eliminación: un tipo de dato sin registro no puede recopilarse.'
    },
    classification: {
      title:'Clasificación de datos', sub:'Cada tipo de dato lleva una clasificación que determina sus controles.',
      list:{t:'Clasificación',exp:true,cols:['Dato','Clasificación','Quién puede verlo','Exportación','Enmascaramiento','Cifrado','Retención'],rows:[
        {c:['Ubicación en tiempo real','Altamente restringido','Despacho · operaciones','Con aprobación','Fuera del alcance del rol','Sí','Limitada'],st:'bad',pill:'Restringido'},
        {c:['Historial de movimiento','Sensible','Operaciones · cumplimiento','Con aprobación','Por defecto','Sí','Según política'],st:'bad',pill:'Sensible'},
        {c:['Domicilio residencial','Altamente restringido','Conductor asignado','Bloqueada','Sí','Sí','Según política'],st:'bad',pill:'Restringido'},
        {c:['Coordenadas exactas','Altamente restringido','Roles autorizados','Bloqueada','Sí','Sí','Limitada'],st:'bad',pill:'Restringido'},
        {c:['Rutas personales','Sensible','Conductor · cumplimiento','Bloqueada','Sí','Sí','Según política'],st:'bad',pill:'Sensible'},
        {c:['Firmas','Sensible','Operaciones · soporte','Con aprobación','Parcial','Sí','Según política'],st:'bad',pill:'Sensible'},
        {c:['Documentos de identidad','Altamente restringido','Cumplimiento','Bloqueada','Sí','Sí','Según política'],st:'bad',pill:'Restringido'},
        {c:['Datos del dispositivo','Confidencial','Seguridad','Con aprobación','Parcial','Sí','Según política'],st:'warn',pill:'Confidencial'},
        {c:['Zonas de servicio','Interno','Personal interno','Permitida','No','Sí','Extendida'],st:'info',pill:'Interno'},
        {c:['Cobertura publicada','Público','Cualquiera','Permitida','No','—','Extendida'],st:'ok',pill:'Público'}]},
      note:'La clasificación no es decorativa: decide enmascaramiento, permiso de exportación, cifrado y retención de cada dato.'
    },
    accesslog: {
      title:'Historial de acceso a ubicaciones', sub:'Cada consulta de ubicación queda registrada y el historial no puede editarse.',
      stats:[{k:'Consultas (24 h)',v:'——',d:'Referencia'},{k:'Con coordenadas exactas',v:'——',d:'Referencia'},{k:'Denegadas',v:'——',d:'Referencia'},{k:'Bajo acceso temporal',v:'——',d:'Referencia'}],
      filters:['Todas','Aproximada','Exacta','Historial','Denegadas','Con exportación','Acceso temporal'],
      list:{t:'Registros de acceso',exp:true,cols:['Fecha','Usuario','Rol','Organización','Cliente','Conductor','Ruta','Envío','Tipo de ubicación','Precisión','Acción','Dispositivo','IP','Motivo','Resultado','Exportación'],rows:[
        {c:['09:41','J. Rivas','Despachador','TR3SLOG','Distribuidora Caribe','R. Núñez','RT-4419','TR3-884120','Actual','Exacta','Ver','Escritorio','Registrada','Ruta activa','Permitido','No'],st:'ok',pill:'Permitido'},
        {c:['09:20','M. Solano','Soporte','TR3SLOG','Distribuidora Caribe','R. Núñez','RT-4419','TR3-884120','Aproximada','Aproximada','Ver','Escritorio','Registrada','Ticket TCK-58120','Permitido','No'],st:'ok',pill:'Permitido'},
        {c:['09:12','C. Herrera','Cumplimiento','TR3SLOG','—','M. Peña','RT-4415','—','Historial','Exacta','Ver','Escritorio','Registrada','Investigación LST-0212','Permitido','No'],st:'ok',pill:'Permitido'},
        {c:['08:55','M. Batista','Admin de cliente','Distribuidora Caribe','Distribuidora Caribe','—','RT-4420','—','Actual','—','Ver','Móvil','Registrada','—','Denegado · fuera de alcance','No'],st:'bad',pill:'Denegado'},
        {c:['08:10','A. Duarte','Soporte','TR3SLOG','Retail Miami LLC','—','—','—','Historial','—','Exportar','Escritorio','Registrada','—','Denegado · sin aprobación','No'],st:'bad',pill:'Denegado'}]},
      note:'El historial de acceso solo admite adiciones: no puede editarse ni eliminarse, y exportarlo también queda registrado.'
    },
    exportlog: {
      title:'Historial de exportación GPS', sub:'Las exportaciones se aprueban, se cifran, expiran y quedan trazadas.',
      stats:[{k:'Exportaciones del mes',v:'——',d:'Referencia'},{k:'En espera de aprobación',v:'——',d:'Requiere acción'},{k:'Expiradas',v:'——',d:'Referencia'},{k:'Descargas',v:'——',d:'Referencia'}],
      filters:['Todas','En espera de aprobación','Aprobadas','Expiradas','Revocadas','Denegadas'],
      list:{t:'Exportaciones',exp:true,cols:['Exportación','Usuario','Rango de fechas','Conductores','Rutas','Precisión','Formato','Motivo','Aprobación','Creada','Registros','Archivo','Expira','Descargas','Estado'],rows:[
        {c:['EXP-2210','C. Herrera','2026-07-20 → 07-26','1','1','Exacta','CSV','Investigación LST-0212','Admin de privacidad','2026-07-27','——','Cifrado','2026-07-28','1'],st:'ok',pill:'Activa'},
        {c:['EXP-2208','A. Peralta','2026-06-01 → 06-30','—','—','Agregada','Excel','Reporte mensual','Admin de privacidad','2026-07-02','——','Cifrado','2026-07-09','2'],st:'neutral',pill:'Expirada'},
        {c:['EXP-2204','J. Rivas','2026-07-01 → 07-27','12','8','Exacta','CSV','Análisis operativo','—','—','—','—','—','0'],st:'warn',pill:'En espera de aprobación'},
        {c:['EXP-2199','M. Solano','2026-01-01 → 07-27','Todos','Todas','Exacta','CSV','Solicitud del cliente','—','—','—','—','—','0'],st:'bad',pill:'Denegada · alcance excesivo'}]},
      panels:[{t:'Requisitos de exportación',items:[{k:'Aprobación',v:'Administrador de privacidad'},{k:'Cifrado',v:'Archivo y enlace cifrados'},{k:'Enlace',v:'Temporal y de un solo propósito'},{k:'Expiración',v:'Corta por defecto'},{k:'Marca de auditoría',v:'Incluida en el archivo'},{k:'Descargas',v:'Contadas y registradas'}]}],
      note:'Una exportación sin motivo aprobado nunca se genera, y un enlace expirado deja de funcionar aunque ya se haya compartido.'
    },
    anomalies: {
      title:'Alertas de acceso anómalo', sub:'Patrones que abren revisión, nunca acusaciones automáticas.',
      stats:[{k:'Alertas abiertas',v:'——',d:'Requiere acción'},{k:'Riesgo alto',v:'——',d:'Referencia'},{k:'En investigación',v:'——',d:'Referencia'},{k:'Cerradas este mes',v:'——',d:'Referencia'}],
      filters:['Todas','Consulta masiva','Fuera de horario','Múltiples conductores','Exportaciones repetidas','Entre organizaciones','Coordenadas restringidas','Dispositivo desconocido','Cuenta suspendida','Tras revocación'],
      list:{t:'Alertas',exp:true,cols:['Alerta','Patrón','Usuario','Rol','Detección','Registros involucrados','Riesgo','Acción recomendada','Caso','Respuesta','Estado'],rows:[
        {c:['AN-4412','Consulta masiva','M. Solano','Soporte','09:20','—— ubicaciones','Medio','Verificar motivo con el agente','INV-0412','Contactado'],st:'warn',pill:'En investigación'},
        {c:['AN-4410','Acceso fuera de horario','J. Rivas','Despachador','02:14','—— ubicaciones','Medio','Confirmar turno de guardia','INV-0410','Pendiente'],st:'warn',pill:'Abierta'},
        {c:['AN-4407','Múltiples conductores sin motivo','A. Duarte','Soporte','2026-07-26','—— conductores','Alto','Suspender acceso a ubicaciones','INV-0407','Acceso suspendido'],st:'bad',pill:'Contenida'},
        {c:['AN-4403','Intento entre organizaciones','M. Batista','Admin de cliente','08:55','1 intento','Bajo','Sin acción · intento bloqueado','—','Bloqueado'],st:'ok',pill:'Cerrada'},
        {c:['AN-4398','Acceso tras revocación','L. Ortega','Conductor','2026-07-25','1 intento','Medio','Verificar dispositivo y credenciales','INV-0398','Dispositivo revocado'],st:'ok',pill:'Cerrada'}]},
      note:'Una alerta abre una investigación con revisor designado; nunca concluye por sí sola que una persona actuó indebidamente.'
    },
    sessions: {
      title:'Monitoreo de sesiones', sub:'Sesiones activas con dispositivo, riesgo y revocación inmediata.',
      stats:[{k:'Sesiones activas',v:'——',d:'Ahora'},{k:'Sin MFA',v:'——',d:'Requiere acción'},{k:'Riesgo alto',v:'——',d:'Requiere acción'},{k:'Revocadas hoy',v:'——',d:'Referencia'}],
      filters:['Todas','Activas','Expiradas','Riesgo alto','Sin MFA','Dispositivo desconocido'],
      list:{t:'Sesiones',exp:true,cols:['Usuario','Rol','Dispositivo','Ubicación aproximada','Inicio','Última actividad','MFA','Riesgo','Acción'],rows:[
        {c:['J. Rivas','Despachador','macOS · Chrome','Miami, FL','07:02','09:41','Sí','Bajo'],act:'Revocar sesión',st:'ok',pill:'Activa'},
        {c:['C. Herrera','Cumplimiento','Windows · Edge','San Juan, PR','07:15','09:38','Sí','Bajo'],act:'Revocar sesión',st:'ok',pill:'Activa'},
        {c:['M. Solano','Soporte','iOS · Safari','Miami, FL','08:40','09:20','No','Medio'],act:'Revocar sesión',st:'warn',pill:'Falta MFA'},
        {c:['R. Núñez','Conductor','Android · app','Ruta RT-4419','07:40','09:41','Sí','Bajo'],act:'Revocar sesión',st:'ok',pill:'Activa'},
        {c:['desconocido','—','Linux · script','—','02:14','02:16','No','Alto'],act:'Revocar sesión',st:'bad',pill:'Bloqueada'}]},
      note:'Revocar una sesión corta el acceso a ubicaciones de inmediato; el usuario debe iniciar sesión de nuevo con MFA.'
    },
    mfa: {
      title:'Autenticación multifactor', sub:'Obligatoria para todo rol que pueda llegar a coordenadas exactas, exportaciones o claves.',
      stats:[{k:'Usuarios que requieren MFA',v:'——',d:'Referencia'},{k:'Inscritos',v:'—— %',d:'Referencia'},{k:'Pendientes',v:'——',d:'Requiere acción'},{k:'Restablecimientos del mes',v:'——',d:'Referencia'}],
      filters:['Todos','Requerido','Inscritos','Pendientes','Restablecimiento solicitado'],
      list:{t:'Cobertura de MFA',exp:true,cols:['Rol','MFA obligatorio','Motivo','Método','Códigos de recuperación','Inscripción','Última verificación','Estado'],rows:[
        {c:['Superadministrador','Sí','Acceso total','App autenticadora','Emitidos','100 %','2026-07-27'],st:'ok',pill:'Conforme'},
        {c:['Administrador de privacidad','Sí','Eliminación y solicitudes','App autenticadora','Emitidos','100 %','2026-07-27'],st:'ok',pill:'Conforme'},
        {c:['Administrador de seguridad','Sí','Claves y sesiones','App autenticadora','Emitidos','100 %','2026-07-26'],st:'ok',pill:'Conforme'},
        {c:['Usuarios con exportación GPS','Sí','Datos masivos','App autenticadora','Emitidos','—— %','2026-07-26'],st:'warn',pill:'Parcial'},
        {c:['Usuarios con coordenadas exactas','Sí','Ubicación sensible','App autenticadora','Emitidos','—— %','2026-07-27'],st:'warn',pill:'Parcial'},
        {c:['Usuarios con acceso a claves','Sí','Material de claves','App autenticadora','Emitidos','100 %','2026-07-20'],st:'ok',pill:'Conforme'},
        {c:['Usuarios financieros sensibles','Sí','Datos financieros','App autenticadora','Emitidos','—— %','2026-07-25'],st:'warn',pill:'Parcial'},
        {c:['Conductor','No','Solo sus propios datos','—','—','—','—'],st:'neutral',pill:'No requerido'}]},
      panels:[{t:'Control de restablecimiento',items:[{k:'Solicitud',v:'Del usuario con verificación de identidad'},{k:'Aprobación',v:'Administrador de seguridad'},{k:'Efecto',v:'Accesos sensibles suspendidos hasta reinscribirse'},{k:'Códigos de recuperación',v:'De un solo uso'},{k:'Registro',v:'Cada restablecimiento queda registrado'}]}],
      note:'Un usuario sin MFA inscrita no puede ver coordenadas exactas ni solicitar exportaciones, sin importar su rol.'
    },
    devices: {
      title:'Dispositivos autorizados', sub:'Solo se aceptan posiciones desde dispositivos registrados.',
      stats:[{k:'Dispositivos registrados',v:'——',d:'Referencia'},{k:'En espera de verificación',v:'——',d:'Referencia'},{k:'Revocados',v:'——',d:'Referencia'},{k:'Posiciones rechazadas',v:'——',d:'Últimas 24 h'}],
      filters:['Todos','De confianza','En verificación','Revocados','Inactivos'],
      list:{t:'Dispositivos',exp:true,cols:['Dispositivo','Usuario o conductor','Sistema','Versión de app','Registro','Último acceso','Nivel de confianza','Token','Estado'],rows:[
        {c:['DEV-0412','R. Núñez','Android 15','4.2.1','2026-03-10','09:41','De confianza','Válido'],act:'Revocar',st:'ok',pill:'Activo'},
        {c:['DEV-0408','A. Bello','Android 14','4.2.1','2026-03-12','09:38','De confianza','Válido'],act:'Revocar',st:'ok',pill:'Activo'},
        {c:['DEV-0410','M. Peña','iOS 18','4.2.0','2026-04-02','2026-07-26','De confianza','Válido'],act:'Revocar',st:'ok',pill:'Activo'},
        {c:['DEV-0420','—','Android 15','4.2.1','—','—','Desconocido','—'],st:'bad',pill:'Rechazado'},
        {c:['DEV-0399','L. Ortega','Android 13','4.1.8','2025-11-04','2026-07-25','Revocado','Inválido'],st:'bad',pill:'Revocado'}]},
      panels:[{t:'Flujo de verificación',items:[{k:'Registro',v:'El conductor inicia sesión y registra el dispositivo'},{k:'Verificación',v:'Aprobada por operaciones'},{k:'Token',v:'Vinculado al dispositivo y al usuario'},{k:'Pérdida',v:'Revocación inmediata'},{k:'Dispositivo no registrado',v:'Posiciones rechazadas y registradas'}]}],
      note:'Las posiciones de un dispositivo no registrado se rechazan; el conductor debe completar la verificación antes de iniciar el rastreo.'
    },
    retention: {
      title:'Política de retención GPS', sub:'La retención se configura por organización y tipo de dato; nunca se asume.',
      filters:['Todas','Por organización','Por país','Por servicio','Con excepciones','En revisión'],
      list:{t:'Políticas',exp:true,cols:['Política','Organización','País','Tipo de ruta','Servicio','Tipo de dato','Sensibilidad','Período de retención','Inicio del período','Evento de vencimiento','Método de eliminación','Excepciones','Aprobador','Vigente desde','Versión','Estado'],rows:[
        {c:['RP-0412','TR3SLOG','US','Entrega','Paquetería nacional','Posición en tiempo real','Restringido','Limitada','Fin de sesión','Sesión cerrada','Eliminación definitiva','Reclamo abierto','Admin de privacidad','2026-01-01','v2'],st:'ok',pill:'Activa'},
        {c:['RP-0410','TR3SLOG','US','Entrega','Todos','Historial de ruta','Sensible','Definida por política','Cierre de ruta','Período cumplido','Eliminación definitiva','Investigación','Admin de privacidad','2026-01-01','v2'],st:'ok',pill:'Activa'},
        {c:['RP-0407','TR3SLOG','PR','Entrega','Todos','Datos de entregas cerradas','Confidencial','Reducción progresiva','Entrega','Período cumplido','Reducir precisión','Reclamo','Admin de privacidad','2026-02-01','v1'],st:'ok',pill:'Activa'},
        {c:['RP-0404','TR3SLOG','Todos','Todas','Todos','Datos de reclamos','Sensible','Mientras el caso esté abierto','Apertura del reclamo','Cierre del reclamo','Eliminación definitiva','Suspensión legal','Cumplimiento','2026-01-01','v1'],st:'ok',pill:'Activa'},
        {c:['RP-0399','TR3SLOG','Todos','Todas','Todos','Exportaciones','Restringido','Corta','Creación','Expiración del enlace','Eliminación definitiva','—','Admin de privacidad','2026-01-01','v1'],st:'ok',pill:'Activa'},
        {c:['RP-0395','Distribuidora Caribe','DO','Consolidada','Consolidado','Historial de ruta','Sensible','Según contrato','Cierre de ruta','Período cumplido','Eliminación definitiva','Contrato','Admin de privacidad','2026-08-01','v1'],st:'warn',pill:'En espera de aprobación'}]},
      panels:[{t:'Reglas recomendadas',items:[{k:'Posición en tiempo real',v:'Conservación limitada'},{k:'Historial operacional',v:'Período definido por política'},{k:'Entregas cerradas',v:'Reducción progresiva'},{k:'Datos de reclamos',v:'Se conservan mientras el caso esté abierto'},{k:'Bajo investigación',v:'Eliminación suspendida'},{k:'Exportaciones',v:'Expiración rápida'},{k:'Datos agregados',v:'Se conservan sin identificadores'}]},
        {t:'Gobernanza',items:[{k:'Aprobación',v:'Legal y cumplimiento por mercado'},{k:'Por defecto',v:'La plataforma nunca asume un período'},{k:'Versión',v:'Historial por política'},{k:'Efecto',v:'Alimenta la cola de eliminación'}]}],
      note:'Los períodos específicos deben ser aprobados por asesoría legal y cumplimiento en cada mercado; la plataforma solo aplica lo configurado.'
    }
  };
})();
