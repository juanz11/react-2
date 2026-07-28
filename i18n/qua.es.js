// Calidad de servicio y experiencia del cliente (111–116) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.qua = {
    shell: { portal:'Calidad de servicio', account:'TR3SLOG · Administración de calidad', signout:'Cerrar sesión', searchPh:'Buscar comentario, queja, análisis o acción',
      demo:'Cifras de referencia', section:{quality:'Calidad y comentarios',improve:'Quejas y mejora'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error'},
      roles:{super:'Superadministrador',exec:'Dirección ejecutiva',finance:'Gerente de finanzas',ops:'Gerente de operaciones',support:'Agente de soporte',compliance:'Revisor de cumplimiento',partner:'Socio'} },
    nav: { qdash:'Panel de calidad', feedback:'Comentarios de clientes', surveys:'Encuestas de satisfacción', complaints:'Gestión de quejas', rca:'Análisis de causa raíz', capa:'Acciones correctivas' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste los filtros o el período para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Los datos de calidad están limitados a roles autorizados. Solicite acceso a un administrador de la organización.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial de auditoría', auditNote:'Los registros de auditoría son inmutables y no pueden ser editados por administradores.',
      restricted:'Restringido a roles autorizados' },
    qdash: {
      title:'Panel de calidad de servicio', sub:'Indicadores de entrega, soporte y satisfacción por mercado y tendencia.',
      stats:[{k:'Tasa de entregas exitosas',v:'—— %',d:'Referencia'},{k:'Puntualidad',v:'—— %',d:'Referencia'},{k:'Entregas fallidas',v:'——',d:'Referencia'},{k:'Tasa de daños',v:'—— %',d:'Referencia'},{k:'Tasa de reclamos',v:'—— %',d:'Referencia'},{k:'Primera respuesta de soporte',v:'—— h',d:'Referencia'}],
      filters:['Últimos 30 días','Trimestre','Año','Por mercado','Por servicio'],
      markets:{t:'Servicio por mercado',exp:true,cols:['Mercado','Entregados','A tiempo','Fallidos','Dañados','Reclamos','Satisfacción','Tendencia'],rows:[
        {c:['Estados Unidos','——','—— %','——','—— %','——','—— / 5'],st:'ok',pill:'Mejorando'},
        {c:['Puerto Rico','——','—— %','——','—— %','——','—— / 5'],st:'warn',pill:'En observación'},
        {c:['República Dominicana','——','—— %','——','—— %','——','—— / 5'],st:'ok',pill:'Estable'},
        {c:['Venezuela','—','—','—','—','—','—'],st:'warn',pill:'Expansión futura'}]},
      trends:{t:'Tendencias de calidad',cols:['Indicador','Período actual','Período anterior','Objetivo','Estado'],rows:[
        {c:['Tasa de entregas exitosas','—— %','—— %','—— %'],st:'ok',pill:'En objetivo'},
        {c:['Puntualidad','—— %','—— %','—— %'],st:'warn',pill:'Bajo objetivo'},
        {c:['Tasa de daños','—— %','—— %','—— %'],st:'ok',pill:'En objetivo'},
        {c:['Clientes recurrentes','—— %','—— %','—— %'],st:'ok',pill:'En objetivo'},
        {c:['Tiempo de resolución de soporte','—— h','—— h','—— h'],st:'warn',pill:'Bajo objetivo'}]},
      note:'Las cifras de satisfacción provienen de encuestas posteriores a la entrega; los períodos con muy pocas respuestas se muestran como datos insuficientes.'
    },
    feedback: {
      title:'Comentarios de clientes', sub:'Calificaciones y comentarios escritos por envío, en el idioma del cliente.',
      stats:[{k:'Respuestas (mes)',v:'——',d:'Referencia'},{k:'Calificación promedio del envío',v:'—— / 5',d:'Referencia'},{k:'Calificación promedio del conductor',v:'—— / 5',d:'Referencia'},{k:'Requieren seguimiento',v:'——',d:'Requiere acción'}],
      filters:['Todos','1–2 estrellas','3 estrellas','4–5 estrellas','Requieren seguimiento','Español','Inglés','Chino simplificado'],
      list:{t:'Comentarios',exp:true,cols:['Fecha','Cliente','Envío','Calificación del envío','Calificación del conductor','Categoría','Idioma','Seguimiento','Estado'],rows:[
        {c:['2026-07-26','Distribuidora Caribe','TR3-884120','2 / 5','4 / 5','Retraso en entrega','ES','Requerido'],st:'bad',pill:'Abierto'},
        {c:['2026-07-26','Almacén Bayamón','TR3-884077','5 / 5','5 / 5','—','ES','No'],st:'ok',pill:'Cerrado'},
        {c:['2026-07-25','Retail Miami LLC','TR3-883712','3 / 5','3 / 5','Empaque','EN','Requerido'],st:'warn',pill:'En proceso'},
        {c:['2026-07-24','Importadora RD','TR3-883940','4 / 5','5 / 5','Espera en aduana','ES','No'],st:'ok',pill:'Cerrado'},
        {c:['2026-07-23','个人客户','TR3-883540','2 / 5','2 / 5','Entrega fallida','ZH','Requerido'],st:'bad',pill:'Abierto'}]},
      panels:[{t:'Comentario escrito · TR3-884120',items:[{k:'Calificación',v:'2 / 5'},{k:'Idioma',v:'Español'},{k:'Categoría',v:'Retraso en entrega'},{k:'Ticket vinculado',v:'TCK-58120'},{k:'Respuesta interna',v:'Enviada 2026-07-26'}]},
        {t:'Reglas de seguimiento',items:[{k:'Calificación 1–2',v:'Soporte contacta al cliente en 24 h'},{k:'Conductor 1–2',v:'Operaciones revisa la ruta'},{k:'Menciona daño',v:'Se verifica elegibilidad de reclamo'},{k:'Comentario positivo',v:'Se comparte con el equipo'}]}],
      note:'Los comentarios se muestran siempre en el idioma en que el cliente los escribió y no se editan antes de la revisión interna.'
    },
    surveys: {
      title:'Encuestas de satisfacción', sub:'Encuestas por evento disparador y segmento, en los tres idiomas soportados.',
      stats:[{k:'Encuestas activas',v:'——',d:'Referencia'},{k:'Enviadas (mes)',v:'——',d:'Referencia'},{k:'Tasa de respuesta',v:'—— %',d:'Referencia'},{k:'Resultado promedio',v:'—— / 5',d:'Referencia'}],
      filters:['Todas','Activas','Borradores','Tras la entrega','Tras soporte','Empresariales'],
      list:{t:'Encuestas',exp:true,cols:['Encuesta','Evento disparador','Segmento','Idiomas','Canal','Enviadas','Respuestas','Resultado','Estado'],rows:[
        {c:['Experiencia posterior a la entrega','Envío entregado','Todos los clientes','EN · ES · ZH','Correo · push','——','—— %','—— / 5'],st:'ok',pill:'Activa'},
        {c:['Experiencia de soporte','Ticket resuelto','Todos los clientes','EN · ES · ZH','Correo','——','—— %','—— / 5'],st:'ok',pill:'Activa'},
        {c:['Seguimiento de entrega fallida','Entrega fallida','Todos los clientes','EN · ES','Correo','——','—— %','—— / 5'],st:'warn',pill:'Falta ZH'},
        {c:['Revisión trimestral empresarial','Trimestral','Cuentas empresariales','EN · ES','Correo','——','—— %','—— / 5'],st:'neutral',pill:'Borrador'}]},
      form:{t:'Constructor de encuestas',fields:[{l:'Nombre de la encuesta',ph:'Experiencia posterior a la entrega',span:1},{l:'Evento disparador',ph:'Envío entregado, ticket resuelto…',span:1},{l:'Segmento de clientes',ph:'Todos los clientes, empresariales…',span:1},{l:'Canal de envío',ph:'Correo, push',span:1},{l:'Pregunta',ph:'¿Qué tan satisfecho quedó con esta entrega?',span:2},{l:'Regla de seguimiento',ph:'Contactar al cliente cuando el resultado sea 1–2',span:2}],submit:'Guardar encuesta',ok:'Encuesta guardada como borrador. Se activa cuando los tres idiomas estén completos.'},
      panels:[{t:'Comentarios abiertos',items:[{k:'Más mencionado',v:'Ventana de entrega'},{k:'Segundo',v:'Comunicación del conductor'},{k:'Tercero',v:'Empaque'},{k:'Menciones positivas',v:'Precisión del rastreo'}]},
        {t:'Historial de encuestas',items:[{k:'2026-07',v:'—— respuestas'},{k:'2026-06',v:'—— respuestas'},{k:'2026-05',v:'—— respuestas'},{k:'Retención',v:'24 meses'}]}],
      note:'Una encuesta se activa solo cuando sus versiones en inglés, español y chino simplificado están completas.'
    },
    complaints: {
      title:'Gestión de quejas', sub:'Quejas por severidad con plazos de respuesta, causa raíz y aprobación de cierre.',
      stats:[{k:'Quejas abiertas',v:'——',d:'Referencia'},{k:'Severidad alta',v:'——',d:'Requiere acción'},{k:'Fuera de plazo',v:'——',d:'Requiere acción'},{k:'Cerradas (mes)',v:'——',d:'Referencia'}],
      filters:['Todas','Severidad alta','Media','Baja','Fuera de plazo','En espera de cierre'],
      list:{t:'Quejas',exp:true,cols:['Queja','Cliente','Envío','Tipo','Severidad','Equipo','Plazo','Causa raíz','Estado'],rows:[
        {c:['CP-2210','Distribuidora Caribe','TR3-884120','Retraso reiterado','Alta','Operaciones','2026-07-28','Capacidad de ruta'],st:'bad',pill:'Abierta'},
        {c:['CP-2206','Retail Miami LLC','TR3-883712','Daño por empaque','Media','Almacén','2026-07-29','En análisis'],st:'warn',pill:'En proceso'},
        {c:['CP-2201','个人客户','TR3-883540','Entrega fallida','Alta','Despacho','2026-07-27','Datos de dirección'],st:'bad',pill:'Fuera de plazo'},
        {c:['CP-2195','Importadora RD','TR3-883940','Comunicación aduanal','Baja','Soporte','2026-08-01','Brecha de proceso'],st:'info',pill:'En espera de cierre'},
        {c:['CP-2188','Almacén Bayamón','TR3-883411','Error de facturación','Media','Finanzas','2026-07-25','Tarifa aplicada'],st:'ok',pill:'Cerrada'}]},
      panels:[{t:'Historial de comunicación · CP-2210',items:[{k:'2026-07-24',v:'Queja recibida · correo'},{k:'2026-07-24',v:'Acuse en 2 h'},{k:'2026-07-25',v:'Revisión de ruta completada'},{k:'2026-07-26',v:'Nuevo compromiso comunicado'},{k:'Pendiente',v:'Acción correctiva'}]},
        {t:'Resolución y cierre',items:[{k:'Resolución',v:'Ruta reforzada · crédito aplicado'},{k:'Acción correctiva',v:'CAPA-441'},{k:'Aprobación de cierre',v:'Gerente de operaciones'},{k:'Confirmación del cliente',v:'Pendiente'},{k:'Reclamo relacionado',v:'CLM-1042'}]}],
      steps:{t:'Flujo de la queja',items:['Recibida','Acusada','Investigada','Resuelta','Cerrada con aprobación'],action:'Avanzar queja',ok:'Queja avanzada y registrada en la auditoría.'},
      note:'Una queja se cierra solo con resolución registrada y aprobación de cierre del responsable.'
    },
    rca: {
      title:'Análisis de causa raíz · CP-2210', sub:'Análisis estructurado con factores contribuyentes, causa raíz y verificación de efectividad.',
      panels:[{t:'Planteamiento del problema',items:[{k:'Incidente',v:'CP-2210 · retraso reiterado'},{k:'Mercado',v:'Puerto Rico'},{k:'Ocurrencias',v:'2 en 30 días'},{k:'Impacto al cliente',v:'Ventana comprometida incumplida'},{k:'Responsable',v:'J. Rivas'}]},
        {t:'Causa raíz',items:[{k:'Causa raíz',v:'Capacidad de ruta en la tarde por debajo de la demanda'},{k:'Proceso responsable',v:'Planificación de capacidad'},{k:'Detección',v:'Alerta de la torre de control'},{k:'Verificada por',v:'Gerente de operaciones'},{k:'Fecha objetivo',v:'2026-08-15'}]}],
      timeline:{t:'Cronología',items:[{t:'Primer retraso',d:'2026-07-08 · ruta sobre las paradas planificadas'},{t:'Segundo retraso',d:'2026-07-24 · misma zona, tarde'},{t:'Queja recibida',d:'2026-07-24'},{t:'Análisis iniciado',d:'2026-07-25'},{t:'Causa raíz identificada',d:'2026-07-26'}]},
      factors:{t:'Factores contribuyentes',cols:['Factor','Tipo','Evidencia','Peso','Acción'],rows:[
        {c:['Brecha de capacidad en la tarde','Proceso','Reporte de planificación','Alto','CAPA-441'],st:'bad',pill:'Confirmado'},
        {c:['Capacidad de socio no reservada','Proceso','Historial de reservas','Medio','CAPA-441'],st:'warn',pill:'Confirmado'},
        {c:['Restricciones de acceso','Externo','Notas del conductor','Bajo','Actualizar instrucciones'],st:'info',pill:'Contribuyente'},
        {c:['Capacitación del conductor','Personas','Registros de capacitación','Bajo','Sin acción'],st:'neutral',pill:'Descartado'}]},
      form:{t:'Notas del análisis',fields:[{l:'Planteamiento del problema',ph:'Qué ocurrió, dónde y con qué frecuencia',span:2},{l:'Causa raíz',ph:'La condición que, al eliminarse, evita la recurrencia',span:2},{l:'Verificación de efectividad',ph:'Cómo y cuándo se verificará la solución',span:2}],submit:'Guardar análisis',ok:'Análisis guardado y vinculado a la acción correctiva.'},
      note:'Los análisis se centran en procesos, no en personas; los factores de personas requieren revisión de recursos humanos antes de registrarse.'
    },
    capa: {
      title:'Acciones correctivas y preventivas', sub:'Acciones con responsable, evidencia, aprobación y revisión de efectividad.',
      stats:[{k:'Acciones abiertas',v:'——',d:'Referencia'},{k:'Vencen en 15 días',v:'——',d:'Referencia'},{k:'En espera de aprobación',v:'——',d:'Referencia'},{k:'Efectividad pendiente',v:'——',d:'Referencia'}],
      filters:['Todas','Correctivas','Preventivas','Vencidas','En espera de aprobación','Cerradas'],
      list:{t:'Acciones',exp:true,cols:['Acción','Origen','Tipo','Responsable','Prioridad','Vencimiento','Evidencia','Aprobación','Efectividad','Estado'],rows:[
        {c:['CAPA-441','CP-2210 · queja','Correctiva','J. Rivas','Alta','2026-08-15','Plan de capacidad','Pendiente','Pendiente'],st:'warn',pill:'En proceso'},
        {c:['CAPA-438','CP-2201 · queja','Correctiva','J. Rivas','Alta','2026-08-05','Validación de dirección','Aprobada','Pendiente'],st:'warn',pill:'En proceso'},
        {c:['CAPA-433','Reclamo CLM-1035','Preventiva','C. Méndez','Media','2026-08-20','Estándar de empaque','Aprobada','Pendiente'],st:'info',pill:'En proceso'},
        {c:['CAPA-427','Revisión de cumplimiento','Preventiva','C. Herrera','Media','2026-07-31','Lista de documentos','Aprobada','Verificada'],st:'ok',pill:'Cerrada'},
        {c:['CAPA-419','Hallazgo de auditoría','Correctiva','A. Peralta','Baja','2026-07-20','Límites de aprobación','Aprobada','No efectiva'],st:'bad',pill:'Reabierta'}]},
      form:{t:'Nueva acción',fields:[{l:'Origen',ph:'Queja, reclamo, auditoría, análisis…',span:1},{l:'Tipo',ph:'Correctiva o preventiva',span:1},{l:'Responsable',ph:'Miembro del equipo a cargo',span:1},{l:'Fecha de vencimiento',ph:'AAAA-MM-DD',span:1},{l:'Descripción de la acción',ph:'Qué cambiará y cómo',span:2},{l:'Criterio de efectividad',ph:'Cómo se medirá la efectividad',span:2}],submit:'Crear acción',ok:'Acción creada y asignada a su responsable.'},
      panels:[{t:'Revisión de efectividad',items:[{k:'CAPA-441',v:'Revisar a los 30 días'},{k:'CAPA-438',v:'Revisar a los 30 días'},{k:'CAPA-427',v:'Verificada como efectiva'},{k:'CAPA-419',v:'No efectiva · reabierta'},{k:'Revisor',v:'Responsable de calidad'}]}],
      steps:{t:'Flujo de la acción',items:['Creada','En proceso','Evidencia adjunta','Aprobada','Efectividad verificada'],action:'Avanzar acción',ok:'Acción avanzada y registrada en la auditoría.'},
      note:'Una acción se cierra solo después de verificar su efectividad; si no es efectiva, la acción se reabre.'
    }
  };
})();
