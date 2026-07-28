// Configuración de almacén y entradas (131–138) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.wh1 = {
    shell: { portal:'Almacén · entradas', account:'TR3SLOG · Gestión de almacenes', signout:'Cerrar sesión', searchPh:'Escanear o buscar tracking, SKU, ubicación u orden',
      demo:'Cifras de referencia', section:{setup:'Configuración de almacén',inbound:'Entradas y ubicación'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{wmgr:'Gerente de almacén',wsup:'Supervisor de almacén',recv:'Auxiliar de recepción',invctl:'Controlador de inventario',picker:'Preparador',packer:'Empacador',disp:'Despachador',compliance:'Revisor de cumplimiento',finance:'Finanzas',sysadmin:'Administrador del sistema'} },
    nav: { wdash:'Panel de almacén', whs:'Almacenes', layout:'Diseño y mapa', recv:'Recepción de mercancía', unplanned:'Recepción sin orden', inspect:'Inspección', labels:'Etiquetado', putaway:'Ubicación y almacenamiento' },
    common: { export:'Exportar', pdf:'PDF', excel:'Excel', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', submit:'Enviar', approve:'Aprobar', reject:'Rechazar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo',
      empty:'No hay registros para los filtros seleccionados.', emptyHint:'Ajuste el almacén, la zona o la fecha para ver resultados.',
      errorT:'No se pudo cargar la información', errorHint:'El servicio de almacén no respondió. Intente de nuevo en un momento.', retry:'Reintentar',
      offlineT:'Modo sin conexión', offlineHint:'Los escaneos se guardan en el dispositivo y se sincronizan al volver la conexión.',
      deniedT:'No tiene acceso a esta sección', deniedHint:'Las operaciones de almacén están limitadas a roles autorizados. Solicite acceso al gerente de almacén.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada y enviada a su correo.',
      auditT:'Historial de movimientos', auditNote:'Los registros de movimiento y custodia son inmutables.',
      restricted:'Restringido a roles autorizados' },
    wdash: {
      title:'Panel de almacén', sub:'Estado de entradas, almacenamiento y salidas del almacén y turno seleccionados.',
      stats:[{k:'Mercancía recibida hoy',v:'——',d:'Referencia'},{k:'Órdenes por procesar',v:'——',d:'Referencia'},{k:'Paquetes en almacenamiento',v:'——',d:'Referencia'},{k:'Listas para despacho',v:'——',d:'Referencia'},{k:'Incidencias abiertas',v:'——',d:'Requiere acción'},{k:'Capacidad utilizada',v:'—— %',d:'Referencia'}],
      filters:['Hub Miami','Hub San Juan','Santo Domingo','Hoy','Turno A','Turno B'],
      flow:{t:'Entradas y salidas de hoy',exp:true,cols:['Hora','Recepciones','Unidades almacenadas','Picks','Órdenes empacadas','Despachos','Productividad','Turno'],rows:[
        {c:['06:00 – 10:00','——','——','——','——','——','—— / h','A']},
        {c:['10:00 – 14:00','——','——','——','——','——','—— / h','A']},
        {c:['14:00 – 18:00','——','——','——','——','——','—— / h','B']},
        {c:['18:00 – 22:00','——','——','——','——','——','—— / h','B']}]},
      alerts:{t:'Alertas operacionales',cols:['Alerta','Tipo','Ubicación','Detección','Responsable','Estado'],rows:[
        {c:['Zona C sobre 90 % de capacidad','Espacio','Miami · C','09:10','Supervisor'],st:'bad',pill:'Crítica'},
        {c:['4 artículos vencen en 15 días','Inventario','Miami · D2','08:40','Controlador de inventario'],st:'warn',pill:'Atención'},
        {c:['Recepción sin orden pendiente de revisión','Recepción','Miami · Muelle 2','08:05','Auxiliar de recepción'],st:'warn',pill:'Atención'},
        {c:['1 paquete no localizado','Inventario','Miami · B4','07:30','Controlador de inventario'],st:'bad',pill:'En investigación'}]},
      note:'Las cifras son de referencia hasta conectar los datos de escaneo del almacén; no se presentan datos simulados como inventario real.'
    },
    whs: {
      title:'Gestión de almacenes', sub:'Instalaciones, horarios, capacidad, zonas internas y servicios disponibles.',
      filters:['Todos','Activos','Inactivos','Estados Unidos','Puerto Rico','República Dominicana'],
      list:{t:'Almacenes',exp:true,cols:['Almacén','Dirección','Horario','Responsable','Capacidad','Zonas','Servicios','Mercados y rutas','Contacto','Estado'],rows:[
        {c:['Hub Miami · MIA-W1','1234 Logistics Way, Miami, FL','Lun–Sáb 06:00–22:00','C. Méndez','—— tarimas','6','Recepción · almacenaje · consolidación · despacho','US · MIA-01 · MIA-02','Registrado'],st:'ok',pill:'Activo'},
        {c:['Hub San Juan · SJU-W1','San Juan, PR','Lun–Vie 07:00–19:00','R. Vega','—— tarimas','4','Recepción · almacenaje · despacho','PR · SJU-01 · SJU-02','Registrado'],st:'ok',pill:'Activo'},
        {c:['Santo Domingo · SDQ-W1','Santo Domingo, DO','Lun–Vie 07:00–18:00','L. Peña','—— tarimas','3','Recepción · despacho','DO · SDQ-01','Registrado'],st:'ok',pill:'Activo'},
        {c:['Santiago · SDQ-W2','Santiago, DO','—','—','—— tarimas','2','—','DO · SDQ-02','Registrado'],st:'neutral',pill:'Inactivo'}]},
      form:{t:'Datos del almacén',fields:[{l:'Nombre y código',ph:'Hub Miami · MIA-W1',span:1},{l:'Responsable',ph:'Persona a cargo',span:1},{l:'Dirección',ph:'Calle, ciudad, estado, código postal',span:2},{l:'Horario de operación',ph:'Lun–Sáb 06:00–22:00',span:1},{l:'Capacidad total',ph:'—— tarimas',span:1},{l:'Contacto',ph:'Teléfono y correo',span:2}],submit:'Guardar almacén',ok:'Almacén guardado. Las zonas se configuran en Diseño y mapa.'},
      toggles:{t:'Servicios disponibles',items:[
        {k:'Recepción de mercancía',on:true},{k:'Almacenaje',on:true},{k:'Consolidación',on:true},{k:'Packing',on:true},
        {k:'Despacho',on:true},{k:'Procesamiento de devoluciones',on:true},{k:'Almacenaje con temperatura controlada',on:false}]},
      note:'Desactivar un almacén bloquea nuevas recepciones pero conserva visible su historial y sus registros de inventario.'
    },
    layout: {
      title:'Diseño y mapa del almacén', sub:'Zonas y posiciones con capacidad, mercancía permitida y ocupación actual.',
      map:{t:'Hub Miami · MIA-W1',legend:['Menos de 70 %','70 – 90 %','Más de 90 %'],zones:[
        {code:'REC',n:'Área de recepción',pct:45,meta:'Muelles 1–3 · cualquier mercancía'},
        {code:'INS',n:'Inspección',pct:60,meta:'4 estaciones'},
        {code:'A',n:'Estantería A · ligera',pct:72,meta:'—— posiciones · máx 40 lbs'},
        {code:'B',n:'Estantería B · estándar',pct:88,meta:'—— posiciones · máx 120 lbs'},
        {code:'C',n:'Estantería C · pesada',pct:93,meta:'—— posiciones · máx 900 lbs'},
        {code:'D',n:'Cadena de frío D',pct:38,meta:'2–8 °C · acceso restringido'},
        {code:'PCK',n:'Picking y packing',pct:55,meta:'6 estaciones'},
        {code:'CON',n:'Consolidación',pct:67,meta:'—— posiciones de tarima'},
        {code:'DSP',n:'Despacho',pct:50,meta:'Muelles 4–6'},
        {code:'RET',n:'Devoluciones',pct:41,meta:'Requiere inspección'},
        {code:'HLD',n:'Retención y cuarentena',pct:29,meta:'Solo acceso autorizado'},
        {code:'DMG',n:'Mercancía dañada',pct:22,meta:'Requiere evidencia de reclamo'}]},
      locations:{t:'Posiciones',exp:true,cols:['Código','Zona','Tipo','Capacidad','Mercancía permitida','Restricciones','Ocupación','Estado'],rows:[
        {c:['A-01-03','A','Estante','—— unidades','General','Máx 40 lbs','—— %'],st:'ok',pill:'Disponible'},
        {c:['B-04-12','B','Tarima','1 tarima','General','Máx 120 lbs','100 %'],st:'warn',pill:'Llena'},
        {c:['C-02-07','C','Piso','2 tarimas','Pesada','Requiere montacargas','—— %'],st:'ok',pill:'Disponible'},
        {c:['D-01-02','D','Estante frío','—— unidades','Perecedera','2–8 °C · personal certificado','—— %'],st:'ok',pill:'Disponible'},
        {c:['HLD-01','HLD','Jaula','—— unidades','Mercancía retenida','Acceso autorizado · registrado','—— %'],st:'info',pill:'Restringida'},
        {c:['DMG-02','DMG','Jaula','—— unidades','Dañada','Requiere evidencia','—— %'],st:'info',pill:'Restringida'}]},
      panels:[{t:'Codificación de ubicaciones',items:[{k:'Formato',v:'ZONA-PASILLO-POSICIÓN'},{k:'Ejemplo',v:'B-04-12'},{k:'Etiqueta',v:'Código de barras y QR impresos'},{k:'Verificación',v:'Escaneo obligatorio en cada movimiento'},{k:'Auditoría',v:'Cada escaneo registra usuario y hora'}]},
        {t:'Zonas restringidas',items:[{k:'Cadena de frío D',v:'Solo personal certificado'},{k:'Retención y cuarentena',v:'Supervisor o cumplimiento'},{k:'Mercancía dañada',v:'Supervisor'},{k:'Alto valor',v:'Jaula cerrada · doble firma'}]}],
      note:'Una posición no puede recibir mercancía que exceda su límite de peso ni que no esté permitida por su tipo.'
    },
    recv: {
      title:'Recepción de mercancía', sub:'Órdenes esperadas con escaneo, evidencia y registro de diferencias.',
      stats:[{k:'Esperadas hoy',v:'——',d:'Referencia'},{k:'Recibidas',v:'——',d:'Referencia'},{k:'Con diferencias',v:'——',d:'Requiere revisión'},{k:'En inspección',v:'——',d:'Referencia'}],
      filters:['Todas','Esperada','Llegó parcialmente','Recibida','En inspección','Con diferencias','Rechazada','Completada'],
      scan:{t:'Escanear paquetes',hint:'Código de barras o QR · compatible con escáner industrial',ph:'Escanee o escriba un código',action:'Registrar escaneo',ok:'Paquete registrado',okLabel:'Registrado',failLabel:'No encontrado',empty:'Escanee o escriba un código primero.',now:'ahora',
        recent:[{code:'PKG-88512',at:'09:14',ok:true},{code:'PKG-88511',at:'09:13',ok:true},{code:'PKG-88508',at:'09:11',ok:false}]},
      list:{t:'Recepciones esperadas',exp:true,cols:['Orden','Remitente','Transportista','Llegada','Paquetes','Peso','Tipo de mercancía','Condición','Diferencias','Auxiliar','Estado'],rows:[
        {c:['RCV-7712','Distribuidora Caribe','Caribe Freight Lines','2026-07-27 08:05','12','—— lbs','General','Buena','—','R. Soto'],st:'ok',pill:'Recibida'},
        {c:['RCV-7710','Importadora RD','Antillas Air Cargo','2026-07-27 07:40','8','—— lbs','Frágil','Buena','1 faltante','R. Soto'],st:'warn',pill:'Con diferencias'},
        {c:['RCV-7708','Retail Miami LLC','Flota propia','2026-07-27 07:10','20','—— lbs','General','Empaque húmedo','—','C. Méndez'],st:'warn',pill:'En inspección'},
        {c:['RCV-7705','Textiles Santiago','Caribe Freight Lines','2026-07-27 —','15','—— lbs','General','—','—','—'],st:'neutral',pill:'Esperada'},
        {c:['RCV-7702','Almacén Bayamón','Flota propia','2026-07-26 16:20','6','—— lbs','General','Buena','—','R. Soto'],st:'ok',pill:'Completada'}]},
      form:{t:'Confirmación de recepción · RCV-7710',fields:[{l:'Paquetes recibidos',ph:'7',span:1},{l:'Peso real',ph:'—— lbs',span:1},{l:'Dimensiones',ph:'L × A × H',span:1},{l:'Condición al recibir',ph:'Buena, empaque dañado…',span:1},{l:'Diferencias detectadas',ph:'1 paquete faltante frente a la orden',span:2},{l:'Firma del transportista y fotos',ph:'Firma capturada · 3 fotos adjuntas',span:2}],submit:'Confirmar recepción',ok:'Recepción confirmada con diferencias. Se requiere una aprobación para cerrarla.'},
      steps:{t:'Flujo de recepción',items:['Esperada','Llegó','Escaneada','Inspeccionada','Completada'],action:'Avanzar recepción',ok:'Recepción avanzada y registrada en el historial de movimientos.'},
      note:'Una recepción con diferencias no puede completarse sin aprobación del supervisor; la diferencia queda registrada en cualquier caso.'
    },
    unplanned: {
      title:'Recepción sin orden previa', sub:'Mercancía que llega sin orden esperada. Toda recepción no planificada genera una alerta.',
      form:{t:'Registrar mercancía inesperada',fields:[{l:'Remitente',ph:'Nombre y referencia',span:1},{l:'Transportista',ph:'Transportista o conductor',span:1},{l:'Referencia externa',ph:'Guía o número de tracking',span:1},{l:'Cantidad',ph:'Número de paquetes',span:1},{l:'Peso',ph:'—— lbs',span:1},{l:'Dimensiones',ph:'L × A × H',span:1},{l:'Motivo de recepción',ph:'Por qué se aceptó la mercancía',span:2},{l:'Ubicación temporal',ph:'HLD-01, REC-02…',span:1},{l:'Responsable',ph:'Nombre',span:1}],submit:'Registrar y generar alerta',ok:'Recepción sin orden registrada. Se envió una alerta para revisión.'},
      scan:{t:'Escanear al llegar',hint:'Adjunte fotografías desde el dispositivo',ph:'Escanee o escriba un código',action:'Registrar escaneo',ok:'Paquete registrado',okLabel:'Registrado',failLabel:'Código desconocido',empty:'Escanee o escriba un código primero.',now:'ahora',
        recent:[{code:'UNK-00214',at:'08:05',ok:false},{code:'UNK-00213',at:'08:03',ok:false}]},
      list:{t:'Recepciones sin orden',exp:true,cols:['Referencia','Remitente','Transportista','Llegada','Paquetes','Ubicación temporal','Responsable','Revisión','Estado'],rows:[
        {c:['UNP-0142','Sin identificar','Caribe Freight Lines','2026-07-27 08:05','2','HLD-01','R. Soto','Requerida'],st:'warn',pill:'En espera de revisión'},
        {c:['UNP-0139','Retail Miami LLC','Flota propia','2026-07-26 15:40','1','REC-02','R. Soto','Requerida'],st:'warn',pill:'En espera de revisión'},
        {c:['UNP-0135','Distribuidora Caribe','Antillas Air Cargo','2026-07-25 11:20','3','B-04-15','C. Méndez','Completada'],st:'ok',pill:'Aceptada'},
        {c:['UNP-0131','Sin identificar','Desconocido','2026-07-24 09:10','1','HLD-01','R. Soto','Completada'],st:'bad',pill:'Rechazada'}]},
      panels:[{t:'Reglas de revisión',items:[{k:'Alerta',v:'Supervisor notificado de inmediato'},{k:'Ubicación',v:'Área temporal hasta identificar'},{k:'Propietario desconocido',v:'Retener y contactar al transportista'},{k:'Aceptación',v:'Requiere aprobación del supervisor'},{k:'Rechazo',v:'Motivo y evidencia registrados'}]}],
      note:'La mercancía sin orden permanece en área temporal y no puede ubicarse hasta confirmar un propietario.'
    },
    inspect: {
      title:'Inspección de mercancía', sub:'Verificación de cantidad, empaque y condición con evidencia fotográfica.',
      filters:['Todas','Pendientes','Aprobada','Aprobada con observaciones','Cuarentena','Dañada','Incompleta','Rechazada'],
      list:{t:'Inspecciones',exp:true,cols:['Referencia','Orden','Mercancía','Peso real','Dimensiones reales','Sellos','Fotos','Restringida','Diferencias documentales','Inspector','Resultado'],rows:[
        {c:['INS-3320','RCV-7708','20 paquetes','—— lbs','—— in','Intactos','4','No','—','C. Méndez'],st:'warn',pill:'Aprobada con observaciones'},
        {c:['INS-3318','RCV-7710','7 paquetes','—— lbs','—— in','Intactos','3','No','1 paquete faltante','C. Méndez'],st:'bad',pill:'Incompleta'},
        {c:['INS-3315','RCV-7712','12 paquetes','—— lbs','—— in','Intactos','2','No','—','R. Soto'],st:'ok',pill:'Aprobada'},
        {c:['INS-3311','UNP-0142','2 paquetes','—— lbs','—— in','Rotos','5','En revisión','Sin documentos','C. Herrera'],st:'info',pill:'Cuarentena'},
        {c:['INS-3306','RCV-7702','6 paquetes','—— lbs','—— in','Intactos','2','No','—','R. Soto'],st:'ok',pill:'Aprobada'}]},
      toggles:{t:'Verificaciones realizadas',items:[
        {k:'Cantidad verificada contra la orden',on:true},{k:'Condición del empaque verificada',on:true},
        {k:'Sellos de seguridad verificados',on:true},{k:'Peso y dimensiones reales capturados',on:true},
        {k:'Evidencia fotográfica adjunta',on:true},{k:'Verificación de producto restringido',on:true}]},
      form:{t:'Resultado de inspección · INS-3318',fields:[{l:'Resultado',ph:'Aprobada, cuarentena, rechazada…',span:1},{l:'Tipo de daño',ph:'Ninguno, húmedo, aplastado…',span:1},{l:'Comentarios internos',ph:'Hallazgos visibles solo para el equipo',span:2}],submit:'Registrar resultado',ok:'Resultado de inspección registrado y vinculado a la recepción.'},
      panels:[{t:'Efecto del resultado',items:[{k:'Aprobada',v:'Pasa a ubicación'},{k:'Aprobada con observaciones',v:'Ubicación con nota en el registro'},{k:'Cuarentena',v:'Va a HLD · movimientos bloqueados'},{k:'Dañada',v:'Va a DMG · se evalúa reclamo'},{k:'Incompleta',v:'Diferencia registrada · aprobación del supervisor'},{k:'Rechazada',v:'Devolución al transportista con evidencia'}]},
        {t:'Evidencia',items:[{k:'Fotos',v:'Mínimo 2 por inspección'},{k:'Peso',v:'Capturado desde la balanza'},{k:'Sellos',v:'Número y condición registrados'},{k:'Retención',v:'Según jurisdicción'}]}],
      note:'La mercancía restringida siempre requiere revisión de cumplimiento; un inspector no puede aprobarla por sí solo.'
    },
    labels: {
      title:'Etiquetado y reetiquetado', sub:'Códigos internos, tracking externo, impresión por lote e historial de etiquetas.',
      filters:['Todas','Etiquetas de paquete','Etiquetas de ubicación','Manejo especial','Reetiquetadas'],
      form:{t:'Generar etiquetas',fields:[{l:'Tipo de etiqueta',ph:'Paquete, ubicación, manejo especial',span:1},{l:'Cantidad',ph:'Número de etiquetas',span:1},{l:'Código interno',ph:'Se asigna automáticamente',span:1},{l:'Tracking externo',ph:'Número del transportista',span:1},{l:'Lote',ph:'Orden, pallet o zona',span:1},{l:'Motivo de reetiquetado',ph:'Obligatorio al reimprimir',span:1}],submit:'Generar e imprimir',ok:'Etiquetas generadas. Las etiquetas anteriores de estos artículos quedan inválidas.'},
      list:{t:'Etiquetas recientes',exp:true,cols:['Etiqueta','Tipo','Artículo','Código interno','Tracking externo','Impresa por','Hora','Estado'],rows:[
        {c:['LBL-91204','Paquete','PKG-88512','INT-88512','TR3-884512','R. Soto','09:15'],st:'ok',pill:'Válida'},
        {c:['LBL-91203','Manejo especial','PKG-88508','INT-88508','—','R. Soto','09:12'],st:'ok',pill:'Válida'},
        {c:['LBL-91198','Paquete','PKG-88499','INT-88499','TR3-884499','C. Méndez','08:40'],st:'bad',pill:'Invalidada'},
        {c:['LBL-91190','Ubicación','B-04-12','—','—','C. Méndez','07:55'],st:'ok',pill:'Válida'}]},
      hist:{t:'Historial de reetiquetado',cols:['Fecha','Artículo','Etiqueta anterior','Etiqueta nueva','Motivo','Usuario'],rows:[
        {c:['2026-07-27 08:41','PKG-88499','LBL-91198','LBL-91205','Etiqueta dañada','C. Méndez']},
        {c:['2026-07-26 14:12','PKG-88420','LBL-91102','LBL-91140','Código interno incorrecto','R. Soto']},
        {c:['2026-07-25 10:30','PKG-88377','LBL-90980','LBL-91011','Reempacado tras consolidación','C. Méndez']}]},
      note:'Reimprimir una etiqueta invalida la anterior: el código antiguo se conserva en el historial y se rechaza al escanear.'
    },
    putaway: {
      title:'Ubicación y almacenamiento', sub:'Ubicación recomendada con motivos, confirmación por escaneo y cadena de custodia.',
      scan:{t:'Confirmar ubicación por escaneo',hint:'Escanee el paquete y luego la ubicación',ph:'Escanee paquete o ubicación',action:'Confirmar escaneo',ok:'Movimiento confirmado',okLabel:'Confirmado',failLabel:'Ubicación incorrecta',empty:'Escanee primero el paquete.',now:'ahora',
        recent:[{code:'PKG-88512 → B-04-14',at:'09:16',ok:true},{code:'PKG-88511 → A-01-03',at:'09:15',ok:true},{code:'PKG-88508 → C-02-07',at:'09:13',ok:false}]},
      suggest:{t:'Ubicaciones recomendadas',exp:true,cols:['Paquete','Mercancía','Peso','Dimensiones','Ubicación recomendada','Por qué','Alternativa','Estado'],rows:[
        {c:['PKG-88512','General','—— lbs','—— in','B-04-14','Capacidad disponible · más cerca de picking','B-04-16'],st:'ok',pill:'Recomendada'},
        {c:['PKG-88511','Ligera','—— lbs','—— in','A-01-03','Peso dentro del límite del estante','A-01-05'],st:'ok',pill:'Recomendada'},
        {c:['PKG-88508','Pesada','—— lbs','—— in','C-02-07','Única zona que admite este peso','C-02-09'],st:'warn',pill:'Requiere montacargas'},
        {c:['PKG-88505','Perecedera','—— lbs','—— in','D-01-02','Cadena de frío · personal certificado','D-01-04'],st:'info',pill:'Zona restringida'}]},
      panels:[{t:'Por qué esta ubicación',items:[{k:'Peso y dimensiones',v:'Dentro del límite de la posición'},{k:'Capacidad disponible',v:'Confirmada al momento del escaneo'},{k:'Restricciones',v:'Tipo de mercancía permitido en la zona'},{k:'Distancia',v:'Más cerca del área de picking'},{k:'Anulación',v:'Permitida con motivo registrado'}]},
        {t:'Cadena de custodia',items:[{k:'Entrega',v:'R. Soto · recepción'},{k:'Recibe',v:'C. Méndez · almacenamiento'},{k:'Ubicación',v:'B-04-14'},{k:'Dispositivo',v:'Escáner SC-04'},{k:'Registro',v:'Inmutable'}]}],
      hist:{t:'Historial de movimientos',cols:['Fecha','Paquete','Desde','Hacia','Usuario','Dispositivo'],rows:[
        {c:['2026-07-27 09:16','PKG-88512','REC-01','B-04-14','C. Méndez','SC-04']},
        {c:['2026-07-27 09:15','PKG-88511','REC-01','A-01-03','C. Méndez','SC-04']},
        {c:['2026-07-27 09:13','PKG-88508','REC-01','C-02-07','C. Méndez','SC-04']},
        {c:['2026-07-27 08:58','PKG-88505','INS-02','D-01-02','L. Rosario','SC-02']}]},
      note:'Un escaneo en una ubicación distinta a la recomendada se marca como ubicación incorrecta y requiere confirmación.'
    }
  };
})();
