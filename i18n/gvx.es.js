// Expansión, dirección ejecutiva y gobernanza (117–130) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.gvx = {
    shell: { portal:'Expansión y gobernanza', account:'TR3SLOG · Administración ejecutiva', signout:'Cerrar sesión', searchPh:'Buscar mercado, KPI, riesgo, política o versión',
      demo:'Cifras de referencia', section:{expansion:'Expansión y mercados',governance:'Dirección y gobernanza'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error'},
      roles:{super:'Superadministrador',exec:'Dirección ejecutiva',finance:'Gerente de finanzas',ops:'Gerente de operaciones',support:'Agente de soporte',compliance:'Revisor de cumplimiento',partner:'Socio'} },
    nav: { expdash:'Panel de expansión', ve:'Preparación · Venezuela', checklist:'Lista de lanzamiento', activation:'Activación de mercados', exec:'Panel ejecutivo', execrep:'Reportes ejecutivos', kpi:'KPI estratégicos', risk:'Registro de riesgos', bcp:'Continuidad del negocio', vendors:'Dependencias de proveedores', policies:'Gestión de políticas', ack:'Aceptación de políticas', training:'Capacitación y certificación', release:'Gestión de versiones' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste los filtros o el período para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      deniedT:'No tiene acceso a esta sección', deniedHint:'La gobernanza ejecutiva está limitada a roles autorizados. Solicite acceso a un superadministrador.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial de auditoría', auditNote:'Los registros de auditoría son inmutables y no pueden ser editados por administradores.',
      restricted:'Restringido a roles autorizados' },
    expdash: {
      title:'Panel de expansión de mercados', sub:'Preparación por mercado propuesto en revisiones legal, financiera, operativa y tecnológica.',
      stats:[{k:'Mercados en estudio',v:'——',d:'Referencia'},{k:'En planificación',v:'——',d:'Referencia'},{k:'Piloto',v:'——',d:'Referencia'},{k:'Riesgos de lanzamiento abiertos',v:'——',d:'Requiere revisión'}],
      filters:['Todos','Investigación','Planificación','Piloto','Aprobados'],
      list:{t:'Mercados propuestos',exp:true,cols:['Mercado','Estado','Legal','Financiero','Operativo','Socios','Tecnología','Integraciones','Riesgos de lanzamiento','Ventana objetivo'],rows:[
        {c:['Venezuela','Expansión futura','En revisión','En revisión','Sin iniciar','Sin iniciar','Sin iniciar','3 pendientes','—'],st:'warn',pill:'Expansión futura'},
        {c:['Colombia','Investigación','Sin iniciar','En revisión','Sin iniciar','Sin iniciar','Sin iniciar','—','—'],st:'neutral',pill:'Investigación'},
        {c:['Panamá','Investigación','Sin iniciar','Sin iniciar','Sin iniciar','Sin iniciar','Sin iniciar','—','—'],st:'neutral',pill:'Investigación'},
        {c:['República Dominicana · este','Planificación','Aprobado','Aprobado','En revisión','En revisión','Listo','—','2026 T4'],st:'info',pill:'Planificación'}]},
      panels:[{t:'Integraciones requeridas',items:[{k:'Proveedor de pagos local',v:'No contratado'},{k:'Documentación aduanal',v:'Requisitos en revisión'},{k:'Transportista local',v:'No contratado'},{k:'Configuración fiscal',v:'Pendiente'}]},
        {t:'Riesgos de lanzamiento',items:[{k:'Regulatorio',v:'En revisión legal'},{k:'Acceso bancario',v:'En revisión financiera'},{k:'Disponibilidad de transportistas',v:'Sin evaluar'},{k:'Manejo de moneda',v:'En revisión financiera'}]}],
      note:'Un mercado sale de investigación solo cuando existen revisiones legal y financiera registradas; ningún mercado se activa desde este panel.'
    },
    ve: {
      title:'Preparación de expansión · Venezuela', sub:'Estado del mercado: Expansión futura. La activación requiere aprobación ejecutiva y no puede otorgarse aquí.',
      stats:[{k:'Estado del mercado',v:'Expansión futura',d:'No activo'},{k:'Revisiones completas',v:'—— de 8',d:'Referencia'},{k:'Dependencias abiertas',v:'——',d:'Referencia'},{k:'Activación',v:'Bloqueada',d:'Aprobación ejecutiva'}],
      list:{t:'Revisiones de preparación',exp:true,cols:['Área','Revisor','Requisito','Evidencia','Actualización','Estado'],rows:[
        {c:['Regulatorio','Legal','Requisitos de operación confirmados','—','2026-07-10'],st:'warn',pill:'En revisión'},
        {c:['Aduanas','Cumplimiento','Documentación de importación definida','—','2026-07-10'],st:'warn',pill:'En revisión'},
        {c:['Banca y pagos','Finanzas','Vía de pago y liquidación','—','2026-07-05'],st:'bad',pill:'Sin iniciar'},
        {c:['Disponibilidad de transportistas','Operaciones','Al menos dos transportistas locales','—','—'],st:'bad',pill:'Sin iniciar'},
        {c:['Áreas de servicio','Operaciones','Zonas de cobertura iniciales definidas','—','—'],st:'bad',pill:'Sin iniciar'},
        {c:['Investigación de precios','Finanzas','Estructura tarifaria y manejo de moneda','—','—'],st:'bad',pill:'Sin iniciar'},
        {c:['Evaluación de riesgo','Cumplimiento','Evaluación de riesgo documentada','—','—'],st:'bad',pill:'Sin iniciar'},
        {c:['Documentos requeridos','Cumplimiento','Lista de documentos por envío','—','—'],st:'bad',pill:'Sin iniciar'}]},
      panels:[{t:'Dependencias del lanzamiento',items:[{k:'Entidad legal',v:'No constituida'},{k:'Socios locales',v:'No contratados'},{k:'Proveedor de pagos',v:'No contratado'},{k:'Traducciones',v:'ES completo · EN · ZH pendientes'},{k:'Cobertura de soporte',v:'Sin planificar'}]},
        {t:'Estado de aprobación',items:[{k:'Aprobación ejecutiva',v:'No otorgada'},{k:'Solicitada por',v:'—'},{k:'Fecha de decisión',v:'—'},{k:'Visualización en la plataforma',v:'Solo expansión futura'},{k:'Control de activación',v:'Deshabilitado'}]}],
      note:'Venezuela se muestra al cliente únicamente como expansión futura: no acepta envíos, cotizaciones ni recolecciones hasta que una aprobación ejecutiva active el mercado.'
    },
    checklist: {
      title:'Lista de verificación de lanzamiento', sub:'Cada elemento debe estar completo y con evidencia antes de la aprobación de lanzamiento.',
      filters:['Todos','Legal','Finanzas','Operaciones','Tecnología','Pendientes'],
      list:{t:'Lista · República Dominicana · este',exp:true,cols:['Elemento','Área','Responsable','Evidencia','Vencimiento','Estado'],rows:[
        {c:['Entidad legal','Legal','Legal','En expediente','2026-08-30'],st:'ok',pill:'Completo'},
        {c:['Licencias','Legal','Legal','Pendiente','2026-09-15'],st:'warn',pill:'En proceso'},
        {c:['Seguros','Legal','Finanzas','En expediente','2026-08-30'],st:'ok',pill:'Completo'},
        {c:['Banca','Finanzas','Finanzas','En expediente','2026-09-01'],st:'ok',pill:'Completo'},
        {c:['Pagos','Finanzas','Finanzas','Pendiente','2026-09-20'],st:'warn',pill:'En proceso'},
        {c:['Configuración fiscal','Finanzas','Finanzas','Pendiente','2026-09-20'],st:'warn',pill:'En proceso'},
        {c:['Socios locales','Operaciones','Operaciones','1 de 2 contratados','2026-09-30'],st:'warn',pill:'En proceso'},
        {c:['Contratos de transportistas','Operaciones','Operaciones','Pendiente','2026-09-30'],st:'bad',pill:'Sin iniciar'},
        {c:['Precios','Finanzas','Finanzas','Borrador','2026-10-05'],st:'warn',pill:'En proceso'},
        {c:['Soporte al cliente','Soporte','Soporte','Plan de personal','2026-10-10'],st:'warn',pill:'En proceso'},
        {c:['Traducciones','Contenido','Contenido','EN · ES · ZH completos','2026-09-15'],st:'ok',pill:'Completo'},
        {c:['Capacitación','Operaciones','Operaciones','Pendiente','2026-10-15'],st:'bad',pill:'Sin iniciar'},
        {c:['Revisión de seguridad','Tecnología','Seguridad','Pendiente','2026-10-20'],st:'bad',pill:'Sin iniciar'},
        {c:['Aprobación de lanzamiento','Dirección','Dirección','—','2026-10-31'],st:'neutral',pill:'Bloqueada'}]},
      steps:{t:'Flujo de aprobación de lanzamiento',items:['Lista completa','Preparación operativa confirmada','Revisión de seguridad aprobada','Aprobación ejecutiva','Lanzado'],action:'Avanzar preparación',ok:'Preparación avanzada y registrada en la auditoría.'},
      note:'La aprobación de lanzamiento permanece bloqueada mientras algún elemento esté incompleto o sin evidencia.'
    },
    activation: {
      title:'Controles de activación de mercados', sub:'Estado, servicios y aprobación por mercado, con opción de reversión tras el lanzamiento.',
      filters:['Todos','Activos','Piloto','Aprobados','Suspendidos','Investigación'],
      list:{t:'Mercados',exp:true,cols:['Mercado','Estado','Servicios','Monedas','Zonas de cobertura','Métodos de pago','Avisos legales','Fecha de lanzamiento','Aprobación de activación','Reversión'],rows:[
        {c:['Estados Unidos','Activo','4','USD','—— zonas','Tarjeta · ACH','Términos v4','2024-05-02','Dirección','Disponible'],st:'ok',pill:'Activo'},
        {c:['Puerto Rico','Activo','3','USD','—— zonas','Tarjeta · ACH','Términos v4','2025-02-01','Dirección','Disponible'],st:'ok',pill:'Activo'},
        {c:['República Dominicana','Activo','2','USD · DOP','—— zonas','Tarjeta · transferencia','Términos v3','2026-03-15','Dirección','Disponible'],st:'ok',pill:'Activo'},
        {c:['República Dominicana · este','Piloto','2','USD · DOP','—— zonas','Tarjeta','Términos v3','—','Pendiente','—'],st:'info',pill:'Piloto'},
        {c:['Venezuela','Expansión futura','—','—','—','—','—','—','No otorgada','—'],st:'warn',pill:'Expansión futura'}]},
      toggles:{t:'Controles de activación',items:[
        {k:'Permitir cotizar en este mercado',on:false},{k:'Permitir recolecciones',on:false},{k:'Permitir registro de clientes',on:false},
        {k:'Mostrar el mercado en el sitio público',on:true},{k:'Requerir aprobación ejecutiva para activar',on:true}]},
      panels:[{t:'Contactos operativos',items:[{k:'Estados Unidos',v:'Operaciones · Miami'},{k:'Puerto Rico',v:'Operaciones · San Juan'},{k:'República Dominicana',v:'Operaciones · Santo Domingo'},{k:'Venezuela',v:'Sin asignar'}]},
        {t:'Reversión',items:[{k:'Ventana de reversión',v:'30 días tras el lanzamiento'},{k:'Efecto',v:'El mercado vuelve a piloto · sin nuevos envíos'},{k:'Aprobación',v:'Dirección ejecutiva'},{k:'Aviso al cliente',v:'Obligatorio'}]}],
      note:'Venezuela no puede pasarse a activo desde esta pantalla: el control permanece deshabilitado hasta que exista un registro de aprobación ejecutiva.'
    },
    exec: {
      title:'Panel ejecutivo', sub:'Vista consolidada de negocio, servicio y expansión para el equipo directivo.',
      stats:[{k:'Ingresos (mes)',v:'$ ——',d:'Referencia'},{k:'Volumen de envíos',v:'——',d:'Referencia'},{k:'Margen bruto',v:'—— %',d:'Referencia'},{k:'Puntualidad',v:'—— %',d:'Referencia'},{k:'Crecimiento de clientes',v:'—— %',d:'Referencia'},{k:'Cuentas empresariales',v:'——',d:'Referencia'}],
      filters:['Mes','Trimestre','Año','Por mercado'],
      markets:{t:'Desempeño por mercado',exp:true,cols:['Mercado','Ingresos','Volumen','A tiempo','Reclamos','Margen','Tendencia'],rows:[
        {c:['Estados Unidos','$ ——','——','—— %','——','—— %'],st:'ok',pill:'Creciendo'},
        {c:['Puerto Rico','$ ——','——','—— %','——','—— %'],st:'warn',pill:'En observación'},
        {c:['República Dominicana','$ ——','——','—— %','——','—— %'],st:'ok',pill:'Creciendo'},
        {c:['Venezuela','—','—','—','—','—'],st:'warn',pill:'Expansión futura'}]},
      panels:[{t:'Riesgo operativo',items:[{k:'Riesgos altos abiertos',v:'——'},{k:'Incumplimientos de SLA (mes)',v:'——'},{k:'Socios bajo objetivo',v:'——'},{k:'Incidentes de cumplimiento',v:'——'},{k:'Valor de reclamos abiertos',v:'$ ——'}]},
        {t:'Avance de expansión',items:[{k:'República Dominicana · este',v:'Piloto'},{k:'Venezuela',v:'Expansión futura'},{k:'Colombia',v:'Investigación'},{k:'Panamá',v:'Investigación'},{k:'Próxima revisión ejecutiva',v:'2026-08-15'}]}],
      note:'Las cifras son de referencia hasta integrar la contabilidad; el margen se calcula solo sobre períodos liquidados.'
    },
    execrep: {
      title:'Reportes ejecutivos', sub:'Reportes de nivel directivo, exportables por roles con permiso de exportación.',
      filters:['Mes','Trimestre','Año','Rango personalizado'],
      cards:{t:'Reportes disponibles',items:[
        {t:'Desempeño financiero',s:'Ingresos, margen y cobranza'},{t:'Desempeño operativo',s:'Volumen, puntualidad y capacidad'},
        {t:'Desempeño de clientes',s:'Crecimiento, retención y satisfacción'},{t:'Comparación de mercados',s:'Mercados activos lado a lado'},
        {t:'Cuentas empresariales',s:'Contratos, volumen y salud'},{t:'Red de socios',s:'Capacidad, desempeño y liquidaciones'},
        {t:'Reclamos y riesgo',s:'Reclamos, registro de riesgos e incidentes'},{t:'Calidad de servicio',s:'Indicadores de calidad y quejas'},
        {t:'Pronósticos',s:'Estimaciones de demanda con rangos de confianza'},{t:'Preparación de expansión',s:'Listas de verificación y riesgos'}]},
      note:'Cada exportación se audita con usuario, reporte y período; los reportes de pronóstico se identifican como estimaciones.'
    },
    kpi: {
      title:'Gestión de KPI estratégicos', sub:'Definiciones, fuentes y umbrales: los cambios requieren autorización.',
      filters:['Todos','Financieros','Operativos','Clientes','Socios'],
      list:{t:'KPI',exp:true,cols:['KPI','Definición','Cálculo','Fuente de datos','Objetivo','Valor actual','Responsable','Frecuencia','Umbral de alerta','Estado'],rows:[
        {c:['Ingreso por envío','Ingresos facturados entre envíos entregados','Ingresos ÷ envíos','Finanzas','$ ——','$ ——','Gerente de finanzas','Mensual','Bajo $ ——'],st:'ok',pill:'En objetivo'},
        {c:['Entrega a tiempo','Entregas dentro del tránsito del SLA','A tiempo ÷ entregados','Operaciones','—— %','—— %','Gerente de operaciones','Semanal','Bajo —— %'],st:'warn',pill:'Bajo objetivo'},
        {c:['Tasa de reclamos','Reclamos por envío entregado','Reclamos ÷ entregados','Soporte','—— %','—— %','Líder de soporte','Mensual','Sobre —— %'],st:'ok',pill:'En objetivo'},
        {c:['Retención de clientes','Cuentas activas en ambos períodos','Retenidas ÷ base','Comercial','—— %','—— %','Comercial','Trimestral','Bajo —— %'],st:'ok',pill:'En objetivo'},
        {c:['Puntualidad de socios','Entregas de socios en ventana','A tiempo ÷ entregados','Operaciones','—— %','—— %','Gerente de operaciones','Mensual','Bajo —— %'],st:'warn',pill:'Bajo objetivo'}]},
      panels:[{t:'Control de cambios',items:[{k:'Cambio de definición',v:'Requiere aprobación ejecutiva'},{k:'Cambio de objetivo',v:'Requiere aprobación ejecutiva'},{k:'Cambio de fuente',v:'Superadministrador'},{k:'Cambio de umbral',v:'Responsable del KPI · registrado'},{k:'Historial',v:'Se conserva por versión'}]},
        {t:'Desempeño histórico',items:[{k:'2026 T2',v:'—— % en objetivo'},{k:'2026 T1',v:'—— % en objetivo'},{k:'2025 T4',v:'—— % en objetivo'},{k:'Tendencia',v:'Revisada trimestralmente'}]}],
      note:'Las definiciones de KPI no pueden editarse sin autorización; cada cambio conserva la definición anterior en el registro.'
    },
    risk: {
      title:'Registro de riesgos', sub:'Riesgos por categoría y mercado con mitigación, responsable y nivel residual.',
      stats:[{k:'Riesgos abiertos',v:'——',d:'Referencia'},{k:'Nivel alto',v:'——',d:'Requiere acción'},{k:'Mitigación vencida',v:'——',d:'Requiere acción'},{k:'Revisados este trimestre',v:'——',d:'Referencia'}],
      filters:['Todos','Operativos','Financieros','Cumplimiento','Tecnología','Expansión','Nivel alto'],
      list:{t:'Riesgos',exp:true,cols:['Riesgo','Categoría','Mercado','Probabilidad','Impacto','Nivel','Mitigación','Responsable','Vencimiento','Residual','Estado'],rows:[
        {c:['Falta de capacidad en la tarde','Operativo','Puerto Rico','Media','Alto','Alto','Reservas con socios','J. Rivas','2026-08-15','Medio'],st:'bad',pill:'Abierto'},
        {c:['Proveedor de pagos único','Tecnología','Todos','Baja','Alto','Medio','Incorporar un segundo proveedor','A. Peralta','2026-09-30','Bajo'],st:'warn',pill:'En proceso'},
        {c:['Retrasos en documentación aduanal','Cumplimiento','US → DO','Media','Medio','Medio','Lista de prevalidación','C. Herrera','2026-08-31','Bajo'],st:'warn',pill:'En proceso'},
        {c:['Incertidumbre regulatoria en Venezuela','Expansión','Venezuela','Alta','Alto','Alto','Mantener como expansión futura','Dirección','—','Alto'],st:'bad',pill:'Aceptado · monitoreado'},
        {c:['Manejo de moneda · DOP','Financiero','República Dominicana','Media','Medio','Medio','Política de tasa y revisión','A. Peralta','2026-09-15','Bajo'],st:'warn',pill:'En proceso'}]},
      form:{t:'Nuevo riesgo',fields:[{l:'Título del riesgo',ph:'Descripción corta y específica',span:2},{l:'Categoría',ph:'Operativo, financiero, cumplimiento…',span:1},{l:'Mercado',ph:'Mercado afectado',span:1},{l:'Probabilidad',ph:'Baja, media, alta',span:1},{l:'Impacto',ph:'Bajo, medio, alto',span:1},{l:'Mitigación',ph:'Qué reduce la probabilidad o el impacto',span:2}],submit:'Registrar riesgo',ok:'Riesgo registrado y asignado a su responsable.'},
      note:'El nivel de riesgo se deriva de probabilidad e impacto; un riesgo aceptado igual requiere responsable y fecha de revisión.'
    },
    bcp: {
      title:'Planificación de continuidad del negocio', sub:'Procesos críticos con procedimientos de recuperación, proveedores de respaldo y resultados de prueba.',
      filters:['Todos','Operaciones','Tecnología','Finanzas','Probados','Sin probar'],
      list:{t:'Procesos críticos',exp:true,cols:['Proceso','Dependencia','Escenario de interrupción','Procedimiento de recuperación','Equipo','Proveedor de respaldo','Objetivo de recuperación','Última prueba','Resultado','Revisión'],rows:[
        {c:['Rastreo de envíos','Plataforma · base de datos','Caída de plataforma','Conmutación y recarga de estados','Tecnología','—','4 h','2026-05-20','Aprobada'],st:'ok',pill:'Vigente'},
        {c:['Cobranza','Proveedor de pagos','Caída del proveedor','Facturación manual y transferencia','Finanzas','No contratado','24 h','2026-04-15','Aprobada con hallazgos'],st:'warn',pill:'Revisión pendiente'},
        {c:['Entrega de última milla','Flota propia · socios','Flota no disponible','Reasignar a la red de socios','Operaciones','Red de socios','8 h','2026-06-10','Aprobada'],st:'ok',pill:'Vigente'},
        {c:['Notificaciones al cliente','Proveedores de correo · SMS','Caída del proveedor','Cambiar canal y notificar en la app','Tecnología','Canal secundario','2 h','2026-03-30','No aprobada'],st:'bad',pill:'Acción requerida'},
        {c:['Operación de almacén','Instalación del hub','Cierre de instalación','Hub temporal y redireccionamiento','Operaciones','Almacén de socio','48 h','—','Sin probar'],st:'bad',pill:'Sin probar'}]},
      panels:[{t:'Plan de comunicación',items:[{k:'Interno',v:'Canal de operaciones y correo'},{k:'Clientes',v:'Aviso de estado y mensaje de soporte'},{k:'Socios',v:'Contacto directo según contrato'},{k:'Dirección',v:'Notificación inmediata'},{k:'Responsable',v:'Gerente de operaciones'}]}],
      note:'Un plan se marca como vigente solo tras una prueba documentada; las pruebas no aprobadas requieren acción correctiva.'
    },
    vendors: {
      title:'Registro de dependencias de proveedores y tecnología', sub:'Proveedores, datos tratados, revisiones y planes de salida.',
      filters:['Todos','Críticos','Pagos','Comunicaciones','Infraestructura','Renovación próxima'],
      list:{t:'Proveedores',exp:true,cols:['Proveedor','Servicio','Contrato','Datos tratados','Dependencia','Revisión de seguridad','Revisión de cumplimiento','Renovación','Proveedor de respaldo','Plan de salida','Riesgo'],rows:[
        {c:['Procesador de pagos','Pagos','Activo','Datos de pago · tarjetas enmascaradas','Crítica','2026-03-10','2026-03-10','2027-01-31','No contratado','Documentado'],st:'warn',pill:'Medio'},
        {c:['Proveedor de correo','Notificaciones','Activo','Datos de contacto','Alta','2026-02-18','2026-02-18','2026-12-31','Canal secundario','Documentado'],st:'ok',pill:'Bajo'},
        {c:['Proveedor de SMS','Notificaciones','Activo','Números telefónicos','Media','2026-02-18','2026-02-18','2026-12-31','Respaldo por correo','Documentado'],st:'ok',pill:'Bajo'},
        {c:['Servicio de mapas','Operaciones','Activo','Direcciones','Alta','2026-01-22','2026-01-22','2026-11-30','Ruteo manual','Borrador'],st:'warn',pill:'Medio'},
        {c:['Almacenamiento de documentos','Almacenamiento','Activo','Documentos de clientes','Crítica','2026-04-05','2026-04-05','2027-04-30','No contratado','Documentado'],st:'warn',pill:'Medio'},
        {c:['WhatsApp Business','Notificaciones','No contratado','—','—','—','—','—','—','—'],st:'neutral',pill:'No conectado'}]},
      panels:[{t:'Calendario de revisiones',items:[{k:'Proveedores críticos',v:'Revisión de seguridad anual'},{k:'Todos los proveedores',v:'Revisión de cumplimiento al renovar'},{k:'Proveedor nuevo',v:'Revisión antes de contratar'},{k:'Responsable',v:'Superadministrador'}]}],
      note:'Un proveedor nunca se presenta como conectado antes de que su integración sea funcional y esté revisada.'
    },
    policies: {
      title:'Gestión de políticas', sub:'Políticas internas con responsables, versiones y requisitos de aceptación.',
      filters:['Todas','Operaciones','Finanzas','Cumplimiento','Seguridad','Requieren aceptación'],
      list:{t:'Políticas',exp:true,cols:['Política','Departamento','Responsable','Versión','Vigente desde','Fecha de revisión','Idiomas','Aceptación','Aprobación','Estado'],rows:[
        {c:['Código de conducta','Todos','Dirección','v3','2026-01-01','2027-01-01','EN · ES · ZH','Requerida','Aprobada'],st:'ok',pill:'Publicada'},
        {c:['Seguridad de la información','Tecnología','Seguridad','v4','2026-03-01','2027-03-01','EN · ES','Requerida','Aprobada'],st:'warn',pill:'Falta ZH'},
        {c:['Conducción segura','Operaciones','Operaciones','v2','2026-02-01','2027-02-01','EN · ES · ZH','Requerida','Aprobada'],st:'ok',pill:'Publicada'},
        {c:['Manejo de artículos restringidos','Cumplimiento','Cumplimiento','v5','2026-04-10','2027-04-10','EN · ES · ZH','Requerida','Aprobada'],st:'ok',pill:'Publicada'},
        {c:['Gastos y límites de aprobación','Finanzas','Finanzas','v2','2026-08-01','2027-08-01','EN · ES','Requerida','Pendiente'],st:'info',pill:'Pendiente de aprobación'}]},
      form:{t:'Datos de la política',fields:[{l:'Título de la política',ph:'Nombre de la política',span:1},{l:'Departamento',ph:'Operaciones, finanzas, cumplimiento…',span:1},{l:'Responsable',ph:'Responsable a cargo',span:1},{l:'Versión',ph:'v2',span:1},{l:'Vigente desde',ph:'AAAA-MM-DD',span:1},{l:'Fecha de revisión',ph:'AAAA-MM-DD',span:1},{l:'Resumen del cambio',ph:'Qué cambió en esta versión',span:2}],submit:'Guardar versión',ok:'Versión de política guardada como borrador pendiente de aprobación.'},
      note:'Una política que requiere aceptación se publica solo en los tres idiomas, para que nadie acepte un texto que no puede leer.'
    },
    ack: {
      title:'Aceptación de políticas por empleado', sub:'Quién aceptó qué versión, con recordatorios y evidencia.',
      stats:[{k:'Asignadas',v:'——',d:'Referencia'},{k:'Completadas',v:'—— %',d:'Referencia'},{k:'Vencidas',v:'——',d:'Requiere acción'},{k:'Recordatorios enviados',v:'——',d:'Referencia'}],
      filters:['Todas','Completadas','Pendientes','Vencidas','Conductores','Personal de oficina'],
      list:{t:'Aceptaciones',exp:true,cols:['Empleado','Rol','Política','Versión','Asignada','Vencimiento','Aceptada','Recordatorios','Evidencia','Estado'],rows:[
        {c:['R. Núñez','Conductor','Conducción segura','v2','2026-02-05','2026-02-20','2026-02-12','1','Registro firmado'],st:'ok',pill:'Completada'},
        {c:['A. Bello','Conductor','Conducción segura','v2','2026-02-05','2026-02-20','2026-02-18','2','Registro firmado'],st:'ok',pill:'Completada'},
        {c:['C. Méndez','Almacén','Artículos restringidos','v5','2026-04-15','2026-04-30','—','3','—'],st:'bad',pill:'Vencida'},
        {c:['M. Solano','Soporte','Código de conducta','v3','2026-01-10','2026-01-31','2026-01-15','0','Registro firmado'],st:'ok',pill:'Completada'},
        {c:['L. Ortega','Conductor','Seguridad de la información','v4','2026-03-05','2026-03-20','—','2','—'],st:'warn',pill:'Pendiente'}]},
      panels:[{t:'Reglas de recordatorio',items:[{k:'7 días antes',v:'Primer recordatorio'},{k:'Fecha de vencimiento',v:'Segundo recordatorio'},{k:'Vencida',v:'Se notifica al supervisor'},{k:'15 días vencida',v:'Se escala a cumplimiento'},{k:'Evidencia',v:'Registro con fecha y hora'}]}],
      note:'Los registros de aceptación son evidencia inmutable: no pueden editarse ni eliminarse una vez firmados.'
    },
    training: {
      title:'Gestión de capacitación y certificación', sub:'Capacitación requerida por rol con vencimientos y alertas de cumplimiento.',
      stats:[{k:'Certificaciones vigentes',v:'——',d:'Referencia'},{k:'Vencen en 30 días',v:'——',d:'Requiere acción'},{k:'Vencidas',v:'——',d:'Requiere acción'},{k:'Capacitación pendiente',v:'——',d:'Referencia'}],
      filters:['Todos','Conductores','Almacén','Soporte','Por vencer','Vencidas'],
      list:{t:'Capacitación y certificaciones',exp:true,cols:['Empleado','Rol','Capacitación requerida','Curso','Completada','Puntaje','Certificación','Vence','Documentos','Estado'],rows:[
        {c:['R. Núñez','Conductor','Conducción defensiva','DRV-101','2026-01-20','—— / 100','Vigente','2027-01-20','En expediente'],st:'ok',pill:'Vigente'},
        {c:['A. Bello','Conductor','Mercancías peligrosas','DG-210','2025-08-14','—— / 100','Vigente','2026-08-14','En expediente'],st:'warn',pill:'Por vencer'},
        {c:['L. Ortega','Conductor','Conducción defensiva','DRV-101','—','—','No obtenida','—','—'],st:'bad',pill:'Pendiente'},
        {c:['C. Méndez','Almacén','Manejo de artículos restringidos','RIH-115','2026-04-02','—— / 100','Vigente','2027-04-02','En expediente'],st:'ok',pill:'Vigente'},
        {c:['M. Solano','Soporte','Privacidad de datos','DP-100','2025-06-30','—— / 100','Vencida','2026-06-30','En expediente'],st:'bad',pill:'Vencida'}]},
      panels:[{t:'Alertas de cumplimiento',items:[{k:'Certificación vencida',v:'El empleado sale de las asignaciones elegibles'},{k:'Vence en 30 días',v:'Se notifica al empleado y al supervisor'},{k:'Capacitación requerida pendiente',v:'Bloqueado para ese tipo de trabajo'},{k:'Revisor',v:'Revisor de cumplimiento'}]}],
      note:'Las reglas de asignación leen el estado de certificación: un conductor sin la certificación vigente requerida no es elegible para ese trabajo.'
    },
    release: {
      title:'Gestión de versiones de la plataforma', sub:'Versiones con módulos afectados, pruebas, aprobación y plan de reversión.',
      filters:['Todas','Desplegadas','En pruebas','Aprobadas','Revertidas'],
      list:{t:'Versiones',exp:true,cols:['Versión','Resumen','Módulos afectados','Pruebas','Aprobación','Fecha','Despliegue','Problemas conocidos','Plan de reversión','Estado'],rows:[
        {c:['2026.07.3','Liquidaciones y portal del socio','Socios · Finanzas','Aprobadas','Aprobada','2026-07-24','Completo','1 menor','Documentado'],st:'ok',pill:'Desplegada'},
        {c:['2026.07.2','Mejoras en la cola de riesgo','Cumplimiento','Aprobadas','Aprobada','2026-07-17','Completo','—','Documentado'],st:'ok',pill:'Desplegada'},
        {c:['2026.08.1','Reportes ejecutivos y KPI','Dirección · Finanzas','En proceso','Pendiente','2026-08-07','Sin iniciar','—','Documentado'],st:'warn',pill:'En pruebas'},
        {c:['2026.06.4','Reglas de notificación','Notificaciones','Aprobadas','Aprobada','2026-06-26','Revertido','2 mayores','Ejecutado'],st:'bad',pill:'Revertida'}]},
      panels:[{t:'Versión 2026.08.1',items:[{k:'Nuevas funciones',v:'Reportes ejecutivos · umbrales de KPI'},{k:'Correcciones',v:'Permisos de exportación · paginación de tablas'},{k:'Estado de pruebas',v:'—— % completado'},{k:'Aprobación',v:'Pendiente de firma ejecutiva'},{k:'Plan de reversión',v:'Restaurar versión anterior · 30 min'}]},
        {t:'Notas de la versión',items:[{k:'Audiencia',v:'Interna y clientes empresariales'},{k:'Idiomas',v:'EN · ES · ZH'},{k:'Publicación',v:'Al desplegar'},{k:'Problemas conocidos',v:'Listados por versión'}]}],
      steps:{t:'Flujo de la versión',items:['Planificada','En pruebas','Aprobada','Desplegada','Verificada'],action:'Avanzar versión',ok:'Versión avanzada y registrada en la auditoría.'},
      note:'Ninguna versión se despliega sin pruebas aprobadas y aprobación registrada; cada versión conserva un plan de reversión ejecutable.'
    }
  };
})();
