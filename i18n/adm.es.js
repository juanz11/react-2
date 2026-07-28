// Consola de administración de plataforma (341–348) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.adm = {
    shell: { portal:'Consola de administración', account:'TR3SLOG · Plataforma', signout:'Cerrar sesión', searchPh:'Buscar usuario, rol, integración o evento de auditoría',
      demo:'Cifras de referencia', section:{platform:'Plataforma',access:'Acceso y control',system:'Sistema'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{sysadmin:'Administrador del sistema',secadmin:'Administrador de seguridad',compliance:'Revisor de cumplimiento',opsmgr:'Gerente de operaciones',finance:'Finanzas',support:'Soporte'} },
    nav: { adash:'Panel de administración', users:'Usuarios', roles:'Roles y permisos', audit:'Registro de auditoría', integr:'Integraciones', flags:'Funciones y despliegue', keys:'Llaves de API y webhooks', maint:'Mantenimiento y respaldos' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste el rol, el módulo o el rango de fechas para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio de administración no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'La consola de administración requiere conexión; no se permiten cambios de acceso sin red.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'La administración de la plataforma está limitada a roles autorizados. Solicite acceso al administrador del sistema.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      restricted:'Restringido a roles autorizados' },
    adash: {
      title:'Panel de administración', sub:'Estado de la plataforma, accesos activos y cambios recientes de configuración.',
      stats:[{k:'Usuarios activos',v:'——',d:'Referencia'},{k:'Sesiones abiertas',v:'——',d:'Referencia'},{k:'Roles definidos',v:'6',d:'Definidos en el producto'},{k:'Integraciones activas',v:'——',d:'Referencia'},{k:'Cambios pendientes de aprobación',v:'——',d:'Requiere acción'},{k:'Eventos de auditoría (7 días)',v:'——',d:'Referencia'}],
      filters:['Toda la plataforma','Estados Unidos','Puerto Rico','República Dominicana','Últimas 24 h','Últimos 7 días'],
      health:{t:'Estado de los servicios',exp:true,cols:['Servicio','Alcance','Última verificación','Responsable','Implementación'],rows:[
        {c:['Autenticación de usuarios','Plataforma','——','Administrador de seguridad'],st:'ok',pill:'Activo'},
        {c:['Autenticación multifactor (MFA)','Plataforma','——','Administrador de seguridad'],st:'bad',pill:'No implementado'},
        {c:['Posiciones · Amazon Location','Mapas y rastreo','——','Gerente de operaciones'],st:'ok',pill:'Activo'},
        {c:['Fleet Engine','Mapas y rastreo','——','Gerente de operaciones'],st:'bad',pill:'No implementado'},
        {c:['Etiquetas de transportista','Fulfillment','——','Gerente de operaciones'],st:'bad',pill:'No implementado'},
        {c:['Marketplaces (Amazon · eBay · Etsy · Walmart)','E-commerce','——','Gerente de operaciones'],st:'bad',pill:'No implementado'}]},
      activity:{t:'Cambios recientes de configuración',cols:['Evento','Módulo','Autor','Fecha y hora','Aprobación','Estado'],rows:[
        {c:['Alta de usuario en soporte','Usuarios','Administrador del sistema','——','No requiere'],st:'ok',pill:'Aplicado'},
        {c:['Cambio de permisos en despacho','Roles y permisos','Administrador de seguridad','——','Requiere segunda firma'],st:'warn',pill:'Pendiente'},
        {c:['Activación de mercado Venezuela','Internacional','Administrador del sistema','——','Aprobación ejecutiva'],st:'bad',pill:'Bloqueado'},
        {c:['Rotación de llave de API','Llaves y webhooks','Administrador de seguridad','——','No requiere'],st:'ok',pill:'Aplicado'}]},
      note:'Las cifras son de referencia hasta conectar la plataforma; ningún servicio marcado como no implementado se presenta como activo.'
    },
    users: {
      title:'Usuarios', sub:'Cuentas de la plataforma, rol asignado, alcance por mercado y estado de la sesión.',
      filters:['Todos','Activos','Suspendidos','Sin ingreso reciente','Estados Unidos','Puerto Rico','República Dominicana'],
      list:{t:'Cuentas de usuario',exp:true,cols:['Usuario','Correo','Rol','Alcance','Último ingreso','Creado por','MFA','Estado'],rows:[
        {c:['C. Méndez','c.mendez@tr3slog.com','Gerente de operaciones','US · MIA','——','Administrador del sistema','No implementado'],st:'ok',pill:'Activo'},
        {c:['R. Vega','r.vega@tr3slog.com','Gerente de almacén','PR · SJU','——','Administrador del sistema','No implementado'],st:'ok',pill:'Activo'},
        {c:['L. Peña','l.pena@tr3slog.com','Despachador','DO · SDQ','——','Gerente de operaciones','No implementado'],st:'ok',pill:'Activo'},
        {c:['A. Rojas','a.rojas@tr3slog.com','Soporte','Plataforma','——','Administrador del sistema','No implementado'],st:'warn',pill:'Suspendido'}]},
      form:{t:'Nueva cuenta de usuario',fields:[{l:'Nombre completo',ph:'Nombre y apellido',span:1},{l:'Correo corporativo',ph:'usuario@tr3slog.com',span:1},{l:'Rol asignado',ph:'Seleccione un rol definido',span:1},{l:'Alcance por mercado',ph:'US · PR · DO',span:1},{l:'Motivo del acceso',ph:'Justificación registrada en auditoría',span:2}],submit:'Crear usuario',ok:'Cuenta creada. El alta queda registrada en el registro de auditoría.'},
      toggles:{t:'Política de la cuenta',items:[
        {k:'Requerir cambio de contraseña en el primer ingreso',on:true},
        {k:'Cerrar sesión automáticamente por inactividad',on:true},
        {k:'Permitir ingreso desde la app de conductor',on:false},
        {k:'Autenticación multifactor obligatoria',on:false}]},
      note:'La autenticación multifactor no está implementada; el interruptor queda visible para la configuración futura y no protege la cuenta hoy.'
    },
    roles: {
      title:'Roles y permisos', sub:'Permisos por módulo para cada rol definido. Los cambios requieren segunda firma.',
      filters:['Todos los módulos','Operaciones','Almacén','Finanzas','E-commerce','Mapas y GPS'],
      matrix:{t:'Matriz de permisos',exp:true,cols:['Rol','Operaciones','Almacén','Finanzas','E-commerce','Mapas y GPS','Administración','Alcance'],rows:[
        {c:['Administrador del sistema','Total','Total','Lectura','Total','Total','Total','Plataforma'],st:'info',pill:'Sin restricción'},
        {c:['Administrador de seguridad','Lectura','Lectura','Lectura','Lectura','Lectura','Total','Plataforma'],st:'ok',pill:'Autorizado'},
        {c:['Gerente de operaciones','Total','Lectura','Lectura','Lectura','Total','Sin acceso','Por mercado'],st:'ok',pill:'Autorizado'},
        {c:['Finanzas','Lectura','Sin acceso','Total','Lectura','Sin acceso','Sin acceso','Plataforma'],st:'ok',pill:'Autorizado'},
        {c:['Revisor de cumplimiento','Lectura','Lectura','Lectura','Lectura','Lectura','Lectura','Plataforma'],st:'ok',pill:'Solo lectura'},
        {c:['Soporte','Lectura','Sin acceso','Sin acceso','Lectura','Sin acceso','Sin acceso','Por mercado'],st:'ok',pill:'Solo lectura'}]},
      panels:[
        {t:'Reglas que no se pueden delegar',items:[
          {k:'Reembolsos y créditos',v:'Requieren aprobación'},
          {k:'Activación del mercado Venezuela',v:'Aprobación ejecutiva'},
          {k:'Despacho con diferencias',v:'Bloqueado'},
          {k:'Visibilidad de la flota al cliente',v:'Nunca'}]},
        {t:'Cambios de permisos',items:[
          {k:'Aprobación necesaria',v:'Segunda firma'},
          {k:'Registro',v:'Solo de anexado'},
          {k:'Vigencia',v:'Al aprobarse'},
          {k:'Reversión',v:'Nuevo cambio aprobado'}]}],
      note:'La matriz refleja los permisos que hoy aplican las pantallas. Ampliar un permiso no habilita funciones marcadas como no implementadas.'
    },
    audit: {
      title:'Registro de auditoría', sub:'Historial de solo anexado de accesos, cambios de configuración y acciones sensibles.',
      filters:['Todos los eventos','Accesos','Permisos','Datos','Integraciones','Últimos 7 días','Últimos 30 días'],
      list:{t:'Eventos registrados',exp:true,cols:['Fecha y hora','Evento','Módulo','Autor','Rol','Origen','Resultado'],rows:[
        {c:['——','Ingreso a la plataforma','Autenticación','C. Méndez','Gerente de operaciones','Navegador'],st:'ok',pill:'Permitido'},
        {c:['——','Intento de acceso a Finanzas','Finanzas','A. Rojas','Soporte','Navegador'],st:'bad',pill:'Denegado'},
        {c:['——','Cambio de permisos en despacho','Roles y permisos','Administrador de seguridad','Administrador de seguridad','Consola'],st:'warn',pill:'Pendiente de firma'},
        {c:['——','Exportación de reporte financiero','Finanzas','Finanzas','Finanzas','Consola'],st:'ok',pill:'Permitido'},
        {c:['——','Intento de activación de Venezuela','Internacional','Administrador del sistema','Administrador del sistema','Consola'],st:'bad',pill:'Bloqueado'}]},
      panels:[
        {t:'Integridad del registro',items:[
          {k:'Modo',v:'Solo de anexado'},
          {k:'Edición',v:'No permitida'},
          {k:'Eliminación',v:'No permitida'},
          {k:'Retención',v:'Definida por cumplimiento'}]},
        {t:'Alcance registrado',items:[
          {k:'Accesos y sesiones',v:'Incluido'},
          {k:'Cambios de permisos',v:'Incluido'},
          {k:'Ajustes de inventario',v:'Incluido'},
          {k:'Cadena de custodia',v:'Incluido'}]}],
      note:'El registro es de solo anexado: ninguna entrada puede editarse ni eliminarse desde la consola.'
    },
    integr: {
      title:'Integraciones', sub:'Servicios externos conectados a la plataforma y su estado real de implementación.',
      filters:['Todas','Activas','No implementadas','Mapas y GPS','E-commerce','Transportistas','Pagos'],
      list:{t:'Servicios externos',exp:true,cols:['Servicio','Categoría','Uso en el producto','Ámbito de datos','Responsable','Estado'],rows:[
        {c:['Amazon Location','Mapas y GPS','Fuente maestra de posiciones','Ruta y turno activos','Gerente de operaciones'],st:'ok',pill:'Activo'},
        {c:['Fleet Engine','Mapas y GPS','Sin uso · pendiente de escala','—','Gerente de operaciones'],st:'bad',pill:'No implementado'},
        {c:['Amazon · eBay · Etsy · Walmart','E-commerce','Sin conexión de órdenes','—','Gerente de operaciones'],st:'bad',pill:'No implementado'},
        {c:['Etiquetas de transportista','Transportistas','Sin generación de etiquetas','—','Gerente de operaciones'],st:'bad',pill:'No implementado'},
        {c:['WhatsApp Business','Notificaciones','Contacto de soporte','Datos de contacto','Soporte'],st:'warn',pill:'Parcial'},
        {c:['Pasarela de pagos','Pagos','Sin cobro en línea','—','Finanzas'],st:'bad',pill:'No implementado'}]},
      panels:[
        {t:'Decisión vigente sobre posiciones',items:[
          {k:'Fuente maestra',v:'Amazon Location'},
          {k:'Fleet Engine',v:'No implementado'},
          {k:'Condición de rastreo',v:'Ruta y turno activos'},
          {k:'Posición antigua',v:'Nunca como actual'}]},
        {t:'Requisitos para activar una integración',items:[
          {k:'Contrato de datos',v:'Definido y revisado'},
          {k:'Pantalla o flujo',v:'Obligatorio'},
          {k:'Aprobación',v:'Administrador del sistema'},
          {k:'Registro',v:'Auditoría de anexado'}]}],
      note:'Ningún servicio marcado como no implementado genera datos en las pantallas; las vistas que lo mencionan lo indican explícitamente.'
    },
    flags: {
      title:'Funciones y despliegue', sub:'Interruptores de función por mercado. Ninguno habilita servicios no implementados.',
      toggles:{t:'Interruptores de función',items:[
        {k:'Rastreo público de envíos',on:true},
        {k:'Portal de clientes empresariales',on:true},
        {k:'Recepción sin orden en almacén',on:true},
        {k:'Devoluciones de e-commerce',on:true},
        {k:'Mercado Venezuela',on:false},
        {k:'Etiquetas de transportista',on:false},
        {k:'Conexión con marketplaces',on:false}]},
      list:{t:'Despliegue por mercado',exp:true,cols:['Función','Estados Unidos','Puerto Rico','República Dominicana','Venezuela','Aprobación','Estado'],rows:[
        {c:['Rastreo público','Activo','Activo','Activo','No disponible','No requiere'],st:'ok',pill:'Desplegado'},
        {c:['Portal empresarial','Activo','Activo','Activo','No disponible','No requiere'],st:'ok',pill:'Desplegado'},
        {c:['Mercado Venezuela','—','—','—','En preparación','Aprobación ejecutiva'],st:'bad',pill:'Deshabilitado'},
        {c:['Etiquetas de transportista','—','—','—','—','Pendiente de implementación'],st:'bad',pill:'No implementado'}]},
      note:'La activación del mercado Venezuela permanece deshabilitada sin aprobación ejecutiva; el interruptor no la habilita por sí solo.'
    },
    keys: {
      title:'Llaves de API y webhooks', sub:'Credenciales técnicas, alcance de lectura y destinos de notificación.',
      filters:['Todas','Activas','Rotación pendiente','Revocadas'],
      list:{t:'Llaves emitidas',exp:true,cols:['Identificador','Alcance','Creada','Último uso','Rotación','Responsable','Estado'],rows:[
        {c:['tr3s_live_····a91','Lectura de envíos','——','——','——','Administrador de seguridad'],st:'ok',pill:'Activa'},
        {c:['tr3s_live_····d40','Lectura de inventario','——','——','Pendiente','Administrador de seguridad'],st:'warn',pill:'Rotación pendiente'},
        {c:['tr3s_test_····17c','Entorno de pruebas','——','——','——','Administrador del sistema'],st:'info',pill:'Pruebas'},
        {c:['tr3s_live_····55e','Lectura de facturación','——','——','——','Finanzas'],st:'bad',pill:'Revocada'}]},
      form:{t:'Nueva llave de API',fields:[{l:'Nombre de la llave',ph:'Uso previsto',span:1},{l:'Alcance',ph:'Lectura de envíos',span:1},{l:'Destino de webhook',ph:'https://',span:2},{l:'Motivo de emisión',ph:'Justificación registrada en auditoría',span:2}],submit:'Emitir llave',ok:'Llave emitida. Se muestra una sola vez y queda registrada en auditoría.'},
      hist:{t:'Historial de webhooks',cols:['Destino','Evento','Intentos','Última respuesta','Estado'],rows:[
        {c:['https://··· /envios','Cambio de estado de envío','——','——'],st:'ok',pill:'Entregado'},
        {c:['https://··· /inventario','Ajuste de inventario','——','——'],st:'warn',pill:'Reintento'},
        {c:['https://··· /facturas','Factura emitida','——','——'],st:'bad',pill:'Fallido'}]},
      note:'Las llaves se muestran una única vez al emitirse. La plataforma no expone credenciales existentes en pantalla.'
    },
    maint: {
      title:'Mantenimiento y respaldos', sub:'Ventanas de mantenimiento, respaldos y verificación de restauración.',
      stats:[{k:'Último respaldo',v:'——',d:'Referencia'},{k:'Frecuencia',v:'——',d:'Referencia'},{k:'Retención',v:'——',d:'Definida por cumplimiento'},{k:'Restauración verificada',v:'——',d:'Requiere prueba'}],
      steps:{t:'Ventana de mantenimiento',items:['Aviso a usuarios','Modo de solo lectura','Aplicación de cambios','Verificación','Reapertura'],action:'Avanzar etapa',ok:'Etapa registrada en el historial de mantenimiento.'},
      panels:[
        {t:'Respaldos',items:[
          {k:'Alcance',v:'Configuración y registros'},
          {k:'Cifrado',v:'En reposo y en tránsito'},
          {k:'Ubicación',v:'Definida por infraestructura'},
          {k:'Prueba de restauración',v:'Pendiente de ejecutar'}]},
        {t:'Durante el mantenimiento',items:[
          {k:'Rastreo público',v:'Solo lectura'},
          {k:'Escaneos de almacén',v:'En cola en el dispositivo'},
          {k:'Despacho',v:'Bloqueado'},
          {k:'Auditoría',v:'Continúa registrando'}]}],
      hist:{t:'Historial de mantenimiento',exp:true,cols:['Ventana','Alcance','Duración','Autor','Resultado'],rows:[
        {c:['——','Configuración de la plataforma','——','Administrador del sistema'],st:'ok',pill:'Completado'},
        {c:['——','Actualización de permisos','——','Administrador de seguridad'],st:'ok',pill:'Completado'},
        {c:['——','Prueba de restauración','——','Administrador del sistema'],st:'warn',pill:'Pendiente'}]},
      note:'Los datos de respaldo y restauración son de referencia hasta conectar la infraestructura; la prueba de restauración sigue pendiente.'
    }
  };
})();
