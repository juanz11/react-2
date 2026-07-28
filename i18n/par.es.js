// Socios, transportistas y liquidaciones (96–102) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.par = {
    shell: { portal:'Socios y transportistas', account:'TR3SLOG · Administración de red', signout:'Cerrar sesión', searchPh:'Buscar transportista, socio, licitación o liquidación',
      demo:'Cifras de referencia', section:{network:'Red de socios',ops:'Asignación y liquidación'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error'},
      roles:{super:'Superadministrador',exec:'Dirección ejecutiva',finance:'Gerente de finanzas',ops:'Gerente de operaciones',support:'Agente de soporte',compliance:'Revisor de cumplimiento',partner:'Socio'} },
    nav: { pdash:'Portal del socio', dir:'Directorio de transportistas', onboard:'Incorporación de socios', capacity:'Gestión de capacidad', tender:'Asignación y licitación', perf:'Desempeño de socios', settle:'Pagos y liquidaciones' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste los filtros o el período para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Los datos de red y liquidación están limitados a roles autorizados. Solicite acceso a un administrador de la organización.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial de auditoría', auditNote:'Los registros de auditoría son inmutables y no pueden ser editados por administradores.',
      restricted:'Restringido a roles autorizados' },
    pdash: {
      title:'Portal del socio · Última Milla PR', sub:'Lo que ve el socio: trabajo asignado, documentos y pagos únicamente de su propia operación.',
      stats:[{k:'Envíos asignados',v:'——',d:'Hoy'},{k:'Rutas activas',v:'——',d:'Hoy'},{k:'Recolecciones pendientes',v:'——',d:'Hoy'},{k:'Entregas completadas',v:'——',d:'Ayer'},{k:'Incidentes abiertos',v:'——',d:'Requiere acción'},{k:'Pagos por cobrar',v:'$ ——',d:'Referencia'}],
      work:{t:'Trabajo asignado',cols:['Referencia','Tipo','Mercado','Paradas','Ventana','Estado'],rows:[
        {c:['RT-4412','Ruta de entrega','San Juan, PR','18','08:00 – 14:00'],st:'info',pill:'En progreso'},
        {c:['RT-4415','Ruta de entrega','Bayamón, PR','12','09:00 – 15:00'],st:'ok',pill:'Asignada'},
        {c:['PU-2208','Recolección','San Juan, PR','3','10:00 – 12:00'],st:'warn',pill:'Pendiente de confirmar'},
        {c:['RT-4408','Ruta de entrega','San Juan, PR','21','—'],st:'ok',pill:'Completada'}]},
      docs:{t:'Documentos requeridos',cols:['Documento','Vence','Responsable','Estado'],rows:[
        {c:['Seguro comercial','2026-11-30','Socio'],st:'ok',pill:'Vigente'},
        {c:['Licencia de operación','2026-09-15','Socio'],st:'warn',pill:'Por vencer'},
        {c:['Registro de vehículos · 3 unidades','2027-01-20','Socio'],st:'ok',pill:'Vigente'},
        {c:['Certificaciones de conductores','—','Socio'],st:'bad',pill:'1 faltante'}]},
      panels:[{t:'Resumen de desempeño',items:[{k:'Entrega a tiempo',v:'—— %'},{k:'Recolección a tiempo',v:'—— %'},{k:'Entregas fallidas',v:'——'},{k:'Cumplimiento documental',v:'—— %'},{k:'Incidentes abiertos',v:'——'}]}],
      note:'Los socios acceden solo a sus asignaciones, documentos y liquidaciones; los datos de contacto del cliente se limitan a lo necesario para entregar.'
    },
    dir: {
      title:'Directorio de socios y transportistas', sub:'Red por área de servicio, modo de transporte, capacidad y estado de cumplimiento.',
      filters:['Todos','Activos','Suspendidos','Aéreo','Marítimo','Terrestre','Última milla'],
      list:{t:'Transportistas y socios',exp:true,cols:['Transportista','Tipo','Áreas de servicio','Modos','Capacidad','Certificaciones','Seguro','Cumplimiento','Contrato','Estado'],rows:[
        {c:['Caribe Freight Lines','Transportista','US · PR · DO','Marítimo · Terrestre','—— TEU / semana','Vigentes','Vigente','Aprobado','PT-3007'],st:'ok',pill:'Activo'},
        {c:['Última Milla PR','Socio','PR','Última milla','—— paradas / día','Vigentes','Vigente','Aprobado','PT-3012'],st:'ok',pill:'Activo'},
        {c:['Antillas Air Cargo','Transportista','US · PR · DO','Aéreo','—— kg / día','Vigentes','Vigente','Revisión pendiente','PT-3004'],st:'warn',pill:'Revisión pendiente'},
        {c:['Rutas del Este','Socio','DO','Terrestre · Última milla','—— paradas / día','Faltantes','Vigente','Información adicional requerida','—'],st:'warn',pill:'En incorporación'},
        {c:['TransSur Express','Transportista','DO','Terrestre','—— tarimas / día','Vencidas','Vencido','Rechazado','—'],st:'bad',pill:'Suspendido'}]},
      panels:[{t:'Información de contacto',items:[{k:'Caribe Freight Lines',v:'Operaciones · registrado'},{k:'Última Milla PR',v:'Operaciones · registrado'},{k:'Antillas Air Cargo',v:'Operaciones · registrado'},{k:'Contacto de escalamiento',v:'Según contrato'}]}],
      note:'Un transportista suspendido no puede recibir licitaciones ni asignaciones hasta que cumplimiento apruebe su reactivación.'
    },
    onboard: {
      title:'Incorporación de socio · Rutas del Este', sub:'Registro, revisión de cumplimiento y activación, con evidencia documental en cada etapa.',
      steps:{t:'Flujo de incorporación',items:['Registro','Documentos recibidos','Revisión de cumplimiento','Revisión de contrato','Activado'],action:'Avanzar etapa',ok:'Etapa avanzada y registrada en la auditoría.'},
      form:{t:'Registro de la empresa',fields:[{l:'Razón social',ph:'Nombre legal de la empresa',span:1},{l:'Identificación fiscal',ph:'Número de registro',span:1},{l:'Datos de propiedad',ph:'Representante legal y accionistas',span:2},{l:'Mercados de operación',ph:'República Dominicana',span:1},{l:'Modos de transporte',ph:'Terrestre, última milla…',span:1},{l:'Información bancaria',ph:'Cuenta para liquidaciones · se verifica por separado',span:2}],submit:'Guardar registro',ok:'Registro guardado. Se requiere revisión de cumplimiento antes de activar.'},
      docs:{t:'Documentos y flota',exp:true,cols:['Elemento','Tipo','Referencia','Vence','Revisor','Estado'],rows:[
        {c:['Acta constitutiva','Documento','—','—','Cumplimiento'],st:'ok',pill:'Recibido'},
        {c:['Seguro comercial','Documento','—','2027-02-28','Cumplimiento'],st:'ok',pill:'Recibido'},
        {c:['Licencia de operación','Documento','—','—','Cumplimiento'],st:'bad',pill:'Faltante'},
        {c:['Van · 2 unidades','Vehículo','Registradas','2027-05-10','Operaciones'],st:'ok',pill:'Verificado'},
        {c:['Camión · 1 unidad','Vehículo','Registrado','2026-12-01','Operaciones'],st:'warn',pill:'Inspección pendiente'},
        {c:['Conductores · 4','Conductor','Registrados','—','Cumplimiento'],st:'warn',pill:'2 certificaciones pendientes'}]},
      panels:[{t:'Estado de activación',items:[{k:'Aprobación de cumplimiento',v:'Pendiente'},{k:'Contrato',v:'Borrador PT-3018'},{k:'Verificación bancaria',v:'Pendiente'},{k:'Activación',v:'Bloqueada hasta completar aprobaciones'},{k:'Revisor asignado',v:'C. Herrera'}]}],
      note:'Un socio no puede activarse mientras falte un documento requerido o quede una aprobación pendiente.'
    },
    capacity: {
      title:'Gestión de capacidad de socios', sub:'Capacidad declarada, reservas y fechas sin servicio por socio.',
      stats:[{k:'Vehículos disponibles',v:'——',d:'Red · hoy'},{k:'Conductores disponibles',v:'——',d:'Red · hoy'},{k:'Capacidad diaria de paradas',v:'——',d:'Referencia'},{k:'Capacidad reservada',v:'—— %',d:'Referencia'}],
      filters:['Todas','Hoy','Esta semana','Próxima semana','Fechas sin servicio'],
      list:{t:'Capacidad declarada',exp:true,cols:['Socio','Áreas de servicio','Vehículos','Conductores','Paradas / día','Peso / día','Volumen / día','Reservado','Estado'],rows:[
        {c:['Última Milla PR','San Juan · Bayamón','3','4','——','—— lbs','—— ft³','—— %'],st:'ok',pill:'Disponible'},
        {c:['Caribe Freight Lines','US → PR · DO','—','—','—','—— lbs','—— TEU','—— %'],st:'warn',pill:'Cerca del límite'},
        {c:['Antillas Air Cargo','US → PR · DO','—','—','—','—— kg','—','—— %'],st:'ok',pill:'Disponible'},
        {c:['Rutas del Este','Santiago','2','4','——','—— lbs','—— ft³','—'],st:'neutral',pill:'No activado'}]},
      reservations:{t:'Reservas y fechas sin servicio',cols:['Socio','Tipo','Período','Motivo o referencia','Estado'],rows:[
        {c:['Última Milla PR','Reserva','2026-07-28 → 07-31','Volumen pico · Distribuidora Caribe'],st:'ok',pill:'Confirmada'},
        {c:['Caribe Freight Lines','Reserva','2026-08-03 → 08-07','Consolidación CN-0421'],st:'info',pill:'Solicitada'},
        {c:['Última Milla PR','Sin servicio','2026-08-15','Feriado local'],st:'warn',pill:'Sin servicio'},
        {c:['Antillas Air Cargo','Sin servicio','2026-08-20 → 08-21','Mantenimiento de flota'],st:'warn',pill:'Sin servicio'}]},
      note:'La capacidad la declara cada socio y la verifica operaciones; las reservas reducen la capacidad disponible de inmediato.'
    },
    tender: {
      title:'Asignación y licitación de transportistas', sub:'Transportistas elegibles con capacidad, tarifa y tiempo de tránsito, y una decisión explícita.',
      stats:[{k:'Licitaciones abiertas',v:'——',d:'Referencia'},{k:'En espera de respuesta',v:'——',d:'Referencia'},{k:'Aceptadas (hoy)',v:'——',d:'Referencia'},{k:'Vencen en 2 h',v:'——',d:'Requiere acción'}],
      filters:['Todas','Rutas','Consolidaciones','Internacionales','En espera de respuesta','Rechazadas'],
      eligible:{t:'Licitación · ruta RT-4419 · San Juan',exp:true,cols:['Transportista','Capacidad','Tarifa','Tránsito estimado','Desempeño','Plazo de asignación','Rol','Estado'],rows:[
        {c:['Última Milla PR','Disponible','$ ——','Mismo día','—— % a tiempo','2026-07-27 18:00','Principal'],st:'ok',pill:'Licitación enviada'},
        {c:['Rutas del Este','No activado','—','—','—','—','—'],st:'neutral',pill:'No elegible'},
        {c:['Caribe Freight Lines','Cerca del límite','$ ——','Día siguiente','—— % a tiempo','2026-07-27 18:00','Respaldo'],st:'info',pill:'En espera'},
        {c:['TransSur Express','—','—','—','—','—','—'],st:'bad',pill:'Suspendido'}]},
      panels:[{t:'Por qué esta recomendación',items:[{k:'Capacidad',v:'Único transportista con capacidad confirmada el mismo día'},{k:'Tarifa',v:'Dentro de la tarifa acordada para la zona'},{k:'Tiempo de tránsito',v:'Cumple el SLA del cliente'},{k:'Desempeño',v:'Puntualidad sobre el objetivo'},{k:'Cumplimiento',v:'Documentos vigentes'}]},
        {t:'Decisión',items:[{k:'Transportista recomendado',v:'Última Milla PR'},{k:'Transportista de respaldo',v:'Caribe Freight Lines'},{k:'Plazo',v:'2026-07-27 18:00'},{k:'Anulación manual',v:'Permitida con motivo'},{k:'Decide',v:'Despachador'}]}],
      steps:{t:'Flujo de licitación',items:['Preparada','Enviada','Aceptada','Asignada','Confirmada'],action:'Avanzar licitación',ok:'Licitación avanzada y registrada en la auditoría.'},
      hist:{t:'Historial de asignaciones',cols:['Fecha','Referencia','Transportista','Decisión','Decidida por'],rows:[
        {c:['2026-07-26 17:40','RT-4415','Última Milla PR','Aceptada','Transportista']},
        {c:['2026-07-26 09:12','CN-0421','Caribe Freight Lines','Aceptada','Transportista']},
        {c:['2026-07-25 16:05','RT-4408','Rutas del Este','Rechazada · sin capacidad','Transportista']}]},
      note:'Las asignaciones siempre muestran por qué se recomendó un transportista; el despachador puede anular la recomendación registrando el motivo.'
    },
    perf: {
      title:'Desempeño de socios', sub:'Cada componente se muestra por separado: no hay un puntaje único sin sus partes.',
      filters:['Últimos 30 días','Trimestre','Año','Por mercado'],
      list:{t:'Desempeño por socio',exp:true,cols:['Socio','Recolección a tiempo','Entrega a tiempo','Entregas fallidas','Reclamos','Dañados','Tiempo de respuesta','Documentación','Quejas','Costo vs. acordado','Tendencia'],rows:[
        {c:['Última Milla PR','—— %','—— %','——','1','——','—— h','—— %','——','+—— %'],st:'ok',pill:'Mejorando'},
        {c:['Caribe Freight Lines','—— %','—— %','——','2','——','—— h','—— %','——','+—— %'],st:'warn',pill:'En observación'},
        {c:['Antillas Air Cargo','—— %','—— %','——','0','——','—— h','—— %','——','—— %'],st:'ok',pill:'Estable'},
        {c:['TransSur Express','—— %','—— %','——','3','——','—— h','—— %','——','+—— %'],st:'bad',pill:'En deterioro'}]},
      panels:[{t:'Cómo se mide el desempeño',items:[{k:'Recolección a tiempo',v:'Recolecciones dentro de la ventana acordada'},{k:'Entrega a tiempo',v:'Entregas dentro del tránsito del SLA'},{k:'Entregas fallidas',v:'Intentos sin entrega, con causa registrada'},{k:'Documentación',v:'Prueba de entrega completa y legible'},{k:'Desempeño de costo',v:'Facturado frente a tarifa acordada'}]},
        {t:'Acciones de revisión',items:[{k:'Bajo objetivo 2 períodos',v:'Reunión de revisión de desempeño'},{k:'Bajo objetivo 3 períodos',v:'Plan de acción correctiva'},{k:'Incidente grave',v:'Revisión inmediata de cumplimiento'},{k:'Suspensión',v:'Requiere aprobación ejecutiva'}]}],
      note:'Los datos de desempeño alimentan la licitación, pero nunca suspenden a un socio de forma automática: la suspensión requiere revisión humana.'
    },
    settle: {
      title:'Pagos y liquidaciones de socios', sub:'Servicios completados, ajustes y disputas por período de liquidación.',
      stats:[{k:'Período actual',v:'2026-07-16 → 07-31',d:'Abierto'},{k:'Monto por pagar',v:'$ ——',d:'Referencia'},{k:'Ajustes',v:'$ ——',d:'Referencia'},{k:'Disputas abiertas',v:'——',d:'Requiere revisión'}],
      filters:['Período actual','Período anterior','En espera de aprobación','En disputa','Pagadas'],
      list:{t:'Liquidaciones',exp:true,cols:['Liquidación','Socio','Período','Servicios','Monto bruto','Ajustes','Deducciones','Neto a pagar','Aprobación','Estado'],rows:[
        {c:['ST-5120','Última Milla PR','2026-07-16 → 07-31','—— paradas','$ ——','$ ——','$ ——','$ ——','Pendiente'],st:'warn',pill:'En preparación'},
        {c:['ST-5114','Caribe Freight Lines','2026-07-01 → 07-15','—— envíos','$ ——','$ ——','$ ——','$ ——','Aprobada'],st:'ok',pill:'Pagada'},
        {c:['ST-5111','Antillas Air Cargo','2026-07-01 → 07-15','—— envíos','$ ——','$ ——','$ ——','$ ——','Aprobada'],st:'ok',pill:'Pagada'},
        {c:['ST-5108','Última Milla PR','2026-07-01 → 07-15','—— paradas','$ ——','$ ——','$ ——','$ ——','En espera'],st:'bad',pill:'En disputa'}]},
      panels:[{t:'Ajustes y deducciones',items:[{k:'Entrega fallida sin evidencia',v:'Deducción según contrato'},{k:'Reclamo por daño ST-5108',v:'Retenido hasta la decisión del reclamo'},{k:'Ajuste de combustible',v:'Según índice acordado'},{k:'Bono por volumen',v:'Se aplica al aprobarse'}]},
        {t:'Disputa ST-5108',items:[{k:'Presentada por',v:'Última Milla PR'},{k:'Monto en disputa',v:'$ ——'},{k:'Motivo',v:'Deducción objetada'},{k:'Revisor',v:'A. Peralta'},{k:'Estado',v:'En revisión'}]}],
      steps:{t:'Flujo de liquidación',items:['Servicios recopilados','Ajustes aplicados','Revisión del socio','Aprobación de finanzas','Pagada'],action:'Avanzar liquidación',ok:'Liquidación avanzada y registrada en la auditoría.'},
      note:'Las liquidaciones se pagan solo después de la aprobación de finanzas; cada ajuste lleva documentos de respaldo.'
    }
  };
})();
