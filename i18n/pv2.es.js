// Separación de datos, permisos y enmascaramiento (229–235) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.pv2 = {
    shell: { portal:'Privacidad · acceso y enmascaramiento', account:'TR3SLOG · Privacidad y seguridad', signout:'Cerrar sesión', searchPh:'Buscar organización, cliente, rol, dirección o acceso',
      demo:'Cifras de referencia', section:{separation:'Separación de datos',masking:'Visibilidad y enmascaramiento'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{privadm:'Administrador de privacidad',secadm:'Administrador de seguridad',compliance:'Revisor de cumplimiento',orgowner:'Propietario de la organización',ops:'Gerente de operaciones',disp:'Despachador',support:'Soporte al cliente',clientadm:'Administrador de cliente',driver:'Conductor',auditor:'Auditor',sysadmin:'Administrador del sistema'} },
    nav: { orgsep:'Separación por organización', clientsep:'Separación por cliente', matrix:'Matriz de permisos de ubicación', temp:'Acceso temporal', addresses:'Protección de domicilios', precision:'Precisión de ubicación', masking:'Enmascaramiento de coordenadas' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste la organización, el rol o el período para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Los cambios se guardan y se sincronizan al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'El acceso a ubicaciones sigue el principio de acceso mínimo. Solicite acceso al administrador de privacidad.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada con enlace cifrado y temporal.',
      auditT:'Historial de acceso', auditNote:'El historial de acceso a ubicaciones es inmutable.',
      restricted:'Restringido a roles autorizados' },
    orgsep: {
      title:'Separación de datos por organización', sub:'Cada registro de ubicación lleva su propietario y alcance; las consultas entre organizaciones se rechazan.',
      stats:[{k:'Organizaciones',v:'——',d:'Referencia'},{k:'Intentos entre organizaciones (24 h)',v:'——',d:'Todos bloqueados'},{k:'Usuarios internos con alcance',v:'——',d:'Referencia'},{k:'Accesos de soporte activos',v:'——',d:'Temporales'}],
      filters:['Todas','TR3SLOG','Distribuidora Caribe','Retail Miami LLC','Importadora RD','Intentos bloqueados'],
      fields:{t:'Campos que lleva cada registro de ubicación',exp:true,cols:['Campo','Propósito','Obligatorio','Ejemplo','Sensibilidad'],rows:[
        {c:['organization_id','Organización propietaria','Sí','ORG-0001','Restringido'],st:'ok',pill:'Obligatorio'},
        {c:['client_id','Cliente cuando aplica','Condicional','CLI-2041','Restringido'],st:'ok',pill:'Obligatorio'},
        {c:['route_id','Ruta en alcance','Sí','RT-4419','Confidencial'],st:'ok',pill:'Obligatorio'},
        {c:['driver_id','Conductor en alcance','Sí','DRV-0412','Sensible'],st:'ok',pill:'Obligatorio'},
        {c:['shipment_id','Envío relacionado','Condicional','TR3-884120','Confidencial'],st:'ok',pill:'Obligatorio'},
        {c:['data_owner','Responsable del dato','Sí','Operaciones TR3SLOG','Interno'],st:'ok',pill:'Obligatorio'},
        {c:['classification','Clasificación del dato','Sí','Sensible','Interno'],st:'ok',pill:'Obligatorio'}]},
      rules:{t:'Reglas de separación',cols:['Regla','Aplica a','Efecto'],rows:[
        {c:['Una organización no puede consultar rutas de otra','Todos los usuarios','Consulta rechazada y registrada'],st:'ok',pill:'Obligatoria'},
        {c:['Un administrador de cliente no ve otras cuentas','Administrador de cliente','Filtrado por client_id'],st:'ok',pill:'Obligatoria'},
        {c:['El conductor solo ve sus rutas asignadas','Conductor','Filtrado por driver_id'],st:'ok',pill:'Obligatoria'},
        {c:['El cliente solo ve envíos autorizados','Usuario cliente','Filtrado por shipment_id'],st:'ok',pill:'Obligatoria'},
        {c:['Los operadores internos tienen alcance definido','Operaciones · despacho','Alcance por mercado y almacén'],st:'ok',pill:'Obligatoria'},
        {c:['El acceso de soporte es temporal y auditado','Soporte al cliente','Requiere acceso con vigencia'],st:'warn',pill:'Requiere acceso'}]},
      note:'La separación se aplica a nivel de consulta, no en la interfaz: una consulta bloqueada no devuelve datos y queda en el registro de acceso.'
    },
    clientsep: {
      title:'Separación de datos por cliente', sub:'Qué puede ver el cliente sobre su envío y todo lo que no.',
      list:{t:'Visibilidad del cliente · Distribuidora Caribe',exp:true,cols:['Elemento','Visible','Nivel de detalle','Ventana de acceso','Condición'],rows:[
        {c:['Estado de su envío','Sí','Completo','Hasta la entrega + —— días','Usuario autorizado'],st:'ok',pill:'Visible'},
        {c:['Ubicación aproximada durante la entrega','Sí','Aproximada','Solo ventana de reparto','Envío activo'],st:'ok',pill:'Visible'},
        {c:['Llegada estimada','Sí','ETA y progreso','Ventana activa','Envío activo'],st:'ok',pill:'Visible'},
        {c:['Prueba de entrega','Sí','Firma y foto','Después de la entrega','Su propio envío'],st:'ok',pill:'Visible'},
        {c:['Otros envíos del vehículo','No','—','—','Nunca'],st:'bad',pill:'Oculto'},
        {c:['Identidad de otros clientes','No','—','—','Nunca'],st:'bad',pill:'Oculto'},
        {c:['Ruta completa de la flota','No','—','—','Nunca'],st:'bad',pill:'Oculto'},
        {c:['Domicilios no relacionados','No','—','—','Nunca'],st:'bad',pill:'Oculto'},
        {c:['Coordenadas internas','No','—','—','Nunca'],st:'bad',pill:'Oculto'},
        {c:['Historial personal del conductor','No','—','—','Nunca'],st:'bad',pill:'Oculto'},
        {c:['Turnos del conductor','No','—','—','Nunca'],st:'bad',pill:'Oculto'}]},
      panels:[{t:'Ventana de acceso',items:[{k:'Antes del despacho',v:'Solo estado, sin ubicación'},{k:'En reparto',v:'Ubicación aproximada y ETA'},{k:'Después de la entrega',v:'Estado y prueba, sin ubicación'},{k:'Tras la retención',v:'Solo resumen de estado'},{k:'Cada consulta',v:'Queda en el registro de acceso'}]}],
      note:'El cliente nunca recibe coordenadas: ve progreso, un área aproximada y un ETA mientras el envío está en reparto.'
    },
    matrix: {
      title:'Matriz de permisos de ubicación', sub:'Permisos granulares por rol, cada uno se otorga por separado.',
      filters:['Todos','Ver','Exportar','Autorizar','Administrar'],
      list:{t:'Permisos por rol',exp:true,cols:['Permiso','Admin de privacidad','Admin de seguridad','Propietario','Operaciones','Despachador','Soporte','Cumplimiento','Admin de cliente','Usuario cliente','Conductor'],rows:[
        {c:['Ver ubicación actual','No','No','Con alcance','Sí','Sí','Aproximada','Con alcance','No','No','Propia'],st:'ok',pill:'Configurado'},
        {c:['Ver ubicación aproximada','Sí','Sí','Con alcance','Sí','Sí','Sí','Sí','Su envío','Su envío','Propia'],st:'ok',pill:'Configurado'},
        {c:['Ver ruta activa','No','No','Con alcance','Sí','Sí','No','Con alcance','No','No','Propia'],st:'ok',pill:'Configurado'},
        {c:['Ver historial','Con motivo','Con motivo','Con alcance','Sí','Limitado','No','Sí','No','No','Propio'],st:'ok',pill:'Configurado'},
        {c:['Exportar ubicaciones','Con aprobación','Con aprobación','No','Con aprobación','No','No','Con aprobación','No','No','No'],st:'warn',pill:'Requiere aprobación'},
        {c:['Ver domicilio completo','No','No','Con alcance','Sí','Sí','Enmascarado','Con alcance','Propio','Propio','Parada asignada'],st:'ok',pill:'Configurado'},
        {c:['Ver coordenadas','No','No','No','Sí','Sí','No','Con motivo','No','No','No'],st:'warn',pill:'Restringido'},
        {c:['Autorizar rastreo','No','Sí','Sí','Sí','Sí','No','No','No','No','No'],st:'ok',pill:'Configurado'},
        {c:['Pausar o finalizar rastreo','Sí','Sí','Sí','Sí','Sí','No','No','No','No','Propio'],st:'ok',pill:'Configurado'},
        {c:['Consultar auditoría','Sí','Sí','Con alcance','No','No','No','Sí','No','No','No'],st:'ok',pill:'Configurado'},
        {c:['Gestionar retención','Sí','No','No','No','No','No','Propone','No','No','No'],st:'ok',pill:'Configurado'},
        {c:['Eliminar datos','Sí','No','No','No','No','No','No','No','No','No'],st:'bad',pill:'Altamente restringido'},
        {c:['Atender solicitudes de privacidad','Sí','No','No','No','No','Recepción','Sí','No','No','No'],st:'ok',pill:'Configurado'}]},
      note:'Se exige MFA para cada permiso que expone coordenadas exactas, exportaciones o material de claves.'
    },
    temp: {
      title:'Acceso temporal a ubicación', sub:'Acceso excepcional, ligado a un caso y con expiración automática.',
      stats:[{k:'Accesos activos',v:'——',d:'Referencia'},{k:'Expiran en 2 h',v:'——',d:'Referencia'},{k:'En espera de aprobación',v:'——',d:'Requiere acción'},{k:'Revocados este mes',v:'——',d:'Referencia'}],
      filters:['Todos','Activos','En espera de aprobación','Expirados','Revocados','Denegados'],
      list:{t:'Accesos',exp:true,cols:['Acceso','Solicitante','Rol','Motivo','Caso relacionado','Datos solicitados','Alcance','Inicio','Expira','Aprobador','Exportación','Estado'],rows:[
        {c:['TA-2210','M. Solano','Soporte','Queja de entrega','CP-2210','Ubicación aproximada · 1 envío','TR3-884120','09:10','13:10','Admin de privacidad','No'],st:'ok',pill:'Activo'},
        {c:['TA-2208','C. Herrera','Cumplimiento','Investigación de pérdida','LST-0212','Historial de ruta · 1 día','RT-4419','08:00','2026-07-28','Admin de privacidad','Con aprobación'],st:'ok',pill:'Activo'},
        {c:['TA-2204','J. Rivas','Operaciones','Incidente de ruta','INC-4412','Coordenadas · 2 horas','RT-4415','2026-07-26','2026-07-26','Admin de privacidad','No'],st:'neutral',pill:'Expirado'},
        {c:['TA-2199','A. Duarte','Soporte','Solicitud del cliente','—','Historial completo · 30 días','Todas las rutas','—','—','Admin de privacidad','—'],st:'bad',pill:'Denegado · alcance excesivo'}]},
      form:{t:'Solicitar acceso temporal',fields:[{l:'Motivo',ph:'Por qué se requiere el acceso',span:2},{l:'Caso relacionado',ph:'Ticket, reclamo o investigación',span:1},{l:'Datos solicitados',ph:'Ubicación aproximada, historial, coordenadas',span:1},{l:'Alcance',ph:'Envío, ruta o conductor',span:1},{l:'Expira',ph:'AAAA-MM-DD HH:MM',span:1}],submit:'Enviar solicitud',ok:'Solicitud enviada. El acceso inicia solo tras la aprobación y expira automáticamente.'},
      panels:[{t:'Garantías',items:[{k:'Expiración',v:'Automática, sin renovación sin nueva solicitud'},{k:'Alcance',v:'Limitado al caso indicado'},{k:'Auditoría',v:'Cada consulta bajo el acceso queda registrada'},{k:'Exportación',v:'Bloqueada salvo aprobación explícita'},{k:'Advertencia',v:'Banner visible al usuario mientras esté activo'}]}],
      note:'Un acceso sin caso relacionado o con alcance abierto se deniega; nunca se otorga acceso amplio “por si acaso”.'
    },
    addresses: {
      title:'Protección de domicilios privados', sub:'Las direcciones se clasifican y las residenciales se enmascaran para quien no las necesita.',
      filters:['Todas','Comercial','Almacén','Hub','Oficina','Residencial','Punto temporal','Ubicación sensible'],
      list:{t:'Clasificación de direcciones',exp:true,cols:['Tipo','Coordenadas visibles para','Se muestra como','En listados','Exportaciones','Tras la entrega','Acceso registrado'],rows:[
        {c:['Comercial','Operaciones · despacho · conductor','Dirección completa','Visible','Con aprobación','Se conserva','Sí'],st:'ok',pill:'Estándar'},
        {c:['Almacén','Operaciones · despacho · conductor','Dirección completa','Visible','Con aprobación','Se conserva','Sí'],st:'ok',pill:'Estándar'},
        {c:['Hub','Operaciones · despacho · conductor','Dirección completa','Visible','Con aprobación','Se conserva','Sí'],st:'ok',pill:'Estándar'},
        {c:['Oficina','Operaciones · despacho · conductor','Dirección completa','Visible','Con aprobación','Se conserva','Sí'],st:'ok',pill:'Estándar'},
        {c:['Residencial','Conductor asignado · despachador en turno','Enmascarada · sector aproximado','Oculta','Bloqueadas','Se oculta según política','Sí'],st:'bad',pill:'Protegida'},
        {c:['Punto temporal','Conductor asignado','Enmascarada','Oculta','Bloqueadas','Se elimina según política','Sí'],st:'bad',pill:'Protegida'},
        {c:['Ubicación sensible','Solo usuarios designados','Enmascarada','Oculta','Bloqueadas','Se oculta','Sí'],st:'bad',pill:'Altamente protegida'}]},
      panels:[{t:'Ejemplo de vista limitada',items:[{k:'Se muestra',v:'Santo Domingo Este, sector aproximado'},{k:'No se muestra',v:'Dirección completa ni coordenadas exactas'},{k:'Quién ve la dirección completa',v:'Conductor asignado durante la ventana de entrega'},{k:'Tras la entrega',v:'Dirección oculta según política'},{k:'Cada acceso',v:'Registrado con usuario y motivo'}]},
        {t:'Reglas',items:[{k:'Listados',v:'Los domicilios residenciales nunca aparecen en listas generales'},{k:'Exportaciones',v:'Bloqueadas para domicilios residenciales'},{k:'Soporte',v:'Ve la versión enmascarada'},{k:'Cliente',v:'Ve solo su propia dirección'},{k:'Excepción',v:'Requiere acceso temporal aprobado'}]}],
      note:'Una dirección residencial se muestra completa solo al conductor asignado durante la ventana de entrega, y cada acceso queda registrado.'
    },
    precision: {
      title:'Niveles de precisión de ubicación', sub:'Cada rol ve la precisión mínima que su trabajo requiere.',
      list:{t:'Precisión por rol y contexto',exp:true,cols:['Rol o contexto','Nivel de precisión','Qué se muestra','Qué se oculta','Condición'],rows:[
        {c:['Despachador autorizado','Exacta','Posición en la ruta','—','Solo ruta activa'],st:'ok',pill:'Exacta'},
        {c:['Gerente de operaciones','Exacta','Posición e historial en su alcance','Otras organizaciones','Alcance por mercado'],st:'ok',pill:'Exacta'},
        {c:['Cliente durante la entrega','Aproximada','Área y ETA','Coordenadas · otras paradas','Ventana de reparto'],st:'info',pill:'Aproximada'},
        {c:['Cliente fuera de la ventana','Oculta','Solo estado','Cualquier ubicación','Siempre'],st:'warn',pill:'Sin ubicación'},
        {c:['Soporte general','Zona','Zona de servicio','Coordenadas · dirección','Acceso estándar'],st:'info',pill:'Zona'},
        {c:['Reportes ejecutivos','Agregada','Métricas por zona y período','Identificadores','Siempre'],st:'ok',pill:'Agregada'},
        {c:['Usuarios no autorizados','Oculta','Nada','Todo','Siempre'],st:'bad',pill:'Oculta'}]},
      toggles:{t:'Reglas de precisión',items:[
        {k:'Reducir precisión automáticamente fuera de la ventana de entrega',on:true},{k:'Mostrar coordenadas exactas solo a roles autorizados',on:true},
        {k:'Agregar datos de ubicación en los reportes',on:true},{k:'Permitir elevar la precisión con acceso temporal',on:true},
        {k:'Registrar cada elevación de precisión',on:true}]},
      note:'Elevar la precisión solo es posible mediante un acceso temporal aprobado, y caduca junto con él.'
    },
    masking: {
      title:'Enmascaramiento de coordenadas', sub:'Lo que un usuario no autorizado nunca puede ver y lo que se muestra en su lugar.',
      list:{t:'Reglas de enmascaramiento',exp:true,cols:['Dato','Usuario no autorizado','Usuario autorizado','Se muestra en su lugar','Exportación'],rows:[
        {c:['Latitud completa','Oculta','Visible','Mapa aproximado','Bloqueada'],st:'bad',pill:'Enmascarada'},
        {c:['Longitud completa','Oculta','Visible','Mapa aproximado','Bloqueada'],st:'bad',pill:'Enmascarada'},
        {c:['Historial detallado','Oculto','Con motivo','Resumen de sesión','Con aprobación'],st:'bad',pill:'Enmascarado'},
        {c:['Coordenadas del domicilio','Ocultas','Solo conductor asignado','Sector aproximado','Bloqueada'],st:'bad',pill:'Enmascaradas'},
        {c:['Posición del conductor fuera de ruta','Oculta','No se recopila','Nada','Bloqueada'],st:'bad',pill:'No se recopila'},
        {c:['Exportación de puntos GPS','Oculta','Con aprobación','Reporte agregado','Aprobación y expiración'],st:'warn',pill:'Controlada'}]},
      panels:[{t:'Qué se muestra en su lugar',items:[{k:'Mapa aproximado',v:'Área de servicio, sin punto exacto'},{k:'Zona de servicio',v:'Nombre y código de zona'},{k:'Progreso',v:'Porcentaje de la ruta completado'},{k:'ETA',v:'Ventana estimada de llegada'},{k:'Distancia restante',v:'Distancia aproximada'},{k:'Estado operacional',v:'En tránsito · en reparto · entregado'}]}],
      note:'Las posiciones fuera de una ruta autorizada nunca se recopilan, así que no hay nada que enmascarar: el dato no existe.'
    }
  };
})();
