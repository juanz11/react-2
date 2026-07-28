// Soporte al cliente y cumplimiento (69–76) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.sup = {
    shell: { portal:'Soporte y cumplimiento', account:'TR3SLOG · Administración interna', signout:'Cerrar sesión', searchPh:'Buscar ticket, cliente, envío o documento',
      demo:'Cifras de referencia', section:{support:'Soporte al cliente',compliance:'Cumplimiento y riesgo'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error'},
      roles:{super:'Superadministrador',finance:'Gerente de finanzas',support:'Agente de soporte',compliance:'Revisor de cumplimiento',ops:'Gerente de operaciones'} },
    nav: { sup:'Panel de soporte', tickets:'Gestión de tickets', comms:'Centro de comunicaciones', help:'Centro de ayuda', comp:'Panel de cumplimiento', verify:'Verificación de identidad y empresa', items:'Artículos restringidos', risk:'Cola de revisión de riesgo' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste los filtros o el período para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Este módulo está limitado a roles autorizados. Solicite acceso a un administrador de la organización.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial de auditoría', auditNote:'Los registros de auditoría son inmutables y no pueden ser editados por administradores.',
      restricted:'Restringido a roles autorizados' },
    sup: {
      title:'Panel de soporte', sub:'Carga de tickets, tiempos de respuesta y trabajo por agente.',
      stats:[{k:'Tickets abiertos',v:'——',d:'Referencia'},{k:'Sin asignar',v:'——',d:'Requiere asignación'},{k:'Urgentes',v:'——',d:'Referencia'},{k:'Vencidos',v:'——',d:'Fuera de SLA'},{k:'Primera respuesta promedio',v:'—— h',d:'Referencia'},{k:'Resolución promedio',v:'—— h',d:'Referencia'}],
      filters:['Hoy','Esta semana','Este mes','Todos los canales'],
      cat:{t:'Tickets por categoría',exp:true,cols:['Categoría','Abiertos','Vencidos','Resolución promedio','Satisfacción'],rows:[
        {c:['Retraso en entrega','——','——','—— h','—— / 5']},{c:['Envío dañado','——','——','—— h','—— / 5']},
        {c:['Facturación y pagos','——','——','—— h','—— / 5']},{c:['Agenda de recolección','——','——','—— h','—— / 5']},
        {c:['Internacional y aduanas','——','——','—— h','—— / 5']}]},
      agents:{t:'Trabajo por agente',cols:['Agente','Asignados','En proceso','Esperando al cliente','Estado'],rows:[
        {c:['M. Solano','——','——','——'],st:'warn',pill:'Al límite'},
        {c:['J. Rivas','——','——','——'],st:'ok',pill:'Disponible'},
        {c:['L. Duarte','——','——','——'],st:'ok',pill:'Disponible'},
        {c:['C. Herrera','——','——','——'],st:'neutral',pill:'Fuera de turno'}]},
      note:'Los indicadores de satisfacción se muestran como referencia hasta habilitar las encuestas posteriores a la resolución.'
    },
    tickets: {
      title:'Ticket TCK-58120 · Retraso en entrega', sub:'Conversación completa, notas internas y escalamiento, vinculados al envío y al pago relacionados.',
      stats:[{k:'Prioridad',v:'Alta',d:'Escalamiento nivel 1'},{k:'Antigüedad',v:'—— h',d:'Desde su creación'},{k:'Respuestas',v:'——',d:'Referencia'},{k:'SLA restante',v:'—— h',d:'Referencia'}],
      filters:['Nuevo','Asignado','Esperando al cliente','En proceso','Escalado','Resuelto','Cerrado'],
      panels:[{t:'Ticket',items:[{k:'Número',v:'TCK-58120'},{k:'Cliente',v:'Distribuidora Caribe'},{k:'Cuenta empresarial',v:'BA-2041'},{k:'Categoría',v:'Retraso en entrega'},{k:'Agente asignado',v:'M. Solano'},{k:'Estado',v:'En proceso'}]},
        {t:'Registros vinculados',items:[{k:'Envío',v:'TR3-884120'},{k:'Pago',v:'TRX-77120'},{k:'Reclamo',v:'CLM-1042'},{k:'Ruta',v:'RT-4412'},{k:'Canal',v:'Correo'}]},
        {t:'Escalamiento',items:[{k:'Escalado a',v:'Gerente de operaciones'},{k:'Escalado el',v:'2026-07-24 10:12'},{k:'Motivo',v:'Segundo retraso en la misma cuenta'},{k:'Resumen de resolución',v:'Pendiente'}]}],
      thread:{t:'Historial de conversación',items:[
        {t:'Cliente · Correo',d:'2026-07-23 08:41 · Informa que el envío no ha llegado'},
        {t:'M. Solano · Correo',d:'2026-07-23 09:15 · Acuse de recibo, se verifica la ruta'},
        {t:'Nota interna · M. Solano',d:'2026-07-23 09:20 · El conductor reporta problema de acceso'},
        {t:'Cliente · Correo',d:'2026-07-24 07:55 · Solicita nueva fecha de entrega'},
        {t:'Escalamiento · Operaciones',d:'2026-07-24 10:12 · Reasignado a ruta prioritaria'}]},
      reply:{t:'Responder al cliente',fields:[{l:'Mensaje',ph:'Escriba la respuesta que recibirá el cliente…',span:2},{l:'Nota interna',ph:'Visible solo para el equipo',span:2}],submit:'Enviar respuesta',ok:'Respuesta enviada y registrada en el historial del ticket.'},
      attach:{t:'Adjuntos y notas internas',cols:['Archivo','Agregado por','Fecha','Visibilidad'],rows:[
        {c:['delivery-photo.jpg','App del conductor','2026-07-23'],st:'info',pill:'Interno'},
        {c:['customer-email.pdf','M. Solano','2026-07-24'],st:'neutral',pill:'Ticket'}]},
      note:'Los adjuntos se almacenan de forma segura; las notas internas nunca se envían al cliente.'
    },
    comms: {
      title:'Centro de comunicaciones', sub:'Historial de mensajes por canal con estado de entrega y consentimiento.',
      stats:[{k:'Mensajes enviados (mes)',v:'——',d:'Referencia'},{k:'Entregados',v:'—— %',d:'Referencia'},{k:'Fallidos',v:'——',d:'Requiere revisión'},{k:'Bajas',v:'——',d:'Consentimiento retirado'}],
      filters:['Todos los canales','Correo','SMS','Push','WhatsApp'],
      channels:{t:'Canales',cols:['Canal','Proveedor','Plantillas','Último mensaje','Estado'],rows:[
        {c:['Correo','Proveedor configurado','12','2026-07-24'],st:'ok',pill:'Operativo'},
        {c:['SMS','Proveedor configurado','6','2026-07-24'],st:'ok',pill:'Operativo'},
        {c:['Notificaciones push','App del cliente','8','2026-07-23'],st:'ok',pill:'Operativo'},
        {c:['WhatsApp Business','—','—','—'],st:'neutral',pill:'No conectado'}]},
      log:{t:'Historial de mensajes',exp:true,cols:['Fecha','Cliente','Canal','Plantilla','Referencia','Estado'],rows:[
        {c:['2026-07-24 10:14','Distribuidora Caribe','Correo','Aviso de retraso','TCK-58120'],st:'ok',pill:'Entregado'},
        {c:['2026-07-24 09:02','Almacén Bayamón','SMS','En reparto','TR3-884077'],st:'ok',pill:'Entregado'},
        {c:['2026-07-23 18:40','Importadora RD','Correo','Pago fallido','INV-20396'],st:'bad',pill:'Rebotado'},
        {c:['2026-07-23 12:11','Retail Miami LLC','Push','Entregado','TR3-883712'],st:'warn',pill:'Sin abrir'}]},
      panels:[{t:'Consentimiento de comunicación',items:[{k:'Correo transaccional',v:'Siempre requerido'},{k:'Correo comercial',v:'Con autorización'},{k:'SMS',v:'Con autorización'},{k:'Push',v:'Permiso del dispositivo'},{k:'WhatsApp',v:'No disponible'}]},
        {t:'Historial de contacto',items:[{k:'Contactos totales',v:'——'},{k:'Último entrante',v:'2026-07-24'},{k:'Último saliente',v:'2026-07-24'},{k:'Mensajes fallidos',v:'——'}]}],
      note:'WhatsApp Business figura como no conectado: el canal se muestra disponible únicamente cuando la integración es funcional.'
    },
    help: {
      title:'Gestión del centro de ayuda', sub:'Artículos y preguntas frecuentes publicados en inglés, español y chino simplificado.',
      stats:[{k:'Artículos publicados',v:'——',d:'Referencia'},{k:'Borradores',v:'——',d:'Referencia'},{k:'Traducciones faltantes',v:'——',d:'Requiere revisión'},{k:'Términos más buscados',v:'——',d:'Referencia'}],
      filters:['Todos','Publicados','Borradores','Traducción faltante','Revisión vencida'],
      list:{t:'Artículos',exp:true,cols:['Título','Categoría','Idiomas','Servicio relacionado','Vistas','Última revisión','Responsable','Estado'],rows:[
        {c:['Cómo rastrear un envío','Rastreo','EN · ES · ZH','Paquetería nacional','——','2026-06-18','L. Duarte'],st:'ok',pill:'Publicado'},
        {c:['Agendar una recolección','Recolecciones','EN · ES · ZH','Todos los servicios','——','2026-05-30','L. Duarte'],st:'ok',pill:'Publicado'},
        {c:['Consolidación internacional','Internacional','EN · ES','Consolidado','——','2026-07-02','J. Rivas'],st:'warn',pill:'Falta ZH'},
        {c:['Cómo presentar un reclamo','Reclamos','EN','Reclamos','——','2026-07-15','M. Solano'],st:'neutral',pill:'Borrador'}]},
      form:{t:'Nuevo artículo',fields:[{l:'Título',ph:'Título del artículo',span:1},{l:'Categoría',ph:'Rastreo, recolecciones, facturación…',span:1},{l:'Servicio relacionado',ph:'Paquetería nacional, consolidado…',span:1},{l:'Responsable del contenido',ph:'Miembro del equipo a cargo',span:1},{l:'Resumen',ph:'Descripción corta que aparece en los resultados de búsqueda',span:2}],submit:'Guardar borrador',ok:'Artículo guardado como borrador. Publique cuando los tres idiomas estén completos.'},
      note:'Un artículo se publica solo cuando sus versiones en inglés, español y chino simplificado están completas.'
    },
    comp: {
      title:'Panel de cumplimiento', sub:'Vencimientos de documentos, alertas y revisiones abiertas de la operación.',
      stats:[{k:'Documentos de conductor por vencer',v:'——',d:'Próximos 30 días'},{k:'Documentos de vehículo por vencer',v:'——',d:'Próximos 30 días'},{k:'Documentos empresariales faltantes',v:'——',d:'Referencia'},{k:'Alertas de artículos restringidos',v:'——',d:'Referencia'},{k:'Envíos de alto riesgo',v:'——',d:'En revisión'},{k:'Revisiones abiertas',v:'——',d:'Referencia'}],
      filters:['Todos','Próximos 7 días','Próximos 30 días','Vencidos','Incidentes'],
      docs:{t:'Documentos que requieren atención',exp:true,cols:['Titular','Tipo','Documento','Vence','Días restantes','Estado'],rows:[
        {c:['R. Núñez · Conductor','Conductor','Licencia comercial','2026-08-04','8'],st:'warn',pill:'Por vencer'},
        {c:['Unidad 214 · Van','Vehículo','Póliza de seguro','2026-07-30','3'],st:'bad',pill:'Crítico'},
        {c:['Distribuidora Caribe','Empresa','Registro fiscal','—','—'],st:'bad',pill:'Faltante'},
        {c:['A. Bello · Conductor','Conductor','Certificado médico','2026-09-12','47'],st:'ok',pill:'Vigente'}]},
      reviews:{t:'Revisiones e incidentes abiertos',cols:['Referencia','Tipo','Apertura','Revisor asignado','Estado'],rows:[
        {c:['CMP-2210','Artículo restringido','2026-07-22','C. Herrera'],st:'warn',pill:'En revisión'},
        {c:['CMP-2204','Aceptación de política','2026-07-19','C. Herrera'],st:'info',pill:'Pendiente de firma'},
        {c:['CMP-2199','Solicitud de datos','2026-07-15','A. Peralta'],st:'warn',pill:'En proceso'},
        {c:['CMP-2188','Incidente de cumplimiento','2026-07-08','C. Herrera'],st:'neutral',pill:'Cerrado'}]},
      note:'Las alertas de vencimiento se generan con los documentos en expediente; un revisor confirma cada resolución.'
    },
    verify: {
      title:'Verificación de identidad y empresa', sub:'Revisión manual de documentación individual y empresarial con historial completo de aprobación.',
      stats:[{k:'Pendientes',v:'——',d:'Referencia'},{k:'En revisión',v:'——',d:'Referencia'},{k:'Requieren información',v:'——',d:'Referencia'},{k:'Vencidas',v:'——',d:'Requiere reenvío'}],
      filters:['Sin iniciar','Pendiente','En revisión','Información adicional requerida','Aprobada','Rechazada','Vencida'],
      queue:{t:'Cola de verificación',exp:true,cols:['Solicitante','Tipo','Enviado','Documentos','Indicadores de riesgo','Revisor','Estado'],rows:[
        {c:['Distribuidora Caribe','Empresa','2026-07-21','4','1 · dirección no coincide','C. Herrera'],st:'warn',pill:'En revisión'},
        {c:['Textiles Santiago','Empresa','2026-07-20','3','—','C. Herrera'],st:'info',pill:'Información adicional requerida'},
        {c:['J. Medina','Individual','2026-07-19','2','—','—'],st:'neutral',pill:'Pendiente'},
        {c:['Retail Miami LLC','Empresa','2026-05-02','5','—','A. Peralta'],st:'bad',pill:'Vencida'}]},
      panels:[{t:'Documentos enviados',items:[{k:'Acta constitutiva',v:'Recibido'},{k:'Registro fiscal',v:'Recibido'},{k:'Identificación del representante',v:'Recibido'},{k:'Comprobante de domicilio',v:'Ilegible'},{k:'Carta bancaria',v:'No entregado'}]},
        {t:'Indicadores de riesgo',items:[{k:'Dirección no coincide',v:'Detectado'},{k:'Listas restrictivas',v:'Sin coincidencias'},{k:'Rechazos anteriores',v:'0'},{k:'Vencimiento del documento',v:'2027-03-14'}]},
        {t:'Historial de aprobación',items:[{k:'2026-07-21',v:'Enviado por el cliente'},{k:'2026-07-22',v:'Asignado a C. Herrera'},{k:'2026-07-23',v:'Información adicional solicitada'},{k:'Decisión',v:'Pendiente'}]}],
      form:{t:'Decisión del revisor',fields:[{l:'Decisión',ph:'Aprobar, solicitar información o rechazar',span:1},{l:'Vencimiento del documento',ph:'AAAA-MM-DD',span:1},{l:'Motivo compartido con el solicitante',ph:'Explique con claridad qué debe corregirse o reenviarse',span:2}],submit:'Registrar decisión',ok:'Decisión registrada. El solicitante será notificado con el motivo indicado.'},
      note:'La verificación la completa un revisor humano. Los rechazos siempre incluyen un motivo y permiten reenvío.'
    },
    items: {
      title:'Artículos restringidos y prohibidos', sub:'Las restricciones pueden variar por origen, destino, transportista y modo de transporte.',
      filters:['Todos','Estados Unidos','Puerto Rico','República Dominicana','Aéreo','Marítimo'],
      list:{t:'Categorías de artículos',exp:true,cols:['Categoría','Origen','Destino','Servicio','Documentación requerida','Vigente desde','Estado'],rows:[
        {c:['Baterías de litio','Estados Unidos','Puerto Rico','Aéreo','Hoja de seguridad','2026-01-15'],st:'warn',pill:'Requiere aprobación'},
        {c:['Aerosoles','Estados Unidos','República Dominicana','Marítimo','Declaración de mercancías peligrosas','2026-01-15'],st:'warn',pill:'Requiere aprobación'},
        {c:['Armas y municiones','Cualquiera','Cualquiera','Cualquiera','—','2025-11-01'],st:'bad',pill:'Prohibido'},
        {c:['Alimentos perecederos','Estados Unidos','Puerto Rico','Aéreo','Certificado sanitario','2026-03-01'],st:'warn',pill:'Requiere aprobación'},
        {c:['Medicamentos con receta','Cualquiera','República Dominicana','Cualquiera','Receta y permiso de importación','2026-04-10'],st:'warn',pill:'Requiere aprobación'}]},
      toggles:{t:'Reglas de manejo',items:[
        {k:'Mostrar advertencia al cliente en la cotización',on:true},{k:'Requerir aprobación de operaciones antes de recolectar',on:true},
        {k:'Requerir carga de documentación',on:true},{k:'Bloquear creación automática de etiqueta',on:true},{k:'Permitir excepción del revisor de cumplimiento',on:false}]},
      panels:[{t:'Instrucciones internas de manejo',items:[{k:'Baterías de litio',v:'Manejo separado · etiqueta obligatoria'},{k:'Aerosoles',v:'Solo marítimo · tarima segregada'},{k:'Alimentos perecederos',v:'Cadena de frío · ruta prioritaria'},{k:'Artículos prohibidos',v:'No aceptar en almacén'}]}],
      hist:{t:'Historial de versiones',cols:['Versión','Vigente desde','Responsable','Mercados','Estado'],rows:[
        {c:['v2.4','2026-04-10','C. Herrera','US · PR · DO'],st:'ok',pill:'Publicada'},
        {c:['v2.3','2026-01-15','C. Herrera','US · PR · DO'],st:'neutral',pill:'Archivada'}]},
      note:'Venezuela no se incluye: permanece listada como expansión futura y no acepta envíos.'
    },
    risk: {
      title:'Cola de revisión de riesgo', sub:'Registros señalados para revisión humana. El sistema nunca acusa de fraude a un cliente.',
      stats:[{k:'Revisiones abiertas',v:'——',d:'Referencia'},{k:'Escaladas',v:'——',d:'Referencia'},{k:'Liberadas (mes)',v:'——',d:'Referencia'},{k:'Tiempo promedio de revisión',v:'—— h',d:'Referencia'}],
      filters:['Todos','Envíos','Pagos','Direcciones','Valor declarado','Escalados'],
      queue:{t:'Señalados para revisión',exp:true,cols:['Referencia','Tipo','Señal','Cuenta','Historial de la cuenta','Revisor','Estado'],rows:[
        {c:['TR3-884120','Envío','Valor declarado alto','Distribuidora Caribe','2 revisiones previas','C. Herrera'],st:'warn',pill:'En revisión'},
        {c:['TRX-77120','Pago','Intentos fallidos repetidos','Distribuidora Caribe','—','C. Herrera'],st:'warn',pill:'En revisión'},
        {c:['TR3-883712','Envío','Entregas fallidas repetidas','Retail Miami LLC','1 revisión previa','—'],st:'neutral',pill:'Pendiente'},
        {c:['TR3-883411','Envío','Inconsistencia de dirección','Textiles Santiago','—','A. Peralta'],st:'info',pill:'Escalado'},
        {c:['TR3-883540','Envío','Indicador de artículo restringido','Cliente individual','—','C. Herrera'],st:'ok',pill:'Liberado'}]},
      panels:[{t:'Historial de riesgo de la cuenta',items:[{k:'Cuenta',v:'Distribuidora Caribe'},{k:'Revisiones (12 meses)',v:'——'},{k:'Liberadas',v:'——'},{k:'Incidentes confirmados',v:'——'},{k:'Situación actual',v:'Cliente activo'}]},
        {t:'Asignación',items:[{k:'Revisor asignado',v:'C. Herrera'},{k:'Apertura',v:'2026-07-23'},{k:'Vencimiento',v:'2026-07-27'},{k:'Nivel de escalamiento',v:'Ninguno'}]}],
      form:{t:'Notas de revisión y decisión',fields:[{l:'Decisión',ph:'Liberar, solicitar información o escalar',span:1},{l:'Escalar a',ph:'Revisor de cumplimiento, gerente de operaciones…',span:1},{l:'Notas de revisión',ph:'Hallazgos objetivos y verificaciones realizadas',span:2}],submit:'Registrar revisión',ok:'Revisión registrada. Las notas se guardan en el registro de auditoría inmutable.'},
      steps:{t:'Flujo de revisión',items:['Señalado','Revisor asignado','En revisión','Decisión','Cerrado'],action:'Avanzar etapa',ok:'Etapa avanzada y registrada en la auditoría.'},
      note:'Las señales son indicadores para revisión humana; ninguna cuenta se bloquea ni se acusa automáticamente.'
    }
  };
})();
