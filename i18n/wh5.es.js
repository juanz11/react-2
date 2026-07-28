// Recursos, capacidad, tarifas y reportes (163–170) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.wh5 = {
    shell: { portal:'Almacén · recursos y facturación', account:'TR3SLOG · Gestión de almacenes', signout:'Cerrar sesión', searchPh:'Buscar equipo, empleado, regla, tarifa o reporte',
      demo:'Cifras de referencia', section:{resources:'Recursos y productividad',commercial:'Reglas, tarifas y reportes'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{wmgr:'Gerente de almacén',wsup:'Supervisor de almacén',recv:'Auxiliar de recepción',invctl:'Controlador de inventario',picker:'Preparador',packer:'Empacador',disp:'Despachador',compliance:'Revisor de cumplimiento',finance:'Finanzas',sysadmin:'Administrador del sistema'} },
    nav: { equip:'Equipos', staff:'Personal y turnos', productivity:'Productividad', capacity:'Capacidad y ocupación', rules:'Reglas de almacenamiento', rates:'Tarifas de almacenamiento', billing:'Facturación de almacenamiento', reports:'Reportes de almacén' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste el almacén, el turno o el período para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio de almacén no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Los registros se guardan en el dispositivo y se sincronizan al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Este módulo está limitado a roles autorizados. Solicite acceso al gerente de almacén.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial', auditNote:'Los cambios de tarifas y reglas conservan un historial inmutable.',
      restricted:'Restringido a roles autorizados' },
    equip: {
      title:'Equipos del almacén', sub:'Montacargas, escáneres, impresoras, balanzas y equipos de seguridad con su mantenimiento.',
      stats:[{k:'Equipos en servicio',v:'——',d:'Referencia'},{k:'En mantenimiento',v:'——',d:'Referencia'},{k:'Inspección vencida',v:'——',d:'Requiere acción'},{k:'Fuera de servicio',v:'——',d:'Referencia'}],
      filters:['Todos','Montacargas','Escáneres','Impresoras','Balanzas','Seguridad','Mantenimiento próximo'],
      list:{t:'Equipos',exp:true,cols:['Equipo','Tipo','Asignado a','Ubicación','Última inspección','Próximo mantenimiento','Certificación','Estado'],rows:[
        {c:['FL-02','Montacargas','C. Méndez','Zona C','2026-07-01','2026-08-01','Operador certificado'],st:'ok',pill:'En servicio'},
        {c:['FL-03','Montacargas','—','Taller','2026-06-10','2026-07-25','—'],st:'bad',pill:'En mantenimiento'},
        {c:['SC-04','Escáner','R. Soto','Recepción','2026-07-15','2026-10-15','—'],st:'ok',pill:'En servicio'},
        {c:['SC-02','Escáner','L. Rosario','Inspección','2026-07-15','2026-10-15','—'],st:'ok',pill:'En servicio'},
        {c:['PR-01','Impresora de etiquetas','Recepción','Muelle 1','2026-07-20','2026-09-20','—'],st:'ok',pill:'En servicio'},
        {c:['BL-01','Balanza de piso','Recepción','Muelle 1','2026-05-30','2026-07-30','Calibración vencida'],st:'warn',pill:'Calibración pendiente'},
        {c:['SF-05','Arnés de seguridad','Almacén','Zona C','2026-04-12','2026-07-12','Inspección vencida'],st:'bad',pill:'Fuera de servicio'}]},
      form:{t:'Ficha del equipo',fields:[{l:'Código del equipo',ph:'FL-02',span:1},{l:'Tipo',ph:'Montacargas, escáner, impresora…',span:1},{l:'Asignado a',ph:'Empleado o área',span:1},{l:'Ubicación',ph:'Zona o muelle',span:1},{l:'Última inspección',ph:'AAAA-MM-DD',span:1},{l:'Próximo mantenimiento',ph:'AAAA-MM-DD',span:1},{l:'Notas',ph:'Condición, incidencias, certificación',span:2}],submit:'Guardar equipo',ok:'Ficha guardada con su calendario de mantenimiento.'},
      panels:[{t:'Reglas',items:[{k:'Inspección vencida',v:'El equipo pasa a fuera de servicio'},{k:'Calibración de balanza',v:'No se aceptan pesos hasta calibrar'},{k:'Montacargas',v:'Solo operador certificado'},{k:'Asignación',v:'Se registra por turno'},{k:'Historial',v:'Se conserva por equipo'}]}],
      note:'Un equipo con inspección vencida no puede asignarse; la ficha permanece disponible para consulta histórica.'
    },
    staff: {
      title:'Personal y turnos del almacén', sub:'Asignaciones por zona y función con certificaciones y alertas de cobertura.',
      stats:[{k:'Programados hoy',v:'——',d:'Referencia'},{k:'Presentes',v:'——',d:'Referencia'},{k:'Ausencias',v:'——',d:'Requiere cobertura'},{k:'Horas trabajadas',v:'——',d:'Semana'}],
      filters:['Hoy','Esta semana','Turno A','Turno B','Recepción','Almacenamiento','Picking','Packing','Despacho'],
      list:{t:'Programación',exp:true,cols:['Empleado','Función','Turno','Zona','Certificaciones','Horas','Productividad','Ausencias','Estado'],rows:[
        {c:['C. Méndez','Supervisor','06:00 – 14:00','Todas','Montacargas · artículos restringidos','8','—— / h','0'],st:'ok',pill:'Presente'},
        {c:['R. Soto','Auxiliar de recepción','06:00 – 14:00','REC','Artículos restringidos','8','—— / h','0'],st:'ok',pill:'Presente'},
        {c:['L. Rosario','Controlador de inventario','07:00 – 15:00','B · D','Cadena de frío','8','—— / h','0'],st:'ok',pill:'Presente'},
        {c:['M. Rivas','Empacador','08:00 – 16:00','PCK','—','8','—— / h','0'],st:'ok',pill:'Presente'},
        {c:['J. Peña','Empacador','14:00 – 22:00','PCK','—','8','—— / h','1'],st:'warn',pill:'Cambio de turno solicitado'},
        {c:['A. Duarte','Preparador','14:00 – 22:00','A · B','—','—','—','—'],st:'bad',pill:'Ausente · brecha de cobertura'}]},
      panels:[{t:'Alertas de cobertura',items:[{k:'Turno B · picking',v:'Falta 1 persona'},{k:'Cadena de frío',v:'Solo 1 persona certificada en turno'},{k:'Montacargas',v:'2 operadores certificados disponibles'},{k:'Aprobación',v:'Gerente de almacén'}]},
        {t:'Cambios de turno',items:[{k:'J. Peña → M. Rivas',v:'En espera de aprobación'},{k:'Horas extra',v:'Requieren aprobación sobre el límite'},{k:'Ausencia',v:'Se registra con motivo'},{k:'Cobertura',v:'Reasignar o solicitar apoyo del socio'}]}],
      note:'Las asignaciones respetan las certificaciones: sin certificación de cadena de frío no se puede programar a la zona D.'
    },
    productivity: {
      title:'Productividad del almacén', sub:'Indicadores de volumen y calidad por empleado, turno y zona.',
      stats:[{k:'Recepciones por hora',v:'——',d:'Referencia'},{k:'Unidades almacenadas',v:'——',d:'Referencia'},{k:'Picks por hora',v:'——',d:'Referencia'},{k:'Órdenes empacadas',v:'——',d:'Referencia'},{k:'Errores',v:'——',d:'Referencia'},{k:'Tiempo de procesamiento',v:'—— min',d:'Referencia'}],
      filters:['Hoy','Esta semana','Este mes','Por empleado','Por turno','Por zona'],
      byShift:{t:'Productividad por turno y zona',exp:true,cols:['Turno','Zona','Recepciones / h','Unidades almacenadas','Picks / h','Órdenes empacadas','Errores','Daños','Diferencias','Tiempo de procesamiento'],rows:[
        {c:['A','REC','——','——','—','—','——','——','——','—— min']},
        {c:['A','B · C','—','——','——','—','——','——','——','—— min']},
        {c:['B','PCK','—','—','——','——','——','——','——','—— min']},
        {c:['B','DSP','—','—','—','——','——','——','——','—— min']}]},
      byPerson:{t:'Productividad por empleado',exp:true,cols:['Empleado','Función','Turno','Volumen','Errores','Daños','Diferencias','Tendencia'],rows:[
        {c:['R. Soto','Auxiliar de recepción','A','——','——','——','——','Estable'],st:'ok',pill:'En objetivo'},
        {c:['L. Rosario','Controlador de inventario','A','——','——','——','——','Mejorando'],st:'ok',pill:'En objetivo'},
        {c:['M. Rivas','Empacador','B','——','——','——','——','Estable'],st:'ok',pill:'En objetivo'},
        {c:['J. Peña','Empacador','B','——','——','——','——','En descenso'],st:'warn',pill:'Revisar con supervisor'}]},
      panels:[{t:'Cómo se usan los indicadores',items:[{k:'Propósito',v:'Planificar capacidad y capacitación'},{k:'Métricas individuales',v:'Nunca son el único criterio disciplinario'},{k:'Contexto',v:'Se revisan con el volumen y las condiciones de la zona'},{k:'Revisión',v:'Conversación con el supervisor'},{k:'Errores',v:'Se analizan primero como problema de proceso'}]}],
      note:'La productividad individual se lee junto con la carga y las condiciones; nunca se usa sola como criterio disciplinario.'
    },
    capacity: {
      title:'Capacidad y ocupación', sub:'Ocupación por zona y tipo de mercancía con proyección de saturación.',
      stats:[{k:'Capacidad total',v:'—— tarimas',d:'Referencia'},{k:'Ocupada',v:'—— %',d:'Referencia'},{k:'Disponible',v:'—— tarimas',d:'Referencia'},{k:'Reservada',v:'—— tarimas',d:'Referencia'}],
      filters:['Hub Miami','Hub San Juan','Santo Domingo','Por zona','Por tipo de mercancía'],
      map:{t:'Ocupación por zona · Hub Miami',legend:['Menos de 70 %','70 – 90 %','Más de 90 %'],zones:[
        {code:'A',n:'Estantería A · ligera',pct:72,meta:'—— de —— posiciones'},
        {code:'B',n:'Estantería B · estándar',pct:88,meta:'—— de —— posiciones'},
        {code:'C',n:'Estantería C · pesada',pct:93,meta:'—— de —— posiciones'},
        {code:'D',n:'Cadena de frío D',pct:38,meta:'—— de —— posiciones'},
        {code:'CON',n:'Consolidación',pct:67,meta:'—— de —— posiciones'},
        {code:'RET',n:'Devoluciones',pct:41,meta:'—— de —— posiciones'},
        {code:'HLD',n:'Retención',pct:29,meta:'—— de —— posiciones'},
        {code:'DMG',n:'Dañada',pct:22,meta:'—— de —— posiciones'}]},
      list:{t:'Detalle de ocupación',exp:true,cols:['Zona','Tipo de mercancía','Total','Ocupado','Reservado','Disponible','Ocupación','Proyección de saturación','Acción recomendada','Estado'],rows:[
        {c:['A','Ligera','——','——','——','——','72 %','—— días','Monitorear'],st:'ok',pill:'Normal'},
        {c:['B','Estándar','——','——','——','——','88 %','—— días','Priorizar despacho'],st:'warn',pill:'Atención'},
        {c:['C','Pesada','——','——','——','——','93 %','—— días','Reubicar o transferir'],st:'bad',pill:'Crítica'},
        {c:['D','Cadena de frío','——','——','——','——','38 %','—— días','Sin acción'],st:'ok',pill:'Normal'}]},
      note:'La proyección de saturación es una estimación basada en entradas y salidas recientes, no un pronóstico garantizado.'
    },
    rules: {
      title:'Reglas de almacenamiento', sub:'Compatibilidad, límites y prioridad de ubicación, configurables por cliente.',
      filters:['Todas','Compatibilidad','Límites','Temperatura','Restringidos','Por cliente'],
      list:{t:'Reglas',exp:true,cols:['Regla','Alcance','Condición','Zonas permitidas','Peso máximo','Altura máxima','Temperatura','Tiempo máximo almacenado','Prioridad','Estado'],rows:[
        {c:['Mercancía ligera','Todos los clientes','Menos de 40 lbs','A','40 lbs','—— in','Ambiente','—— días','1'],st:'ok',pill:'Activa'},
        {c:['Mercancía estándar','Todos los clientes','40 – 120 lbs','B','120 lbs','—— in','Ambiente','—— días','2'],st:'ok',pill:'Activa'},
        {c:['Mercancía pesada','Todos los clientes','Más de 120 lbs','C','900 lbs','—— in','Ambiente','—— días','3'],st:'ok',pill:'Activa'},
        {c:['Cadena de frío','Importadora RD','Perecedera','D','—— lbs','—— in','2–8 °C','—— días','1'],st:'ok',pill:'Activa'},
        {c:['Mercancía peligrosa','Todos los clientes','Litio · aerosoles','HLD segregada','—— lbs','—— in','Ambiente','—— días','1'],st:'warn',pill:'Requiere aprobación'},
        {c:['Alimentos y químicos','Todos los clientes','Incompatibles entre sí','Zonas separadas','—','—','—','—','1'],st:'ok',pill:'Activa'},
        {c:['Regla de cliente · Retail Miami','Todos los clientes','Área dedicada','A-02','—— lbs','—— in','Ambiente','—— días','1'],st:'ok',pill:'Activa'}]},
      toggles:{t:'Aplicación',items:[
        {k:'Bloquear ubicación que incumpla una regla',on:true},{k:'Permitir anulación con autorización del supervisor',on:true},
        {k:'Alertar al superar el tiempo máximo almacenado',on:true},{k:'Separar automáticamente mercancía incompatible en las recomendaciones',on:true},
        {k:'Permitir mezclar clientes en una posición',on:false}]},
      note:'Las reglas guían la recomendación de ubicación y bloquean movimientos que incumplan un límite, salvo autorización del supervisor.'
    },
    rates: {
      title:'Tarifas de almacenamiento', sub:'Tarifas por día, volumen, peso, pallet o ubicación con aprobación e historial.',
      filters:['Todas','Estándar','Por cliente','En espera de aprobación','Históricas'],
      list:{t:'Tarifas',exp:true,cols:['Tarifa','Base','Monto','Período gratuito','Recargos','Cliente','Vigente desde','Aprobada por','Estado'],rows:[
        {c:['Almacenaje estándar','Por tarima por día','$ ——','—— días','Después de —— días','Todos los clientes','2026-01-01','Finanzas'],st:'ok',pill:'Activa'},
        {c:['Almacenaje por volumen','Por ft³ por día','$ ——','—— días','—','Todos los clientes','2026-01-01','Finanzas'],st:'ok',pill:'Activa'},
        {c:['Almacenaje por peso','Por 100 lbs por día','$ ——','—— días','—','Todos los clientes','2026-01-01','Finanzas'],st:'ok',pill:'Activa'},
        {c:['Cadena de frío','Por tarima por día','$ ——','—— días','Recargo de energía','Importadora RD','2026-03-01','Finanzas'],st:'ok',pill:'Activa'},
        {c:['Ubicación dedicada','Por ubicación por mes','$ ——','—','—','Retail Miami LLC','2026-08-01','—'],st:'warn',pill:'En espera de aprobación'}]},
      form:{t:'Datos de la tarifa',fields:[{l:'Nombre de la tarifa',ph:'Almacenaje estándar',span:1},{l:'Base',ph:'Tarima, volumen, peso, ubicación',span:1},{l:'Monto',ph:'$ ——',span:1},{l:'Período gratuito',ph:'—— días',span:1},{l:'Recargos',ph:'Tras el período gratuito, energía…',span:1},{l:'Cliente',ph:'Todos los clientes o una cuenta',span:1},{l:'Vigente desde',ph:'AAAA-MM-DD',span:1},{l:'Motivo del cambio',ph:'Obligatorio para aprobación',span:1}],submit:'Enviar a aprobación',ok:'Tarifa enviada para aprobación de finanzas.'},
      hist:{t:'Historial de cambios',cols:['Fecha','Tarifa','Valor anterior','Valor nuevo','Motivo','Aprobado por'],rows:[
        {c:['2026-03-01','Cadena de frío','—','$ ——','Servicio nuevo','Finanzas']},
        {c:['2026-01-01','Almacenaje estándar','$ ——','$ ——','Revisión anual','Finanzas']},
        {c:['2025-07-01','Almacenaje por volumen','$ ——','$ ——','Revisión anual','Finanzas']}]},
      note:'Una tarifa aplica desde su fecha de vigencia solo tras la aprobación de finanzas; la tarifa anterior queda registrada.'
    },
    billing: {
      title:'Facturación de almacenamiento', sub:'Almacenaje facturable por cliente y período con servicios adicionales y ajustes.',
      stats:[{k:'Período',v:'2026-07',d:'Abierto'},{k:'Clientes facturables',v:'——',d:'Referencia'},{k:'Total de almacenaje',v:'$ ——',d:'Referencia'},{k:'Servicios adicionales',v:'$ ——',d:'Referencia'}],
      filters:['Período actual','Período anterior','Borrador','Facturado','En disputa'],
      list:{t:'Facturación de almacenamiento',exp:true,cols:['Cliente','Período','Unidades almacenadas','Días','Espacio utilizado','Almacenaje','Servicios adicionales','Ajustes','Impuestos','Total','Factura','Estado'],rows:[
        {c:['Distribuidora Caribe','2026-07','——','——','—— ft³','$ ——','$ ——','$ ——','$ ——','$ ——','—'],st:'warn',pill:'Borrador'},
        {c:['Importadora RD','2026-07','——','——','—— ft³','$ ——','$ ——','$ ——','$ ——','$ ——','—'],st:'warn',pill:'Borrador'},
        {c:['Retail Miami LLC','2026-06','——','——','—— ft³','$ ——','$ ——','$ ——','$ ——','$ ——','INV-20418'],st:'ok',pill:'Facturado'},
        {c:['Textiles Santiago','2026-06','——','——','—— ft³','$ ——','$ ——','$ ——','$ ——','$ ——','INV-20402'],st:'info',pill:'En disputa'}]},
      panels:[{t:'Servicios adicionales',items:[{k:'Reempaque',v:'Por paquete'},{k:'Consolidación',v:'Por envío consolidado'},{k:'Manejo especial',v:'Por hora'},{k:'Conteo a solicitud',v:'Por conteo'},{k:'Evidencia fotográfica',v:'Incluida'}]},
        {t:'Ajustes',items:[{k:'Período gratuito aplicado',v:'Según tarifa del cliente'},{k:'Crédito por daño',v:'Decisión del reclamo'},{k:'Corrección',v:'Aprobación de finanzas'},{k:'Disputa',v:'Bloquea la facturación hasta resolverse'}]}],
      note:'Las cifras de facturación son de referencia hasta autorizar la integración contable; cada línea enlaza a sus registros de movimiento.'
    },
    reports: {
      title:'Reportes de almacén', sub:'Reportes operativos y financieros, exportables por roles con permiso de exportación.',
      filters:['Hoy','Esta semana','Este mes','Trimestre','Rango personalizado'],
      cards:{t:'Reportes disponibles',items:[
        {t:'Inventario actual',s:'Saldo por almacén, zona y cliente'},{t:'Inventario histórico',s:'Saldo a una fecha determinada'},
        {t:'Recepciones',s:'Recepciones, diferencias e inspecciones'},{t:'Despachos',s:'Despachos por ruta y transportista'},
        {t:'Movimientos',s:'Cada movimiento confirmado con usuario'},{t:'Ocupación',s:'Ocupación por zona y tipo de mercancía'},
        {t:'Capacidad',s:'Disponible, reservada y proyección'},{t:'Productividad',s:'Por empleado, turno y zona'},
        {t:'Diferencias',s:'Conteos, ajustes y aprobaciones'},{t:'Daños',s:'Reportes de daño y disposiciones'},
        {t:'Pérdidas',s:'Investigaciones y resultados'},{t:'Devoluciones',s:'Devoluciones por motivo y acción'},
        {t:'Tiempo de permanencia',s:'Días en almacén por cliente y SKU'},{t:'Costos de almacenamiento',s:'Almacenaje facturable y servicios'}]},
      note:'Cada exportación se audita con el usuario, el reporte y el período; los reportes de inventario indican la hora exacta del saldo.'
    }
  };
})();
