// Driver app (21–30) — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.drv = {
    shell: { app:'App del conductor', driver:'E. Rivera', vehicle:'Van 04 · PR-8842', hub:'Hub San Juan', online:'Disponible', offline:'No disponible', syncOn:'Sincronizado', syncOff:'Sin conexión · 3 acciones en cola', signout:'Cerrar sesión' },
    nav: { dash:'Ruta de hoy', routes:'Mis rutas', scan:'Escanear', incidents:'Incidencias', profile:'Perfil' },
    common: { gps:'GPS', timestamp:'Fecha y hora', photo:'Foto', addPhoto:'Tomar foto', signature:'Firma', signHere:'Firme aquí', clear:'Limpiar', notes:'Notas', notesPh:'Observaciones de la parada', save:'Guardar', submit:'Enviar', cancel:'Cancelar', back:'Atrás', required:'Complete los campos requeridos.', savedOffline:'Guardado localmente. Se sincronizará al recuperar conexión.', capturedAt:'Capturado', condition:'Condición del paquete', conditions:['Buena','Empaque abierto','Dañado'], qty:'Cantidad de piezas', call:'Llamar', message:'Mensaje', navigate:'Navegar', eta:'Llegada estimada', distance:'Distancia', duration:'Duración', stops:'Paradas', vehicle:'Vehículo', status:'Estado', audit:'Registro de auditoría' },
    dash: {
      title:'Ruta de hoy', date:'Lunes, 27 de julio', start:'Iniciar ruta', pause:'Pausar ruta', resume:'Continuar ruta', complete:'Completar ruta',
      kpis:[{l:'Recogidos pendientes',v:'4'},{l:'Entregas pendientes',v:'7'},{l:'Paradas completadas',v:'11'},{l:'Paradas retrasadas',v:'2'}],
      nextT:'Siguiente parada', alertsT:'Alertas e incidencias',
      alerts:[{t:'Parada 13 retrasada',d:'Ventana de entrega vencida hace 22 min.'},{t:'Incidencia abierta CS-0231',d:'Mercancía dañada · esperando instrucciones.'}],
      progress:'Progreso de la ruta', started:'Ruta iniciada', notStarted:'Ruta sin iniciar'
    },
    routes: {
      title:'Mis rutas', searchPh:'Buscar por ruta, ciudad o fecha',
      tabs:['Hoy','Próximas','Completadas'],
      cols:['Ruta','Fecha','Paradas','Duración','Vehículo','Estado'],
      empty:'No hay rutas en esta sección.',
      items:[
        {id:'RT-2607-A',date:'27 jul',stops:'18',dur:'6 h 20 m',veh:'Van 04',st:'En curso'},
        {id:'RT-2707-B',date:'28 jul',stops:'15',dur:'5 h 40 m',veh:'Van 04',st:'Programada'},
        {id:'RT-2807-C',date:'29 jul',stops:'21',dur:'7 h 10 m',veh:'Van 07',st:'Programada'},
        {id:'RT-2507-A',date:'26 jul',stops:'16',dur:'5 h 55 m',veh:'Van 04',st:'Completada'},
        {id:'RT-2407-A',date:'25 jul',stops:'19',dur:'6 h 45 m',veh:'Van 04',st:'Completada'}
      ]
    },
    route: {
      title:'Detalle de ruta', mapT:'Mapa de ruta', instructionsT:'Instrucciones de ruta',
      instructions:'Salga del hub por la PR-22 hacia el este. Complete los recogidos comerciales antes de las 11:00 a.m. y luego continúe con las entregas residenciales en orden.',
      reorder:'Reordenar paradas', reorderLocked:'Reordenar requiere autorización de operaciones.', reorderOn:'Autorizado por operaciones',
      moveUp:'Subir', moveDown:'Bajar', totals:'Totales de ruta',
      types:{pickup:'Recogido',delivery:'Entrega'},
      states:{done:'Completada',next:'Siguiente',pending:'Pendiente',late:'Retrasada'}
    },
    stop: {
      title:'Detalle de parada', instructionsT:'Instrucciones de entrega',
      instructions:'Entregar en el muelle de carga posterior. Solicitar al supervisor de turno.',
      pkgT:'Información del paquete', pkg:'3 piezas · 148 lbs · Consolidado',
      completePickup:'Confirmar recogido', completeDelivery:'Confirmar entrega', failed:'Entrega fallida'
    },
    scan: {
      title:'Escanear paquete', hint:'Alinee el código de barras o QR dentro del marco.',
      manual:'Ingreso manual', manualPh:'TR3S-0000-0000', scanBtn:'Verificar código',
      verified:'Paquete verificado y asignado a esta parada.',
      invalid:'Código inválido. Verifique el número de guía.',
      duplicate:'Este paquete ya fue escaneado en esta ruta.',
      historyT:'Historial de escaneos', queueT:'Cola sin conexión', queueNote:'Se enviará automáticamente al restablecer la conexión.',
      history:[{id:'TR3S-4587-8821',t:'09:14',st:'Verificado'},{id:'TR3S-4587-8790',t:'09:41',st:'Verificado'},{id:'TR3S-4587-8744',t:'10:02',st:'En cola'}]
    },
    pickup: {
      title:'Confirmación de recogido', received:'Confirmo que recibí la mercancía',
      senderName:'Nombre del remitente', senderPh:'Nombre de quien entrega',
      done:'Recogido confirmado y registrado con GPS y hora.'
    },
    delivery: {
      title:'Confirmación de entrega', recipient:'Nombre del receptor', recipientPh:'Nombre de quien recibe',
      gpsVerified:'Ubicación verificada dentro del radio de entrega',
      receipt:'Comprobante de entrega', receiptBtn:'Generar comprobante',
      done:'Entrega completada. Comprobante disponible para el cliente.'
    },
    failed: {
      title:'Entrega fallida', reasonT:'Motivo estandarizado',
      reasons:['Receptor no disponible','Dirección incorrecta','Acceso denegado','Receptor rechazó la entrega','Ubicación insegura','Paquete dañado','Pago pendiente','Otro motivo documentado'],
      photoRequired:'Se requiere foto para este motivo.',
      nextT:'Instrucción siguiente', next:['Reprogramar entrega','Devolver al hub'],
      done:'Intento fallido registrado. Operaciones fue notificada.'
    },
    incident: {
      title:'Reportar incidencia', catT:'Categoría',
      cats:['Problema del vehículo','Accidente','Daño al paquete','Preocupación de seguridad','Obstrucción de ruta','Disputa con cliente','Excepción de entrega'],
      refT:'Referencia de envío o ruta', refPh:'TR3S-0000-0000 o RT-0000-A',
      descT:'Descripción', descPh:'Describa lo ocurrido',
      sevT:'Nivel de severidad', sev:['Baja','Media','Alta','Crítica'],
      emergency:'Contactar emergencias', submit:'Enviar a operaciones',
      done:'Incidencia enviada a operaciones. Caso CS-0232 abierto.',
      openT:'Mis incidencias',
      open:[{id:'CS-0231',t:'Mercancía dañada',ship:'TR3S-4587-8744',when:'25 jul · 10:12',st:'En revisión',sev:'Media'}]
    },
    profile: {
      title:'Perfil y documentos', personalT:'Información personal',
      name:'Nombre completo', id:'ID de empleado', phone:'Teléfono', email:'Correo',
      photoT:'Fotografía del conductor', vehicleT:'Vehículo asignado',
      docsT:'Documentos', docs:[
        {t:'Licencia de conducir',n:'PR-4471882',exp:'Vence 14 mar, 2028',ok:true},
        {t:'Seguro del vehículo',n:'POL-99412',exp:'Vence 02 sep, 2026',ok:true},
        {t:'Inspección del vehículo',n:'INSP-2026-04',exp:'Vence 18 ago, 2026',ok:false}
      ],
      expSoon:'Por vencer', valid:'Vigente',
      trainingT:'Capacitación', training:[{t:'Manejo defensivo',st:'Completada'},{t:'Manejo de carga',st:'Completada'},{t:'Protocolo de incidencias',st:'Pendiente'}],
      emergencyT:'Contacto de emergencia', emergency:'María Rivera · +1 787 555 0184',
      langT:'Idioma preferido', securityT:'Seguridad',
      security:['Cambiar contraseña','Autenticación en dos pasos','Dispositivos autorizados']
    }
  };
})();
