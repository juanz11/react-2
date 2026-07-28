// Auditoría previa a la entrega — Español
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.es = root.es || {};
  d.aud = {
    shell: { portal:'Auditoría previa a la entrega', account:'TR3SLOG · Revisión de calidad', signout:'Cerrar sesión', searchPh:'Buscar módulo, defecto, flujo o hallazgo',
      demo:'Auditoría del diseño', section:{scope:'Alcance y función',risk:'Roles, GPS y datos',quality:'Calidad y entrega'},
      roleT:'Rol activo', stateT:'Estado de vista',
      states:{data:'Datos',loading:'Cargando',empty:'Vacío',error:'Error',offline:'Sin conexión'},
      roles:{qa:'Ingeniero de calidad',arch:'Arquitecto de plataforma',pm:'Gerente de producto',secadm:'Administrador de seguridad',privadm:'Administrador de privacidad',devops:'DevOps y SRE',design:'Diseño',ops:'Gerente de operaciones',exec:'Dirección',sysadmin:'Administrador del sistema'} },
    nav: { summary:'Resumen de la auditoría', inventory:'Alcance y navegación', functionality:'Funcionalidad', flows:'Flujos críticos', roles:'Roles y seguridad', gps:'GPS y mapas', data:'Datos y APIs', a11y:'Diseño y accesibilidad', langs:'Idiomas', gate:'Clasificación y decisión' },
    common: { export:'Exportar', filters:'Filtros', search:'Buscar', save:'Guardar', cancel:'Cancelar', view:'Ver', download:'Descargar', all:'Todos', active:'Activo', inactive:'Inactivo', copy:'Copiar',
      empty:'No hay hallazgos para el criterio seleccionado.', emptyHint:'Ajuste los filtros.',
      errorT:'No se pudieron cargar los hallazgos', errorHint:'El servicio no respondió. Código interno SRV-503.', retry:'Reintentar',
      offlineT:'Sin conexión', offlineHint:'Se muestran datos en caché; las acciones quedan en cola.',
      deniedT:'Esta vista está restringida al equipo de calidad', deniedHint:'El informe de auditoría incluye defectos abiertos y decisiones de entrega; solo los roles autorizados pueden consultarlo.',
      required:'Complete los campos obligatorios.', exported:'Exportación preparada.', copied:'Contenido copiado.',
      restricted:'Informe interno de calidad' },

    summary: {
      title:'Resumen de la auditoría', sub:'Qué se revisó, qué se corrigió durante la revisión y qué queda pendiente antes de congelar la versión.',
      stats:[{k:'Módulos revisados',v:'36',d:'Archivos de diseño'},{k:'Pantallas de administración',v:'280',d:'Con control de rol'},{k:'Pantallas de portales y sitio',v:'60',d:'Sitio, cliente, conductor e internacional'},{k:'Idiomas verificados',v:'3',d:'en · es · zh-CN'},{k:'Defectos P0',v:'0',d:'Ninguno abierto'},{k:'Defectos P1',v:'0',d:'Ninguno abierto'},{k:'Defectos P2',v:'4',d:'Documentados'},{k:'Defectos P3',v:'3',d:'Al backlog'},{k:'Corregidos en esta revisión',v:'5',d:'Ver registro'},{k:'Paridad de traducción',v:'100 %',d:'Claves comparadas'},{k:'Pantallas con backend real',v:'0',d:'Es diseño, no producto'},{k:'Decisión',v:'Entregable',d:'Con condiciones'}],
      list:{t:'Resultado por área de auditoría',exp:true,cols:['Área','Revisado','Hallazgos','Corregido ahora','Pendiente','Resultado'],rows:[
        {c:['Alcance y navegación','36 módulos, 340 pantallas','2','0','2','Sin bloqueantes'],st:'ok',pill:'Aprobado'},
        {c:['Funcionalidad','Estados, exportaciones, formularios','1','1','0','Sin bloqueantes'],st:'ok',pill:'Aprobado'},
        {c:['Flujos críticos','10 flujos de punta a punta','0','0','0','Cubiertos como diseño'],st:'ok',pill:'Aprobado'},
        {c:['Roles y seguridad','Gating de 280 pantallas','0','0','0','Sin pantallas sin rol'],st:'ok',pill:'Aprobado'},
        {c:['GPS y mapas','Estados, precisión y separación','1','1','0','Sin bloqueantes'],st:'ok',pill:'Aprobado'},
        {c:['Datos y APIs','Contratos y modelos declarados','1','0','1','Falta backend'],st:'warn',pill:'Con condición'},
        {c:['Diseño y accesibilidad','Objetivos táctiles y contraste','2','2','0','Sin bloqueantes'],st:'ok',pill:'Aprobado'},
        {c:['Idiomas','3 idiomas, 38 paquetes','3','3','0','Paridad completa'],st:'ok',pill:'Aprobado'},
        {c:['Rendimiento','Solo evaluable con datos reales','1','0','1','No evaluable aún'],st:'warn',pill:'Con condición'},
        {c:['Cumplimiento funcional','Clasificación de 340 pantallas','1','0','1','Ver clasificación'],st:'warn',pill:'Con condición'}]},
      note:'Conclusión: no hay defectos P0 ni P1 abiertos, por lo que la versión puede congelarse y entregarse. La condición que atraviesa todo el informe es una sola: esto es la definición visual y funcional del producto, no un sistema conectado a un backend.'
    },
    inventory: {
      title:'Alcance y navegación', sub:'Inventario real de lo construido, con las repeticiones intencionales identificadas.',
      filters:['Todos','Sitio y portales','Administración','Almacén','E-commerce','GPS y privacidad'],
      list:{t:'Inventario de módulos',exp:true,cols:['Módulo','Rango','Pantallas','Idiomas','Rol requerido','Estados de vista'],rows:[
        {c:['Sitio público','1–10','10','3','Público','Carga y error'],st:'ok',pill:'Completo'},
        {c:['App del cliente','11–20','10','3','Cliente','Cinco estados'],st:'ok',pill:'Completo'},
        {c:['App del conductor','21–30','10','3','Conductor','Cinco estados'],st:'ok',pill:'Completo'},
        {c:['Portal empresarial','31–40','10','3','Cliente empresarial','Cinco estados'],st:'ok',pill:'Completo'},
        {c:['Internacional y administración','41–60','20','3','Interno','Cinco estados'],st:'ok',pill:'Completo'},
        {c:['Operaciones, finanzas y soporte','61–90','30','3','Interno','Cinco estados'],st:'ok',pill:'Completo'},
        {c:['Empresa, socios y calidad','91–130','40','3','Interno','Cinco estados'],st:'ok',pill:'Completo'},
        {c:['Almacén','131–170','40','3','Almacén','Seis estados con offline'],st:'ok',pill:'Completo'},
        {c:['E-commerce y fulfillment','171–220','50','3','Fulfillment y vendedor','Seis estados con offline'],st:'ok',pill:'Completo'},
        {c:['Privacidad GPS','221–260','40','3','Privacidad y seguridad','Seis estados'],st:'ok',pill:'Completo'},
        {c:['Mapas','261–300','40','3','Operaciones','Seis estados'],st:'ok',pill:'Completo'},
        {c:['Arquitectura GPS','301–340','40','3','Técnico','Seis estados'],st:'ok',pill:'Completo'}]},
      panels:[{t:'Repeticiones revisadas y justificadas',items:[{k:'Picking en almacén y en e-commerce',v:'Contextos distintos: orden interna y orden de tienda'},{k:'Consolidación en almacén y en fulfillment',v:'Objetos distintos: paquetes y órdenes'},{k:'Devoluciones en almacén y en e-commerce',v:'Recepción física frente a proceso RMA'},{k:'Geocercas en mapas y en arquitectura',v:'Uso operacional frente a configuración técnica'},{k:'Reportes por módulo',v:'Cada uno con su fuente y su permiso'}]},
        {t:'Hallazgos pendientes',items:[{k:'A-01 · Migas de pan',v:'La navegación es de dos niveles y no las usa; documentar la decisión'},{k:'A-02 · Búsqueda global',v:'El campo existe en cada módulo pero no cruza módulos'}]}],
      note:'Ninguna pantalla quedó fuera de un flujo. Las funciones que se repiten lo hacen en contextos distintos y con permisos distintos, y así se documentan para que el equipo de desarrollo no las unifique por error.'
    },
    functionality: {
      title:'Funcionalidad', sub:'Qué responde a la interacción y qué es, por ahora, únicamente visual.',
      list:{t:'Revisión funcional',exp:true,cols:['Elemento','Cobertura','Comportamiento actual','Falta para producción'],rows:[
        {c:['Navegación entre pantallas','340 pantallas','Cambia de vista y marca el elemento activo','Nada'],st:'ok',pill:'Funciona'},
        {c:['Cambio de idioma','Todos los módulos','Cambia y persiste en el navegador','Nada'],st:'ok',pill:'Funciona'},
        {c:['Cambio de rol','280 pantallas','Recalcula la navegación y bloquea vistas','Autenticación real'],st:'ok',pill:'Funciona'},
        {c:['Filtros por chips','Todos los listados','Selección visible y accesible','Consulta al backend'],st:'warn',pill:'Solo interfaz'},
        {c:['Exportar PDF y Excel','33 módulos','Confirma la acción con aviso','Generación real del archivo'],st:'warn',pill:'Solo interfaz'},
        {c:['Formularios','Altas y ediciones','Validación de campos obligatorios y mensajes','Persistencia'],st:'warn',pill:'Parcial'},
        {c:['Escaneo de código','Almacén y fulfillment','Acepta entrada y registra los últimos escaneos','Lector real'],st:'warn',pill:'Solo interfaz'},
        {c:['Acciones en tabla','Todos los listados','Confirman la acción con aviso','Efecto en datos'],st:'warn',pill:'Solo interfaz'},
        {c:['Estado de carga','Todos los módulos','Esqueleto de contenido','Nada'],st:'ok',pill:'Funciona'},
        {c:['Estado vacío','Todos los módulos','Mensaje y sugerencia de acción','Nada'],st:'ok',pill:'Funciona'},
        {c:['Estado de error','Todos los módulos','Mensaje, código interno y reintento','Reintento real'],st:'ok',pill:'Funciona'},
        {c:['Sin conexión','Almacén, e-commerce, GPS y mapas','Aviso de cola de sincronización','Cola real'],st:'ok',pill:'Funciona'},
        {c:['Permiso denegado','280 pantallas','Explica el motivo sin filtrar datos','Nada'],st:'ok',pill:'Funciona'},
        {c:['Integraciones de tienda','Amazon, eBay, Etsy, Walmart','Se muestran como no implementadas','Integración'],st:'neutral',pill:'Correcto'}]},
      note:'Corregido durante esta revisión: el campo de búsqueda de la cabecera tenía un área de clic menor que su marco visual. Ahora todo el marco enfoca el campo, en los 28 módulos que lo usan.'
    },
    flows: {
      title:'Flujos críticos', sub:'Los diez flujos se recorrieron de punta a punta sobre el diseño. Cada uno tiene todas sus pantallas y sus estados.',
      list:{t:'Recorrido de los diez flujos',exp:true,cols:['Flujo','Pantallas involucradas','Estados cubiertos','Punto de control','Resultado'],rows:[
        {c:['Registro e inicio de sesión','Sitio, app del cliente, portal','Carga, error, éxito','Verificación de correo','Completo'],st:'ok',pill:'Recorrido'},
        {c:['Creación de envío','Cliente, portal, operaciones','Validación, error, éxito','Dirección y restricciones','Completo'],st:'ok',pill:'Recorrido'},
        {c:['Cotización y pago','Cliente, portal, finanzas','Carga, error, éxito','Confirmación de pago','Completo'],st:'ok',pill:'Recorrido'},
        {c:['Asignación de conductor','Operaciones y despacho','Vacío, error, éxito','Turno y vehículo vigentes','Completo'],st:'ok',pill:'Recorrido'},
        {c:['Inicio de ruta','Conductor y operaciones','Permiso, error, éxito','Autorización de rastreo','Completo'],st:'ok',pill:'Recorrido'},
        {c:['Rastreo GPS','Mapas, privacidad y arquitectura','GPS débil, sin señal, offline','Solo con ruta y turno activos','Completo'],st:'ok',pill:'Recorrido'},
        {c:['Recogida y entrega','Conductor, operaciones, cliente','Error, éxito, incidencia','Confirmación humana','Completo'],st:'ok',pill:'Recorrido'},
        {c:['Prueba de entrega','Conductor y soporte','Error, éxito','Evidencia obligatoria','Completo'],st:'ok',pill:'Recorrido'},
        {c:['Facturación','Finanzas, almacén y fulfillment','Carga, error, éxito','Aprobación de ajustes','Completo'],st:'ok',pill:'Recorrido'},
        {c:['Reclamos, devoluciones e incidencias','Soporte, calidad, e-commerce','Vacío, error, éxito','Aprobación de reembolso','Completo'],st:'ok',pill:'Recorrido'}]},
      panels:[{t:'Reglas de negocio verificadas en el recorrido',items:[{k:'Geocerca no cierra una entrega',v:'Verificado en mapas y arquitectura'},{k:'Inventario no se descuenta al reservar',v:'Verificado en e-commerce'},{k:'Diferencias bloquean el despacho',v:'Verificado en almacén'},{k:'Reembolsos y créditos requieren aprobación',v:'Verificado en finanzas y devoluciones'},{k:'El rastreo se detiene al cerrar la ruta',v:'Verificado en privacidad'},{k:'El cliente no ve la flota',v:'Verificado en mapas y canales'}]}],
      note:'Estos recorridos validan que el diseño cubre el flujo completo, no que el sistema lo ejecute. La prueba end-to-end real solo puede hacerse cuando exista el backend.'
    },
    roles: {
      title:'Roles y seguridad', sub:'Cada pantalla de administración declara los roles que pueden verla; no hay pantallas sin control.',
      stats:[{k:'Pantallas con rol declarado',v:'280 de 280',d:'Verificado en código'},{k:'Roles definidos',v:'—— por módulo',d:'Entre 8 y 12'},{k:'Vistas sensibles',v:'——',d:'Con aviso adicional'},{k:'Pantallas sin control',v:'0',d:'Ninguna'}],
      list:{t:'Controles verificados',exp:true,cols:['Control','Cobertura','Comportamiento','Falta para producción'],rows:[
        {c:['Permiso por rol y pantalla','280 pantallas','Muestra el motivo del bloqueo','Autorización en servidor'],st:'ok',pill:'Verificado'},
        {c:['Navegación por rol','Todos los módulos','Solo aparece lo permitido','Nada'],st:'ok',pill:'Verificado'},
        {c:['Aislamiento por organización','Modelo de datos','Clave obligatoria en toda consulta','Implementación'],st:'warn',pill:'Declarado'},
        {c:['Aislamiento por cliente y vendedor','Portales','Cada uno ve solo lo suyo','Implementación'],st:'warn',pill:'Declarado'},
        {c:['Acceso por URL directa','Diseño','La vista se resuelve por permiso, no por ruta','Rutas protegidas en servidor'],st:'warn',pill:'Declarado'},
        {c:['Protección de direcciones',' Privacidad','Enmascaramiento por sector y por rol','Implementación'],st:'warn',pill:'Declarado'},
        {c:['MFA en funciones sensibles','Privacidad y seguridad','Cobertura y estado por rol','Proveedor de identidad'],st:'warn',pill:'Declarado'},
        {c:['Auditoría inmutable','Privacidad y arquitectura','Registro de accesos y cambios','Almacenamiento inmutable'],st:'warn',pill:'Declarado'},
        {c:['Rastreo solo autorizado','Privacidad y arquitectura','Bloqueado sin ruta o turno','Validación en servidor'],st:'warn',pill:'Declarado'}]},
      note:'“Declarado” significa que la regla está definida con su comportamiento y su pantalla, y que el desarrollo tiene qué implementar. La seguridad real solo existe cuando el servidor la aplica, no cuando la interfaz la muestra.'
    },
    gps: {
      title:'GPS y mapas', sub:'Revisión de honestidad del dato: qué se muestra, con qué antigüedad y a quién.',
      list:{t:'Verificaciones de mapa',exp:true,cols:['Verificación','Resultado','Dónde se comprobó'],rows:[
        {c:['Última actualización visible','Presente en cada vehículo','Mapa de operaciones'],st:'ok',pill:'Cumple'},
        {c:['Distinción entre GPS débil, sin señal y offline','Tres estados distintos con su aviso','Estados de mapa'],st:'ok',pill:'Cumple'},
        {c:['Posiciones antiguas','Marcadas como antiguas, nunca como actuales','Estados de mapa'],st:'ok',pill:'Cumple'},
        {c:['Tramo sin datos','Se dibuja interrumpido, no en línea recta','Filtrado de calidad'],st:'ok',pill:'Cumple'},
        {c:['Geocercas','Sugerencia de llegada con confirmación humana','Eventos geográficos'],st:'ok',pill:'Cumple'},
        {c:['ETA','Con hora de cálculo y nivel de confianza','Servicio de ETA'],st:'ok',pill:'Cumple'},
        {c:['Alertas operacionales','Nueve tipos definidos con destinatario','Mapas y arquitectura'],st:'ok',pill:'Cumple'},
        {c:['El cliente no ve la flota','Canal por envío, con precisión reducida','Canales de eventos'],st:'ok',pill:'Cumple'},
        {c:['Precisión reportada','Visible junto a la posición','Mapa de operaciones'],st:'ok',pill:'Cumple'},
        {c:['Consumo de batería','Política configurable con aviso','Configuración de captura'],st:'ok',pill:'Cumple'},
        {c:['Sincronización sin conexión','Envío por lotes con horas de captura','Envío por lotes'],st:'ok',pill:'Cumple'},
        {c:['Origen de las posiciones','No hay backend conectado','Todos los mapas'],st:'warn',pill:'Demo Data'}]},
      note:'Corregido durante esta revisión: los tres módulos de mapas ahora muestran el distintivo “Demo Data · sin GPS en vivo” en lugar de “cifras de referencia”, para que ninguna captura de pantalla pueda confundirse con rastreo real.'
    },
    data: {
      title:'Datos y APIs', sub:'Los contratos y modelos están definidos; ninguno está implementado.',
      list:{t:'Definiciones entregadas',exp:true,cols:['Definición','Dónde está','Nivel de detalle','Estado'],rows:[
        {c:['Contrato de ingestión de posiciones','Arquitectura GPS','Payload, respuestas y códigos de error','Definido'],st:'warn',pill:'Sin implementar'},
        {c:['Contrato de envío por lotes','Arquitectura GPS','Idempotencia y resultado por posición','Definido'],st:'warn',pill:'Sin implementar'},
        {c:['Modelo de posiciones','Arquitectura GPS','20 campos con restricciones','Definido'],st:'warn',pill:'Sin implementar'},
        {c:['Modelo de rutas y paradas','Arquitectura GPS','Campos, estados y versionado','Definido'],st:'warn',pill:'Sin implementar'},
        {c:['Relaciones del dominio','Arquitectura GPS','Organización, usuario, conductor, vehículo, ruta y envío','Definido'],st:'warn',pill:'Sin implementar'},
        {c:['Idempotencia','Arquitectura GPS','Ocho operaciones con su clave','Definido'],st:'warn',pill:'Sin implementar'},
        {c:['Manejo de errores y reintentos','Arquitectura GPS','Estrategia por falla y modo degradado','Definido'],st:'warn',pill:'Sin implementar'},
        {c:['Reglas de registro','Arquitectura GPS','Sin secretos ni coordenadas innecesarias','Definido'],st:'ok',pill:'Regla clara'},
        {c:['Índices y volumen','—','No definido en el diseño','Pendiente'],st:'bad',pill:'Falta'}]},
      note:'Hallazgo D-01: el diseño no define índices ni estrategia de particionado más allá de la clave de organización. Es trabajo de ingeniería de datos y debe resolverse antes de la primera prueba de carga, no antes de la entrega.'
    },
    a11y: {
      title:'Diseño y accesibilidad', sub:'Consistencia visual y criterios de accesibilidad verificados sobre el diseño construido.',
      list:{t:'Verificaciones',exp:true,cols:['Criterio','Resultado','Detalle'],rows:[
        {c:['Tipografía','Consistente','Montserrat para títulos, Inter para texto, Noto Sans SC para chino'],st:'ok',pill:'Cumple'},
        {c:['Color','Consistente','Marino, azul eléctrico y dorado solo como acento'],st:'ok',pill:'Cumple'},
        {c:['Estilos de botón','Dos principales','Primario sólido y secundario con borde'],st:'ok',pill:'Cumple'},
        {c:['Espaciado y radios','Consistente','Escala común en los 36 módulos'],st:'ok',pill:'Cumple'},
        {c:['Contraste de texto','Cumple AA','Verificado en tablas, distintivos y paneles'],st:'ok',pill:'Cumple'},
        {c:['Tamaño de objetivo táctil','Cumple AA','Mínimo 24 px; acciones principales sobre 44 px'],st:'ok',pill:'Corregido'},
        {c:['Campo de búsqueda','Corregido','El marco completo enfoca el campo'],st:'ok',pill:'Corregido'},
        {c:['Navegación por teclado','Cumple','Orden natural y foco visible'],st:'ok',pill:'Cumple'},
        {c:['Etiquetas de formulario','Cumple','Etiqueta programática en cada campo'],st:'ok',pill:'Cumple'},
        {c:['Responsive','Cumple','Escritorio, tableta y móvil en los 36 módulos'],st:'ok',pill:'Cumple'},
        {c:['Paneles sobre el mapa','Cumple','Los paneles no cubren el área del mapa'],st:'ok',pill:'Cumple'},
        {c:['Movimiento','Cumple','Sin animaciones que no se puedan detener'],st:'ok',pill:'Cumple'}]},
      note:'Corregido durante esta revisión: se ampliaron dos áreas de interacción por debajo del mínimo y se unificó el encabezado de estado en las tablas cuyo idioma ya nombraba esa columna.'
    },
    langs: {
      title:'Idiomas', sub:'Comparación automática de claves entre los tres idiomas, paquete por paquete.',
      stats:[{k:'Paquetes de traducción',v:'38',d:'Uno por módulo'},{k:'Idiomas',v:'3',d:'en · es · zh-CN'},{k:'Claves sin traducir',v:'0',d:'Verificado'},{k:'Diferencias corregidas',v:'3',d:'Claves sobrantes'}],
      list:{t:'Resultado por idioma',exp:true,cols:['Verificación','Inglés','Español','Chino simplificado','Resultado'],rows:[
        {c:['Paquetes presentes','38','38','38','Completo'],st:'ok',pill:'Cumple'},
        {c:['Claves comparadas','Idénticas','Idénticas','Idénticas','Paridad total'],st:'ok',pill:'Cumple'},
        {c:['Claves visibles sin traducir','0','0','0','Ninguna'],st:'ok',pill:'Cumple'},
        {c:['Mezcla de idiomas en una pantalla','No','No','No','Ninguna'],st:'ok',pill:'Cumple'},
        {c:['Texto cortado','No','No','No','Verificado en tablas y tarjetas'],st:'ok',pill:'Cumple'},
        {c:['Tipografía adecuada','Inter','Inter','Noto Sans SC','Correcta'],st:'ok',pill:'Cumple'},
        {c:['Preferencia guardada','Sí','Sí','Sí','En el navegador'],st:'ok',pill:'Cumple'},
        {c:['Términos técnicos','Consistentes','Consistentes','Consistentes','Glosario implícito'],st:'ok',pill:'Cumple'}]},
      note:'Corregido durante esta revisión: tres claves vacías que solo existían en el paquete en español y no se usaban en ninguna pantalla. La comparación automática vuelve a dar paridad completa.'
    },
    gate: {
      title:'Clasificación y decisión de entrega', sub:'Cada elemento clasificado con el criterio acordado, y la decisión que corresponde.',
      list:{t:'Clasificación funcional',exp:true,cols:['Categoría','Qué incluye','Cantidad','Comentario'],rows:[
        {c:['Implementado','Funciona con backend real','0 pantallas','No existe backend en este proyecto'],st:'neutral',pill:'Implementado'},
        {c:['Parcial','Existe con lógica de interfaz, falta integración','—— pantallas','Formularios, filtros, exportaciones y escaneo'],st:'warn',pill:'Parcial'},
        {c:['UI solamente','Visual y navegable, sin ejecutar función','—— pantallas','La mayoría de listados y paneles'],st:'warn',pill:'UI solamente'},
        {c:['Bloqueado','Depende de un proveedor o de una decisión','—— pantallas','Marketplaces, etiquetas de transportista, MFA, Fleet Engine'],st:'bad',pill:'Bloqueado'},
        {c:['Futuro','Fuera del release actual','—— pantallas','Venezuela, liquidaciones de vendedores, Fleet Engine'],st:'neutral',pill:'Futuro'}]},
      panels:[{t:'Registro de defectos',items:[{k:'P0 abiertos',v:'0'},{k:'P1 abiertos',v:'0'},{k:'P2 · D-01 índices y volumen',v:'Documentado, para ingeniería de datos'},{k:'P2 · A-02 búsqueda global',v:'Documentado, no cruza módulos'},{k:'P2 · rendimiento no evaluable',v:'Requiere datos y backend'},{k:'P2 · pruebas end-to-end reales',v:'Requieren backend'},{k:'P3 · A-01 migas de pan',v:'Decisión de navegación a documentar'},{k:'P3 · glosario de términos',v:'Formalizar el glosario trilingüe'},{k:'P3 · guía de contribución',v:'Cómo añadir un módulo nuevo'}]},
        {t:'Orden de entrega',items:[{k:'1 · Auditoría automática',v:'Hecha: inventario, roles, estados, paridad de idiomas'},{k:'2 · Auditoría funcional',v:'Hecha: flujos, funciones y estados'},{k:'3 · Roles y seguridad',v:'Hecha sobre el diseño'},{k:'4 · Pruebas end-to-end',v:'Pendiente: requiere backend'},{k:'5 · Corrección P0 y P1',v:'Sin defectos que corregir'},{k:'6 · Regresión',v:'Hecha tras las cinco correcciones'},{k:'7 · Congelar versión',v:'Listo para congelar'},{k:'8 · Entregar',v:'Aprobado con condiciones'}]}],
      note:'Decisión: la versión puede congelarse y entregarse. La condición que debe viajar con ella es explícita: se entrega la definición completa del producto en tres idiomas, con reglas de negocio y contratos declarados, y con cero pantallas conectadas a un backend. Quien reciba el proyecto debe implementar la lógica y volver a auditar antes de producción.'
    }
  };
})();
