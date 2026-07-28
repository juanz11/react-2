// GPS architecture: decisions, data and recovery (321–330) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.ar3 = {
    shell: { portal:'Architecture · data and recovery', account:'TR3SLOG · Technical platform', signout:'Sign out', searchPh:'Search table, field, queue or correlation ID',
      demo:'Reference figures', section:{dec:'Decisions and computation',data:'Data model',res:'Resilience'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{sysadmin:'System administrator',arch:'Platform architect',devops:'DevOps and SRE',secadm:'Security administrator',backend:'Backend engineer',mobile:'Mobile engineer',datadm:'Data administrator',qa:'QA engineer',privadm:'Privacy administrator',ops:'Operations manager'} },
    nav: { decision:'Architecture decision', eta:'ETA service', recalc:'Route recalculation', db:'Operational database', posmodel:'Position model', storage:'Tiered storage', routemodel:'Route and stop model', idempotency:'Idempotency control', dlq:'Failed event queue', recovery:'Failure recovery' },
    common: { export:'Export', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive', copy:'Copy',
      empty:'No records for the selected criteria.', emptyHint:'Adjust the filters or the date range.',
      errorT:'Could not load the data', errorHint:'The service did not respond. Internal code SRV-503.', retry:'Retry',
      offlineT:'Offline', offlineHint:'Showing cached data; actions are queued.',
      deniedT:'This view is restricted to technical administrators', deniedHint:'The data model exposes structure, fields and queues; only authorized technical roles can inspect it.',
      required:'Complete the required fields.', exported:'Export prepared.', copied:'Content copied.',
      restricted:'Restricted technical view' },

    decision: {
      title:'Architecture decision', sub:'Which service performs each function, with the reason on record. One master source of position.',
      list:{t:'Decisions in force',exp:true,cols:['Function','Decision','Alternative considered','Reason','Review'],rows:[
        {c:['Position source','Amazon Location Service Tracker','Own model in the database','Filtering, history and geofence evaluation included','When passing —— positions per minute'],st:'ok',pill:'In force'},
        {c:['Geofences','Amazon Location Geofences with EventBridge','Own computation in ingestion','Managed evaluation and guaranteed event delivery','Annual'],st:'ok',pill:'In force'},
        {c:['Ingestion','API Gateway with Lambda','ECS or Fargate from the start','Pay per use while volume is variable','On sustaining —— requests per second'],st:'ok',pill:'In force'},
        {c:['Real time','AWS AppSync Events','Platform-managed WebSocket','No connection or scaling to run ourselves','Annual'],st:'ok',pill:'In force'},
        {c:['Current position and events','DynamoDB','PostgreSQL only','Fast reads and constant writes','Annual'],st:'ok',pill:'In force'},
        {c:['Relations and billing','Aurora PostgreSQL','DynamoDB only','Relational queries and reporting','Annual'],st:'ok',pill:'In force'},
        {c:['Archive and history','Amazon S3','Keep everything in the database','Retention cost and exports','Annual'],st:'ok',pill:'In force'},
        {c:['Visualization','Google Maps JavaScript','Amazon Location maps','Visual control and team familiarity','If cost per load changes'],st:'ok',pill:'In force'},
        {c:['Managed fleet tracking','Google Fleet Engine','—','Only if scale and budget justify it','Later stage'],st:'neutral',pill:'Not implemented'},
        {c:['Observability','CloudWatch and CloudTrail','External tooling','Direct integration with the services in use','Annual'],st:'ok',pill:'In force'}]},
      panels:[{t:'The rule that is not negotiable',items:[{k:'Master position sources',v:'Exactly one: Amazon Location'},{k:'Google Maps',v:'Rendering, never the origin of the data'},{k:'Fleet Engine',v:'Future and optional integration'},{k:'Two parallel fleet models',v:'Not allowed'},{k:'Reconciliation',v:'Required if two systems ever coexist'}]},
        {t:'When a decision is reviewed',items:[{k:'Sustained volume',v:'Above the declared threshold'},{k:'Unit cost',v:'Above —— % of budget'},{k:'Service limit',v:'A quota that cannot be raised'},{k:'New requirement',v:'That the current option does not cover'},{k:'Every review',v:'Recorded with date and owner'}]}],
      note:'Every decision carries its alternative and its review condition. That way a future change is argued against the original reasoning, not from memory.'
    },
    eta: {
      title:'ETA service', sub:'An ETA is an estimate with a computation time, a source and a confidence level. It is never presented as a promise.',
      list:{t:'What is computed',exp:false,cols:['Computation','Inputs','Frequency','Confidence'],rows:[
        {c:['ETA to next stop','Position, route, traffic and dwell time','Per accepted position','High with recent data'],st:'ok',pill:'Active'},
        {c:['ETA to destination','Full stop sequence','On sequence change','Medium'],st:'warn',pill:'Active'},
        {c:['Distance remaining','Route and position','Per accepted position','High'],st:'ok',pill:'Active'},
        {c:['Dwell time','Position history','Continuous','High'],st:'ok',pill:'Active'},
        {c:['Traffic effect','Provider traffic layer','Every —— min','Medium'],st:'warn',pill:'Active'},
        {c:['Detour','Comparison with the planned route','Per accepted position','High'],st:'ok',pill:'Active'},
        {c:['Delivery window','Shipment commitment','On assignment','Contractual data'],st:'ok',pill:'Active'}]},
      panels:[{t:'What each computation stores',items:[{k:'Computed ETA',v:'Estimated arrival time'},{k:'Computation time',v:'When it was produced'},{k:'Source',v:'Service and data used'},{k:'Computation version',v:'To compare across versions'},{k:'Difference from the previous',v:'Minutes of change'},{k:'Confidence level',v:'High, medium or low'}]},
        {t:'When an ETA is flagged unreliable',items:[{k:'No signal',v:'Flagged immediately'},{k:'Low accuracy',v:'Shown with a margin'},{k:'Vehicle stopped with no reason',v:'Flagged'},{k:'Route blocked',v:'Flagged and notified'},{k:'No traffic data',v:'Reduced source is stated'}]}],
      note:'Every ETA stores its computation time and its delta from the previous one. Without that, a client would watch the ETA move with no way to know when or why it changed.'
    },
    recalc: {
      title:'Route recalculation', sub:'Recalculation happens when something really changes, not on every position. Needless recalculation costs money and confuses the driver.',
      list:{t:'Triggers',exp:false,cols:['Trigger','Threshold','Recalculates','Notifies'],rows:[
        {c:['Path deviation','Over —— m for —— s','Yes','Driver and dispatcher'],st:'warn',pill:'Automatic'},
        {c:['Traffic','Impact change over —— min','Yes','ETA only'],st:'ok',pill:'Automatic'},
        {c:['Stop cancelled','Any','Yes','Driver'],st:'ok',pill:'Automatic'},
        {c:['New stop','Any','Yes','Driver'],st:'ok',pill:'With confirmation'},
        {c:['Vehicle stopped','Over —— min with no recorded reason','Does not recalculate, alerts','Dispatcher'],st:'warn',pill:'Alert'},
        {c:['Route blocked','Driver or provider report','Yes','Driver and dispatcher'],st:'bad',pill:'Automatic'},
        {c:['Incident','Depending on severity','Yes, if it affects the path','Dispatcher'],st:'warn',pill:'Automatic'},
        {c:['Priority change','Dispatch decision','Yes','Driver'],st:'ok',pill:'With confirmation'}]},
      panels:[{t:'Recalculation limits',items:[{k:'Minimum between recalculations',v:'—— s'},{k:'Maximum per route per day',v:'—— recalculations'},{k:'Visual change',v:'Only when the route changes perceptibly'},{k:'While the vehicle moves',v:'The notice appears, no action is demanded'},{k:'Cost',v:'Logged per route to watch consumption'}]},
        {t:'What does not trigger a recalculation',items:[{k:'Every received position',v:'No'},{k:'Jitter while stopped',v:'No'},{k:'Low accuracy',v:'No'},{k:'ETA change under —— min',v:'No'},{k:'Map view refresh',v:'No'}]}],
      note:'The recalculation cap also protects the driver: a route redrawn every few seconds stops being guidance and becomes a distraction.'
    },
    db: {
      title:'Operational database', sub:'Each data set lives where its access pattern justifies, with the organization key as a mandatory column.',
      list:{t:'Data distribution',exp:true,cols:['Data set','Engine','Access pattern','Isolation','Retention'],rows:[
        {c:['Organizations and clients','Aurora PostgreSQL','Relational','Organization key','While the contract exists'],st:'ok',pill:'Defined'},
        {c:['Drivers and vehicles','Aurora PostgreSQL','Relational','Organization key','Contract plus legal retention'],st:'ok',pill:'Defined'},
        {c:['Devices','Aurora PostgreSQL','Relational with history','Organization key','—— years'],st:'ok',pill:'Defined'},
        {c:['Routes and stops','Aurora PostgreSQL','Relational and reporting','Organization key','—— years'],st:'ok',pill:'Defined'},
        {c:['Shipments','Aurora PostgreSQL','Relational and billing','Organization key','—— years'],st:'ok',pill:'Defined'},
        {c:['Tracking sessions','DynamoDB','Key-based reads and writes','Partition key by organization','—— days'],st:'ok',pill:'Defined'},
        {c:['Current position','DynamoDB','Constant writes, immediate reads','Partition key by organization','Overwritten'],st:'ok',pill:'Defined'},
        {c:['Normalized positions','DynamoDB with S3 archive','Batch writes, range reads','Partition key by organization','—— days, then archive'],st:'ok',pill:'Defined'},
        {c:['Geofence events','DynamoDB','One write per event','Partition key by organization','—— days'],st:'ok',pill:'Defined'},
        {c:['Geofences','Amazon Location and PostgreSQL','Definition and lookup','Collection per environment','While active'],st:'ok',pill:'Defined'},
        {c:['Permissions and access','Aurora PostgreSQL','Relational and audit','Organization key','—— years'],st:'ok',pill:'Defined'},
        {c:['Incidents','Aurora PostgreSQL','Relational','Organization key','—— years'],st:'ok',pill:'Defined'},
        {c:['Exports and archive','Amazon S3','Write once, restricted reads','Prefix per organization','Per retention policy'],st:'ok',pill:'Defined'}]},
      note:'No operational query runs without the organization key. Isolation does not depend on code remembering to filter — it depends on the shape of the key.'
    },
    posmodel: {
      title:'GPS position model', sub:'Minimum fields of a normalized position, with its quality flag and its deletion date.',
      code:{t:'Record structure',tag:'position',caption:'retention_until is computed on write; deletion does not depend on a process remembering the date.',code:'position_id        uuid        internal identifier\norganization_id    uuid        isolation and partition key\ndevice_id          uuid        device that sent the position\ndriver_id          uuid        driver on shift\nvehicle_id         uuid        assigned vehicle\nroute_id           uuid        active route\nshipment_id        uuid        related shipment, when applicable\nlatitude           decimal     degrees\nlongitude          decimal     degrees\naccuracy_meters    decimal     reported accuracy\nspeed_mps          decimal     speed in meters per second\nheading_degrees    smallint    0 to 360\nrecorded_at        timestamp   capture time on the device\nreceived_at        timestamp   arrival time at the server\nsequence_number    bigint      order per device\nsource             enum        realtime | batch | recovered\nquality_status     enum        accepted | low_accuracy | implausible_speed | jitter_filtered\ntracker_status     enum        stored | filtered | failed | pending\nretention_until    date        computed deletion date\ncreated_at         timestamp   record write time'},
      list:{t:'Constraints',exp:false,cols:['Field','Constraint','Reason'],rows:[
        {c:['organization_id','Required in every query','Data isolation'],st:'ok',pill:'Required'},
        {c:['device_id with sequence_number','Unique','Prevents duplicate positions'],st:'ok',pill:'Unique'},
        {c:['recorded_at','Not in the future','Track integrity'],st:'ok',pill:'Validated'},
        {c:['latitude and longitude','Valid range','Discards impossible coordinates'],st:'ok',pill:'Validated'},
        {c:['quality_status','Not null','Every position carries its flag'],st:'ok',pill:'Required'},
        {c:['retention_until','Computed on write','Deletion does not rely on process memory'],st:'ok',pill:'Required'},
        {c:['source','Not null','Distinguishes real time from recovered'],st:'ok',pill:'Required'}]},
      note:'The difference between recorded_at and received_at is what allows a batch-uploaded track to be rebuilt without presenting false times.'
    },
    storage: {
      title:'Tiered storage', sub:'Three tiers with distinct purposes: to operate, to investigate and to retain.',
      list:{t:'Tiers',exp:false,cols:['Tier','Content','Latency','Access','Duration'],rows:[
        {c:['Current position','Last position per vehicle','Milliseconds','Operations and dispatch','Overwritten'],st:'ok',pill:'Hot'},
        {c:['Recent history','Positions and events of the operating period','Milliseconds to seconds','Operations, support and investigation','—— days'],st:'ok',pill:'Warm'},
        {c:['Archived history','Closed tracks and exports','Minutes','Compliance and analytics, with approval','—— months'],st:'warn',pill:'Cold'}]},
      panels:[{t:'Use of each tier',items:[{k:'Live map',v:'Current position'},{k:'Route replay',v:'Recent history'},{k:'Incident investigation',v:'Recent history'},{k:'Disputed claim',v:'Recent and archived history'},{k:'Aggregate analytics',v:'Archived history'},{k:'Audit',v:'Access logs, not coordinates'}]},
        {t:'Rules for moving between tiers',items:[{k:'Hot to warm',v:'When the next position arrives'},{k:'Warm to cold',v:'Route closure plus —— days'},{k:'On archiving',v:'Precision is reduced once it is no longer needed'},{k:'On retention expiry',v:'Scheduled deletion with a certificate'},{k:'Legal hold',v:'Suspends deletion in any tier'}]}],
      note:'Access to archived history is restricted and logged. Keeping data longer does not mean anyone may look at it whenever they like.'
    },
    routemodel: {
      title:'Route and stop model', sub:'The route is the operational container that positions, events and evidence attach to.',
      code:{t:'Route and stop structure',tag:'route · stop',caption:'The stop sequence is versioned: reordering does not erase the previous sequence.',code:'route\n  route_id           uuid\n  organization_id    uuid\n  vehicle_id         uuid\n  driver_id          uuid\n  service_date       date\n  status             enum   draft | published | active | finished | cancelled\n  origin_id          uuid   hub or warehouse\n  destination_id     uuid\n  planned_distance   decimal\n  planned_duration   integer\n  sequence_version   integer\n  geofence_ids       uuid[]\n  created_at         timestamp\n\nstop\n  stop_id            uuid\n  route_id           uuid\n  shipment_id        uuid\n  sequence           integer\n  type               enum   pickup | delivery | transfer | hub | warehouse\n  window_start       time\n  window_end         time\n  status             enum   pending | arrived | completed | failed | skipped\n  eta                timestamp\n  eta_confidence     enum   high | medium | low\n  arrival_event_id   uuid   geofence event that suggested arrival\n  proof_id           uuid   evidence that confirmed closure\n  updated_at         timestamp'},
      list:{t:'Model rules',exp:false,cols:['Rule','Behavior','Reason'],rows:[
        {c:['One route per vehicle and shift','Validated on publish','Avoids ambiguous positions'],st:'ok',pill:'Mandatory'},
        {c:['Stops with a sequence','Consecutive integer','Clear operational order'],st:'ok',pill:'Mandatory'},
        {c:['Reordering stops','Increments sequence_version','Preserves the previous order'],st:'ok',pill:'Versioned'},
        {c:['Closing a stop','Requires evidence','A geofence only suggests'],st:'bad',pill:'Mandatory'},
        {c:['Route finished','Stops tracking','Privacy rule'],st:'bad',pill:'Mandatory'},
        {c:['Route cancelled','Keeps positions already recorded','Traceability'],st:'ok',pill:'Defined'},
        {c:['Route geofences','Fixed at publish time','Avoids silent changes'],st:'ok',pill:'Defined'}]},
      note:'Each stop stores both the geofence event that suggested arrival and the evidence that closed it. They are two different facts and are recorded separately.'
    },
    idempotency: {
      title:'Idempotency control', sub:'Reprocessing is normal in a distributed system; duplicating data is not.',
      list:{t:'Protections per operation type',exp:false,cols:['Operation','Key','Constraint','On repetition'],rows:[
        {c:['Single position','device_id and sequence_number','Unique index','Duplicate response, no write'],st:'ok',pill:'Protected'},
        {c:['Position batch','Batch Idempotency-Key','Processed-batch log','The original result is returned'],st:'ok',pill:'Protected'},
        {c:['Geofence event','Bus eventId','Processed-event log','Ignored'],st:'ok',pill:'Protected'},
        {c:['State change','stop_id and target state','Single valid transition','Not applied twice'],st:'ok',pill:'Protected'},
        {c:['Notification','Notification key','Send log','Not resent'],st:'ok',pill:'Protected'},
        {c:['Live publish','eventId','The client drops duplicates','No visible effect'],st:'ok',pill:'Protected'},
        {c:['ETA computation','route_id and version','Overwrites the same record','No duplicates'],st:'ok',pill:'Protected'},
        {c:['Manual reprocess','Reprocess identifier','Reprocess log','Identical result'],st:'ok',pill:'Protected'}]},
      panels:[{t:'Processing log',items:[{k:'What it stores',v:'Key, result and time'},{k:'Duration',v:'—— days, enough for retries'},{k:'Lookup',v:'Before writing, not after'},{k:'On expiry',v:'The unique constraint still protects'},{k:'Authorized reprocess',v:'Requires a reason and is audited'}]}],
      note:'Without idempotency, a driver reconnecting would duplicate their track and the mileage report would stop being usable for billing or investigation.'
    },
    dlq: {
      title:'Failed event queue', sub:'What could not be processed stays visible and actionable. Nothing fails in silence.',
      stats:[{k:'Messages in the queue',v:'——',d:'Needs review'},{k:'Automatic retries',v:'——',d:'Last hour'},{k:'Recovered today',v:'——',d:'Reference'},{k:'Manual action pending',v:'——',d:'Needs action'}],
      filters:['All','Ingestion','Geofences','Live publish','Notifications','Manual action'],
      list:{t:'Failed messages',exp:true,cols:['Message','Service','Error','Attempts','Next retry','Date','Action'],rows:[
        {c:['msg-0001','Ingestion','Tracker timeout','—— of ——','In —— min','——:——'],st:'warn',pill:'Retrying',act:'View payload'},
        {c:['msg-0002','Geofences','Geofence not found','—— of ——','—','——:——'],st:'bad',pill:'Manual action',act:'Review'},
        {c:['msg-0003','Live publish','Channel not authorized','—— of ——','—','——:——'],st:'bad',pill:'Manual action',act:'Review'},
        {c:['msg-0004','Notifications','Invalid recipient','—— of ——','—','——:——'],st:'warn',pill:'Manual action',act:'Correct'},
        {c:['msg-0005','Ingestion','Validation error','—— of ——','—','——:——'],st:'neutral',pill:'Discarded',act:'View reason'},
        {c:['msg-0006','Geofences','Out-of-order event','—— of ——','In —— min','——:——'],st:'warn',pill:'Retrying',act:'View payload'}]},
      panels:[{t:'Fields of each message',items:[{k:'Event and service',v:'Where the failure came from'},{k:'Error',v:'Normalized message and code'},{k:'Attempts',v:'Made and maximum'},{k:'Next retry',v:'With increasing backoff'},{k:'Protected payload',v:'Encrypted, coordinates reduced'},{k:'Correlation ID',v:'Link to the whole flow'},{k:'State',v:'Retrying, manual action or discarded'},{k:'Manual action',v:'Reprocess, correct or discard with a reason'}]}],
      note:'A message in this queue always raises an alarm. A failure queue nobody looks at is the same as losing data, only more slowly.'
    },
    recovery: {
      title:'Failure recovery', sub:'Every failure has a declared strategy, a degraded mode and a way back to normal.',
      list:{t:'Failures and strategies',exp:true,cols:['Failure','Strategy','Degraded mode','What keeps working','Alarm'],rows:[
        {c:['API unavailable','Device-side retry with backoff','The app stores locally','GPS capture','Yes'],st:'bad',pill:'Covered'},
        {c:['Tracker unavailable','Temporary queue and circuit breaker','No geofence evaluation','Position and map','Yes'],st:'warn',pill:'Covered'},
        {c:['AppSync unavailable','Clients fall back to periodic polling','Map not live','API queries','Yes'],st:'warn',pill:'Covered'},
        {c:['Database unavailable','Retry and failure queue','No current position','Queued ingestion','Yes'],st:'bad',pill:'Covered'},
        {c:['Google Maps unavailable','List fallback view','No map','List and detail','Yes'],st:'warn',pill:'Covered'},
        {c:['Geofence error','Retry and logging','Arrivals by confirmation only','Tracking and routes','Yes'],st:'warn',pill:'Covered'},
        {c:['Device offline','Local storage and batch upload','Last position marked as old','The driver\u2019s work','Yes'],st:'warn',pill:'Covered'},
        {c:['Partial failure in the flow','Idempotent retry of the failed step','Publishing or metrics delayed','Position retained','Yes'],st:'ok',pill:'Covered'},
        {c:['Duplicates','Unique constraints and idempotency','None','Everything','No'],st:'ok',pill:'Covered'},
        {c:['Timeout','Idempotent retry by sequence','Delayed confirmation','Everything','Yes'],st:'warn',pill:'Covered'}]},
      panels:[{t:'Available mechanisms',items:[{k:'Retries with backoff',v:'With jitter so peaks do not synchronize'},{k:'Circuit breaker',v:'Cuts calls to a failing service'},{k:'Temporary queue',v:'Holds what was accepted while recovery happens'},{k:'Failure queue',v:'Last resort, always with an alarm'},{k:'Degraded mode',v:'Fewer features, never false data'},{k:'Idempotent recovery',v:'Reprocess without duplicating'}]},
        {t:'On recovery',items:[{k:'Processing order',v:'By capture time, not arrival time'},{k:'On-screen notice',v:'Says the service is back'},{k:'Recovered data',v:'Marked as such on the map'},{k:'Follow-up review',v:'The incident is documented'}]}],
      note:'Degraded mode always says what stopped working. We prefer an honest view with fewer features over a complete view with invented data.'
    }
  };
})();
