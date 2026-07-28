// Cuentas empresariales, contratos y SLA (91–95) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.ent = {
    shell: { portal:'Empresas y contratos', account:'TR3SLOG · Administración comercial', signout:'Cerrar sesión', searchPh:'Buscar cuenta, contrato, SLA o aprobación',
      demo:'Cifras de referencia', section:{accounts:'Cuentas empresariales',agreements:'Acuerdos y aprobaciones'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error'},
      roles:{super:'Superadministrador',exec:'Dirección ejecutiva',finance:'Gerente de finanzas',ops:'Gerente de operaciones',support:'Agente de soporte',compliance:'Revisor de cumplimiento',partner:'Socio'} },
    nav: { eacc:'Cuentas empresariales', edet:'Detalle de cuenta', contracts:'Contratos', sla:'Acuerdos de nivel de servicio', approvals:'Flujos de aprobación' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste los filtros o el período para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Los datos empresariales y contractuales están limitados a roles autorizados. Solicite acceso a un administrador de la organización.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial de auditoría', auditNote:'Los registros de auditoría son inmutables y no pueden ser editados por administradores.',
      restricted:'Restringido a roles autorizados' },
    eacc: {
      title:'Cuentas empresariales', sub:'Cartera de contratos, volumen y desempeño de servicio por cliente empresarial.',
      stats:[{k:'Clientes empresariales',v:'——',d:'Referencia'},{k:'Contratos activos',v:'——',d:'Referencia'},{k:'Volumen de envíos (mes)',v:'——',d:'Referencia'},{k:'Ingresos del mes',v:'$ ——',d:'Referencia'},{k:'Reclamos abiertos',v:'——',d:'Referencia'},{k:'Facturas pendientes',v:'$ ——',d:'Referencia'}],
      filters:['Todas','Renovación en 90 días','Salud en riesgo','Facturas vencidas','Con reclamos abiertos'],
      list:{t:'Cuentas',exp:true,cols:['Cuenta','Contrato','Volumen (mes)','Ingresos','Entrega a tiempo','Reclamos abiertos','Pendiente','Ejecutivo de cuenta','Renovación','Salud'],rows:[
        {c:['Distribuidora Caribe','CT-2041 · Consolidado','——','$ ——','—— %','2','$ ——','J. Rivas','2026-12-31'],st:'warn',pill:'En observación'},
        {c:['Retail Miami LLC','CT-2033 · Paquetería + almacenaje','——','$ ——','—— %','0','$ ——','J. Rivas','2027-03-15'],st:'ok',pill:'Saludable'},
        {c:['Importadora RD','CT-2028 · Consolidado','——','$ ——','—— %','1','$ ——','L. Duarte','2026-09-30'],st:'ok',pill:'Saludable'},
        {c:['Textiles Santiago','CT-2019 · Carga completa','——','$ ——','—— %','1','$ ——','L. Duarte','2026-08-31'],st:'bad',pill:'En riesgo'},
        {c:['Almacén Bayamón','CT-2011 · Paquetería','——','$ ——','—— %','0','$ ——','J. Rivas','2027-01-31'],st:'ok',pill:'Saludable'}]},
      note:'La salud de la cuenta combina puntualidad, reclamos y comportamiento de pago; cada componente se muestra por separado en el detalle de la cuenta.'
    },
    edet: {
      title:'Distribuidora Caribe · CT-2041', sub:'Perfil de la empresa, servicios contratados, condiciones de crédito e historial de servicio.',
      panels:[{t:'Perfil de la empresa',items:[{k:'Razón social',v:'Distribuidora Caribe SRL'},{k:'Identificación fiscal',v:'Registrada'},{k:'País',v:'República Dominicana'},{k:'Industria',v:'Distribución mayorista'},{k:'Ejecutivo de cuenta',v:'J. Rivas'},{k:'Cliente desde',v:'2024-05-02'}]},
        {t:'Facturación y crédito',items:[{k:'Contacto de facturación',v:'billing@placeholder.com'},{k:'Condiciones de pago',v:'30 días'},{k:'Límite de crédito',v:'$ ——'},{k:'Crédito utilizado',v:'$ ——'},{k:'Ciclo de facturación',v:'Mensual'},{k:'Moneda',v:'USD'}]},
        {t:'Riesgo y cumplimiento',items:[{k:'Verificación',v:'En revisión'},{k:'Estado de riesgo',v:'2 revisiones abiertas'},{k:'Artículos restringidos',v:'Requiere aprobación'},{k:'Documentos en expediente',v:'4 de 5'},{k:'Última revisión',v:'2026-07-23'}]}],
      services:{t:'Servicios contratados y tarifas especiales',exp:true,cols:['Servicio','Mercados','Tarifa acordada','Compromiso de tránsito','Compromiso de volumen','Estado'],rows:[
        {c:['Internacional consolidado','US → DO','Zona C · acordada','7–10 días','—— por mes'],st:'ok',pill:'Activo'},
        {c:['Paquetería nacional','DO','Zona C · acordada','2–3 días','—— por mes'],st:'ok',pill:'Activo'},
        {c:['Almacenaje','US · Miami','Acordada','—','—— tarimas'],st:'warn',pill:'Pendiente de firma'}]},
      users:{t:'Usuarios autorizados y ubicaciones',cols:['Nombre o ubicación','Tipo','Rol o uso','Contacto','Estado'],rows:[
        {c:['M. Batista','Usuario','Admin de cuenta','Registrado'],st:'ok',pill:'Activo'},
        {c:['P. Almonte','Usuario','Creación de envíos','Registrado'],st:'ok',pill:'Activo'},
        {c:['R. Cabrera','Usuario','Solo facturación','Registrado'],st:'warn',pill:'Invitación pendiente'},
        {c:['Santo Domingo · almacén','Ubicación','Entrega','Registrada'],st:'ok',pill:'Activa'},
        {c:['Santiago · tienda','Ubicación','Entrega','Registrada'],st:'ok',pill:'Activa'}]},
      docs:{t:'Documentos e historial de servicio',cols:['Documento o evento','Tipo','Fecha','Responsable','Estado'],rows:[
        {c:['Contrato firmado CT-2041','Documento','2024-05-02','Comercial'],st:'ok',pill:'En expediente'},
        {c:['Registro fiscal','Documento','—','Cumplimiento'],st:'bad',pill:'Faltante'},
        {c:['Adenda de tarifas · 2026','Documento','2026-01-15','Comercial'],st:'ok',pill:'En expediente'},
        {c:['Reclamo CLM-1042 abierto','Evento','2026-07-22','Soporte'],st:'warn',pill:'En revisión'}]},
      note:'Los datos empresariales están separados por cuenta: cada usuario solo ve los envíos y facturas de su propia organización.'
    },
    contracts: {
      title:'Gestión de contratos', sub:'Contratos de clientes y socios con términos de renovación, aprobaciones e historial de versiones.',
      stats:[{k:'Contratos activos',v:'——',d:'Referencia'},{k:'Vencen en 90 días',v:'——',d:'Referencia'},{k:'Pendientes de aprobación',v:'——',d:'Referencia'},{k:'Adendas (año)',v:'——',d:'Referencia'}],
      filters:['Todos','Cliente','Socio','Transportista','Por vencer','Pendientes de aprobación'],
      list:{t:'Contratos',exp:true,cols:['Contrato','Tipo','Contraparte','Inicio','Vence','Renovación','Acuerdo tarifario','Límite de responsabilidad','Versión','Estado'],rows:[
        {c:['CT-2041','Cliente','Distribuidora Caribe','2024-05-02','2026-12-31','Automática · 12 meses','Zona C · acordada','$ ——','v3'],st:'ok',pill:'Activo'},
        {c:['CT-2033','Cliente','Retail Miami LLC','2025-03-15','2027-03-15','Manual','Zona A · acordada','$ ——','v2'],st:'ok',pill:'Activo'},
        {c:['CT-2019','Cliente','Textiles Santiago','2024-08-31','2026-08-31','Manual','Zona C · acordada','$ ——','v4'],st:'warn',pill:'Renovación próxima'},
        {c:['PT-3007','Transportista','Caribe Freight Lines','2025-06-01','2026-11-30','Automática · 12 meses','Por licitación','$ ——','v2'],st:'ok',pill:'Activo'},
        {c:['PT-3012','Socio','Última Milla PR','2026-02-01','2027-02-01','Manual','Por parada · acordada','$ ——','v1'],st:'info',pill:'Pendiente de aprobación'}]},
      form:{t:'Datos del contrato',fields:[{l:'Tipo de contrato',ph:'Cliente, socio o transportista',span:1},{l:'Contraparte',ph:'Nombre de la empresa',span:1},{l:'Fecha de inicio',ph:'AAAA-MM-DD',span:1},{l:'Fecha de vencimiento',ph:'AAAA-MM-DD',span:1},{l:'Términos de renovación',ph:'Automática 12 meses, manual…',span:1},{l:'Límite de responsabilidad',ph:'$ ——',span:1},{l:'Compromisos de servicio',ph:'Tiempos de tránsito, volúmenes, disponibilidad…',span:2}],submit:'Guardar versión',ok:'Versión del contrato guardada como borrador pendiente de aprobación.'},
      steps:{t:'Flujo de aprobación',items:['Borrador','Revisión comercial','Revisión legal','Aprobación ejecutiva','Firmado'],action:'Avanzar aprobación',ok:'Etapa de aprobación avanzada y registrada en la auditoría.'},
      hist:{t:'Historial de versiones',cols:['Versión','Fecha','Cambio','Editor','Aprobado por'],rows:[
        {c:['v3','2026-01-15','Adenda de tarifas · Zona C','Comercial','Dirección']},
        {c:['v2','2025-05-02','Renovación · 12 meses','Comercial','Dirección']},
        {c:['v1','2024-05-02','Contrato original','Comercial','Dirección']}]},
      note:'Cada cambio contractual se audita con valor anterior y nuevo; los recordatorios de renovación se envían 90, 60 y 30 días antes del vencimiento.'
    },
    sla: {
      title:'Gestión de acuerdos de nivel de servicio', sub:'Compromisos, reglas de medición y créditos por cliente, con flujo de aprobación.',
      filters:['Todos','SLA estándar','Específico por cliente','Pendiente de aprobación'],
      list:{t:'Compromisos',exp:true,cols:['Compromiso','Servicio','Objetivo','Medición','Excepciones','Crédito o penalidad','Vigente desde','Estado'],rows:[
        {c:['Tiempo de entrega · nacional','Paquetería nacional','2–3 días hábiles','—— % de envíos','Clima · aduanas','5 % de crédito','2026-01-01'],st:'ok',pill:'Activo'},
        {c:['Tiempo de entrega · consolidado','Consolidado','7–10 días hábiles','—— % de envíos','Retención aduanal','5 % de crédito','2026-01-01'],st:'ok',pill:'Activo'},
        {c:['Ventana de recolección','Todos los servicios','Mismo día si se agenda antes de 16:00','—— % de recolecciones','Restricciones de acceso','3 % de crédito','2026-01-01'],st:'ok',pill:'Activo'},
        {c:['Disponibilidad del servicio','Plataforma','—— % mensual','Monitoreo','Mantenimiento planificado','Crédito de servicio','2026-01-01'],st:'ok',pill:'Activo'},
        {c:['Tiempo de entrega · Distribuidora Caribe','Consolidado','7 días hábiles','—— % de envíos','Retención aduanal','7 % de crédito','2026-08-01'],st:'info',pill:'Pendiente de aprobación'}]},
      toggles:{t:'Reglas de medición',items:[
        {k:'Excluir retenciones aduanales del tiempo de tránsito',on:true},{k:'Excluir entregas fallidas por causa del destinatario',on:true},
        {k:'Excluir eventos de fuerza mayor declarados',on:true},{k:'Medir en días hábiles',on:true},
        {k:'Aplicar créditos automáticamente al aprobarse',on:false}]},
      panels:[{t:'Excepciones y penalidades',items:[{k:'Retención aduanal',v:'Excluida de la medición'},{k:'Destinatario ausente',v:'Excluida · requiere evidencia'},{k:'Fuerza mayor',v:'Excluida · evento declarado'},{k:'Bajo objetivo',v:'Crédito en la siguiente factura'},{k:'Incumplimiento reiterado',v:'Revisión ejecutiva'}]},
        {t:'Desempeño actual',items:[{k:'Puntualidad nacional',v:'—— %'},{k:'Puntualidad consolidado',v:'—— %'},{k:'Puntualidad de recolección',v:'—— %'},{k:'Créditos emitidos (mes)',v:'$ ——'}]}],
      steps:{t:'Flujo de aprobación',items:['Borrador','Revisión de operaciones','Revisión de finanzas','Aprobación ejecutiva','Activo'],action:'Avanzar aprobación',ok:'Etapa del SLA avanzada y registrada en la auditoría.'},
      note:'Los créditos nunca se aplican automáticamente: finanzas aprueba cada crédito antes de que aparezca en una factura.'
    },
    approvals: {
      title:'Flujos de aprobación empresarial', sub:'Qué acciones requieren aprobación, en qué nivel y con qué escalamiento.',
      stats:[{k:'Aprobaciones pendientes',v:'——',d:'Referencia'},{k:'En espera de dirección',v:'——',d:'Referencia'},{k:'Vencidas',v:'——',d:'Fuera de plazo'},{k:'Aprobadas (mes)',v:'——',d:'Referencia'}],
      filters:['Todas','Envíos','Alto valor','Internacionales','Pagos','Reembolsos','Reclamos','Acceso de usuarios'],
      list:{t:'Aprobaciones pendientes',exp:true,cols:['Solicitud','Tipo','Solicitada por','Cuenta','Valor','Nivel requerido','Solicitud','Vencimiento','Estado'],rows:[
        {c:['AP-8120','Envío de alto valor','P. Almonte','Distribuidora Caribe','$ ——','Gerente de operaciones','2026-07-26','2026-07-28'],st:'warn',pill:'En espera de revisión'},
        {c:['AP-8118','Envío internacional','M. Batista','Distribuidora Caribe','$ ——','Revisor de cumplimiento','2026-07-26','2026-07-29'],st:'warn',pill:'En espera de revisión'},
        {c:['AP-8115','Reembolso','A. Peralta','Textiles Santiago','$ ——','Gerente de finanzas','2026-07-25','2026-07-28'],st:'info',pill:'En revisión'},
        {c:['AP-8109','Compensación de reclamo','M. Solano','Retail Miami LLC','$ ——','Dirección ejecutiva','2026-07-24','2026-07-27'],st:'bad',pill:'Vencida'},
        {c:['AP-8104','Acceso de usuario','R. Cabrera','Distribuidora Caribe','—','Admin de cuenta','2026-07-23','2026-07-26'],st:'ok',pill:'Aprobada'}]},
      panels:[{t:'Niveles de aprobación',items:[{k:'Envío · estándar',v:'Sin aprobación'},{k:'Envío · alto valor',v:'Gerente de operaciones'},{k:'Envío · internacional',v:'Revisor de cumplimiento'},{k:'Pago o reembolso',v:'Gerente de finanzas'},{k:'Compensación de reclamo',v:'Dirección ejecutiva'},{k:'Acceso de usuario',v:'Admin de cuenta'}]},
        {t:'Reglas de escalamiento',items:[{k:'Sin respuesta en 24 h',v:'Notificar al siguiente nivel'},{k:'Sin respuesta en 48 h',v:'Escalar a dirección'},{k:'Rechazo',v:'Devolver al solicitante con motivo'},{k:'Aprobaciones vencidas',v:'Resumen diario'}]}],
      steps:{t:'Flujo de aprobación · AP-8120',items:['Solicitada','Revisada','Aprobada','Ejecutada','Registrada'],action:'Avanzar aprobación',ok:'Aprobación avanzada y registrada en la auditoría.'},
      hist:{t:'Historial de aprobaciones',cols:['Fecha','Solicitud','Decisión','Decidida por','Nota'],rows:[
        {c:['2026-07-26 11:04','AP-8104','Aprobada','M. Batista','Acceso solo de facturación']},
        {c:['2026-07-25 16:20','AP-8098','Rechazada','A. Peralta','Documentación insuficiente']},
        {c:['2026-07-24 09:35','AP-8091','Aprobada','Dirección','Compensación dentro de política']}]},
      note:'Las aprobaciones y rechazos son inmutables: una decisión puede sustituirse con una nueva solicitud, nunca editarse.'
    }
  };
})();
