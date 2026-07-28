// GPS architecture: ingestion, devices and trackers (301–310) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.ar1 = {
    shell: { portal:'Architecture · GPS tracking', account:'TR3SLOG · Technical platform', signout:'Sign out', searchPh:'Search device, tracker, endpoint or correlation ID',
      demo:'Reference figures', section:{ingest:'Ingestion',devices:'Devices and capture',tracker:'Amazon Location'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{sysadmin:'System administrator',arch:'Platform architect',devops:'DevOps and SRE',secadm:'Security administrator',backend:'Backend engineer',mobile:'Mobile engineer',datadm:'Data administrator',qa:'QA engineer',privadm:'Privacy administrator',ops:'Operations manager'} },
    nav: { dash:'Architecture health', devices:'Device registry', capture:'GPS capture settings', ingest:'Ingestion API', batch:'Batch upload', deviceauth:'Device authentication', validation:'Route and shift validation', quality:'GPS quality filtering', tracker:'Tracker management', trackersync:'Tracker synchronization' },
    common: { export:'Export', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive', copy:'Copy',
      empty:'No records for the selected criteria.', emptyHint:'Adjust the filters or the date range.',
      errorT:'Could not load the data', errorHint:'The service did not respond. Internal code SRV-503.', retry:'Retry',
      offlineT:'Offline', offlineHint:'Showing cached data; actions are queued.',
      deniedT:'This view is restricted to technical administrators', deniedHint:'The tracking architecture exposes device and service identifiers; only authorized technical roles can inspect it.',
      required:'Complete the required fields.', exported:'Export prepared.', copied:'Content copied.',
      restricted:'Restricted technical view' },

    dash: {
      title:'Tracking architecture health', sub:'Status of every component along the path a position travels, from the driver device to the map.',
      stats:[{k:'Positions API',v:'——',d:'Reference status'},{k:'Active trackers',v:'——',d:'Per environment'},{k:'Connected devices',v:'——',d:'Last —— min'},{k:'Positions per minute',v:'——',d:'Reference'},{k:'Live connections',v:'——',d:'Open subscriptions'},{k:'Geofence events',v:'——',d:'Last —— min'},{k:'Ingestion errors',v:'——',d:'Last 60 min'},{k:'Average latency',v:'—— ms',d:'Device to map'},{k:'Authentication failures',v:'——',d:'Last 60 min'},{k:'Messages in the failure queue',v:'——',d:'Needs review'},{k:'Open alarms',v:'——',d:'CloudWatch'},{k:'Estimated cost today',v:'—— USD',d:'Reference'}],
      filters:['Production','Staging','Development','Last hour','Last 24 h','With errors'],
      list:{t:'Components on a position\u2019s path',exp:true,cols:['Component','Service','Function','Last signal','Latency','Status'],rows:[
        {c:['Driver app','Mobile client','GPS capture and upload','—— s ago','—— ms'],st:'ok',pill:'Operational'},
        {c:['Front door','Amazon API Gateway','Authentication and rate limiting','—— s ago','—— ms'],st:'ok',pill:'Operational'},
        {c:['Ingestion','AWS Lambda','Validation and normalization','—— s ago','—— ms'],st:'ok',pill:'Operational'},
        {c:['Tracker','Amazon Location Tracker','Storage and filtering','—— s ago','—— ms'],st:'ok',pill:'Operational'},
        {c:['Geofences','Amazon Location Geofences','Enter and exit evaluation','—— s ago','—— ms'],st:'ok',pill:'Operational'},
        {c:['Event bus','Amazon EventBridge','ENTER and EXIT delivery','—— s ago','—— ms'],st:'ok',pill:'Operational'},
        {c:['Live updates','AWS AppSync Events','WebSocket publishing','—— s ago','—— ms'],st:'ok',pill:'Operational'},
        {c:['Operational database','DynamoDB and Aurora PostgreSQL','Current position and relations','—— s ago','—— ms'],st:'ok',pill:'Operational'},
        {c:['Visualization','Google Maps JavaScript','Map rendering','—— s ago','—— ms'],st:'warn',pill:'Quota at —— %'},
        {c:['Observability','CloudWatch Logs and Metrics','Logs, metrics and alarms','—— s ago','—— ms'],st:'ok',pill:'Operational'},
        {c:['Google Fleet Engine','Optional integration','Google-managed fleet tracking','—','—'],st:'neutral',pill:'Not implemented'}]},
      panels:[{t:'Alarms and signals under watch',items:[{k:'Abnormal drop in positions',v:'—— % below the hourly mean'},{k:'Ingestion latency',v:'Above —— ms for —— min'},{k:'API 5xx errors',v:'Above —— % of requests'},{k:'Devices not updating',v:'—— devices over the threshold'},{k:'Failure queue with messages',v:'Any message raises an alarm'},{k:'Authentication failures',v:'—— attempts per device'},{k:'Geofences without events',v:'No events in —— h with active routes'},{k:'Daily cost',v:'Above —— % of budget'}]}],
      note:'Values are reference placeholders, not real measurements. "Not implemented" is shown as such: Fleet Engine is not connected and must not appear as operational.'
    },
    devices: {
      title:'GPS device registry', sub:'A device only sends positions when it is registered, verified and tied to a driver, a vehicle and an organization.',
      stats:[{k:'Active devices',v:'——',d:'Reference'},{k:'Pending verification',v:'——',d:'Needs action'},{k:'Suspended',v:'——',d:'Reference'},{k:'Revoked this month',v:'——',d:'Reference'}],
      filters:['All','Active','Pending','Suspended','Revoked','Expired'],
      list:{t:'Registered devices',exp:true,cols:['Device','Driver','Vehicle','Organization','Platform','Version','Last connection'],rows:[
        {c:['device-0001','—— ——','TR3-204','org-001','Android 14','4.—.—','—— s ago'],st:'ok',pill:'Active',act:'Revoke'},
        {c:['device-0002','—— ——','TR3-118','org-001','iOS 18','4.—.—','—— s ago'],st:'ok',pill:'Active',act:'Revoke'},
        {c:['device-0003','—— ——','TR3-090','org-001','Android 13','4.—.—','—— min ago'],st:'warn',pill:'Pending',act:'Verify'},
        {c:['device-0004','—— ——','TR3-231','org-002','Android 12','3.—.—','—— h ago'],st:'warn',pill:'Suspended',act:'Review'},
        {c:['device-0005','—— ——','—','org-002','iOS 17','3.—.—','—— d ago'],st:'bad',pill:'Revoked',act:'See history'},
        {c:['device-0006','—— ——','—','org-003','Android 11','2.—.—','—— d ago'],st:'neutral',pill:'Expired',act:'Renew'}]},
      panels:[{t:'Registry data',items:[{k:'Unique identifier',v:'Issued by the platform, not the app'},{k:'Associated driver',v:'One at a time'},{k:'Associated vehicle',v:'From the current shift'},{k:'Organization',v:'Determines data isolation'},{k:'Device token',v:'Short lived, renewable'},{k:'Activation date',v:'Recorded on verification'},{k:'Last connection',v:'Updated on every upload'},{k:'Change history',v:'Immutable'}]},
        {t:'Lifecycle',items:[{k:'Pending',v:'Registered, not yet verified'},{k:'Verified',v:'Device identity confirmed'},{k:'Active',v:'May send positions'},{k:'Suspended',v:'Uploads temporarily rejected'},{k:'Revoked',v:'Credentials invalidated immediately'},{k:'Expired',v:'Needs verification again'}]}],
      note:'Revoking a device invalidates its token at the next validation cycle, not when the token expires. Positions sent afterwards are rejected and logged as an unauthorized attempt.'
    },
    capture: {
      title:'GPS capture settings', sub:'Frequencies and thresholds are configuration, not constants in the app code.',
      list:{t:'Capture parameters',exp:true,cols:['Parameter','Suggested initial value','Allowed range','Scope','Effect'],rows:[
        {c:['Interval while moving','Every 5 to 15 s','3 to 60 s','Organization and route','Smoothness of tracking'],st:'ok',pill:'Configurable'},
        {c:['Interval while stopped','Reduced frequency','30 to 300 s','Organization','Battery and data savings'],st:'ok',pill:'Configurable'},
        {c:['Background interval','Reduced frequency','15 to 120 s','Platform','Depends on the operating system'],st:'ok',pill:'Configurable'},
        {c:['Minimum accepted accuracy','—— m','5 to 100 m','Organization','Discards noisy readings'],st:'ok',pill:'Configurable'},
        {c:['Minimum distance traveled','—— m','5 to 200 m','Organization','Avoids records without movement'],st:'ok',pill:'Configurable'},
        {c:['Maximum time without an update','—— min','2 to 30 min','Organization','"No signal" threshold'],st:'ok',pill:'Configurable'},
        {c:['Maximum batch size','—— positions','50 to 500','Platform','Limit for batch upload'],st:'ok',pill:'Configurable'},
        {c:['Retry backoff','—— s, increasing','1 to 60 s','Platform','Avoids flooding the API'],st:'ok',pill:'Configurable'},
        {c:['Battery policy','Reduce frequency below —— %','10 to 40 %','Device','Protects the driver\u2019s day'],st:'warn',pill:'With notice'},
        {c:['Offline policy','Store locally','Up to —— h','Platform','Sent when the network returns'],st:'ok',pill:'Configurable'}]},
      panels:[{t:'When capture stops',items:[{k:'Route finished',v:'Stops immediately'},{k:'Shift closed',v:'Stops immediately'},{k:'Authorization revoked',v:'Stops immediately'},{k:'Tracking session closed',v:'Stops immediately'},{k:'App closed by the driver',v:'Stops and is logged'},{k:'Outside authorized hours',v:'Does not start'}]},
        {t:'What settings cannot do',items:[{k:'Track without an active route',v:'Not configurable'},{k:'Continuous capture off shift',v:'Not configurable'},{k:'Disable the active-tracking notice',v:'Not configurable'},{k:'Keep positions past retention',v:'Not configurable'}]}],
      note:'Intervals are set per organization and per route from this screen. No configuration change can widen the tracking scope defined in the privacy module.'
    },
    ingest: {
      title:'Position ingestion API', sub:'One authenticated endpoint that validates every position before accepting it. What fails validation is rejected with a reason.',
      code:{t:'Endpoint contract',tag:'POST /v1/tracking/positions',caption:'Authenticated with a short-lived device token. Every response carries a correlationId.',code:'POST /v1/tracking/positions\nAuthorization: Bearer <device-token>\nX-Correlation-Id: <uuid>\nContent-Type: application/json\n\n{\n  "deviceId": "device-0001",\n  "driverId": "driver-0456",\n  "vehicleId": "vehicle-0789",\n  "routeId": "route-0001",\n  "organizationId": "org-001",\n  "latitude": 25.7617,\n  "longitude": -80.1918,\n  "accuracyMeters": 8.5,\n  "speedMetersPerSecond": 12.4,\n  "headingDegrees": 82,\n  "recordedAt": "2026-07-27T14:30:00Z",\n  "sequenceNumber": 10425\n}\n\n202 Accepted\n{\n  "status": "accepted",\n  "positionId": "pos-0000",\n  "qualityStatus": "accepted",\n  "correlationId": "<uuid>"\n}\n\n409 Conflict\n{\n  "status": "duplicate",\n  "reason": "SEQUENCE_ALREADY_PROCESSED",\n  "correlationId": "<uuid>"\n}'},
      list:{t:'Validations, applied in order',exp:true,cols:['Validation','Rule','Rejection reason','Response'],rows:[
        {c:['Authentication','Valid, non-revoked token','UNAUTHENTICATED','401'],st:'bad',pill:'Rejects'},
        {c:['Authorized device','Registered and active','DEVICE_NOT_AUTHORIZED','403'],st:'bad',pill:'Rejects'},
        {c:['Organization','Matches the device','ORGANIZATION_MISMATCH','403'],st:'bad',pill:'Rejects'},
        {c:['Active shift','Shift open for the driver','SHIFT_NOT_ACTIVE','409'],st:'bad',pill:'Rejects'},
        {c:['Active route','Route assigned and not finished','ROUTE_NOT_ACTIVE','409'],st:'bad',pill:'Rejects'},
        {c:['Coordinates','Latitude and longitude in range','INVALID_COORDINATES','422'],st:'bad',pill:'Rejects'},
        {c:['Timestamp','Not future, not older than —— h','INVALID_TIMESTAMP','422'],st:'bad',pill:'Rejects'},
        {c:['Accuracy','Below the configured threshold','ACCURACY_BELOW_THRESHOLD','202'],st:'warn',pill:'Accepts and flags'},
        {c:['Sequence','Higher than the last processed','SEQUENCE_OUT_OF_ORDER','202'],st:'warn',pill:'Accepts and orders'},
        {c:['Duplicate','Same sequence already processed','SEQUENCE_ALREADY_PROCESSED','409'],st:'neutral',pill:'Discards'},
        {c:['Implausible speed','Above —— km/h between readings','IMPLAUSIBLE_SPEED','202'],st:'warn',pill:'Accepts and flags'},
        {c:['Payload size','Under the API limit','PAYLOAD_TOO_LARGE','413'],st:'bad',pill:'Rejects'}]},
      panels:[{t:'What the app tells the driver',items:[{k:'Accepted',v:'No visible message'},{k:'Low accuracy',v:'Approximate-position notice'},{k:'Shift or route inactive',v:'"Tracking is not authorized right now"'},{k:'Device not authorized',v:'"Contact your administrator"'},{k:'Server error',v:'Stored locally and retried'},{k:'Internal details',v:'Never exposed to the app'}]}],
      note:'A rejected position is not lost: it is logged with its reason and correlation ID so it can be investigated — without keeping coordinates when the rejection was an authentication failure.'
    },
    batch: {
      title:'Batch upload', sub:'When the driver regains connectivity, the app sends what it accumulated in chronological order, with a result per position.',
      code:{t:'Batch endpoint contract',tag:'POST /v1/tracking/positions/batch',caption:'The idempotency key protects the whole batch; sequenceNumber protects each position.',code:'POST /v1/tracking/positions/batch\nAuthorization: Bearer <device-token>\nIdempotency-Key: batch-0001-device-0001\nX-Correlation-Id: <uuid>\n\n{\n  "batchId": "batch-0001",\n  "deviceId": "device-0001",\n  "positions": [\n    { "sequenceNumber": 10425, "recordedAt": "2026-07-27T14:30:00Z", "latitude": 25.7617, "longitude": -80.1918, "accuracyMeters": 8.5 },\n    { "sequenceNumber": 10426, "recordedAt": "2026-07-27T14:30:12Z", "latitude": 25.7629, "longitude": -80.1902, "accuracyMeters": 9.1 }\n  ]\n}\n\n207 Multi-Status\n{\n  "batchId": "batch-0001",\n  "accepted": 1,\n  "duplicated": 1,\n  "rejected": 0,\n  "results": [\n    { "sequenceNumber": 10425, "status": "accepted" },\n    { "sequenceNumber": 10426, "status": "duplicate", "reason": "SEQUENCE_ALREADY_PROCESSED" }\n  ],\n  "correlationId": "<uuid>"\n}'},
      list:{t:'Batch rules',exp:false,cols:['Rule','Behavior','If it fails'],rows:[
        {c:['Maximum positions','Configurable, default ——','Responds 413 and the app splits the batch'],st:'ok',pill:'Defined'},
        {c:['Chronological order','Sorted by recordedAt and sequence','Out-of-order positions are reordered'],st:'ok',pill:'Defined'},
        {c:['Batch identifier','Unique per device','A resend with the same key duplicates nothing'],st:'ok',pill:'Idempotent'},
        {c:['Per-position result','One entry per position','The app retries only the failed ones'],st:'ok',pill:'Defined'},
        {c:['Duplicates','Detected by sequence','Reported without counting as an error'],st:'neutral',pill:'Discards'},
        {c:['Confirmation','The app deletes what was accepted','Without confirmation nothing local is deleted'],st:'ok',pill:'Defined'},
        {c:['Partially failed batch','Valid entries are accepted','The rest returns to the local queue'],st:'warn',pill:'Partial'}]},
      panels:[{t:'Local storage on the device',items:[{k:'Maximum duration',v:'Up to —— h of positions'},{k:'Encryption on device',v:'Mandatory'},{k:'On closing the shift',v:'Pending positions are sent before closing'},{k:'If sending fails',v:'Driver and dispatcher are notified'},{k:'On device revocation',v:'Local data is deleted'},{k:'App reinstall',v:'Local data does not survive'}]}],
      note:'Batch upload rebuilds the track with the real capture times, not the server arrival time. The map marks those segments as recovered.'
    },
    deviceauth: {
      title:'Device authentication', sub:'Short-lived tokens, signed renewal and immediate revocation. The app stores no permanent secrets.',
      steps:{t:'Credential flow',items:[
        {n:'1',t:'Device registration',d:'An administrator registers the device and issues a single-use activation code.'},
        {n:'2',t:'Activation in the app',d:'The app exchanges the code for a credential pair bound to the device and the driver.'},
        {n:'3',t:'Access token issued',d:'Short-lived token carrying session, device and organization identifiers.'},
        {n:'4',t:'Request signing',d:'Every upload is signed; an invalid signature is rejected without consuming ingestion quota.'},
        {n:'5',t:'Renewal',d:'The token renews with the renewal credential before expiry, with no driver involvement.'},
        {n:'6',t:'Rotation',d:'Renewal credentials rotate every —— days and whenever the driver or vehicle changes.'},
        {n:'7',t:'Revocation',d:'Revocation invalidates token and renewal; the device must be activated again.'}]},
      list:{t:'Controls',exp:false,cols:['Control','Rule','Logging'],rows:[
        {c:['Token lifetime','—— minutes','Session recorded'],st:'ok',pill:'Active'},
        {c:['Renewal','Separate, single-use credential','Every renewal is logged'],st:'ok',pill:'Active'},
        {c:['User to device binding','One driver per device at a time','Change is logged'],st:'ok',pill:'Active'},
        {c:['Remote revocation','Effective at the next validation','Reason required'],st:'ok',pill:'Active'},
        {c:['App validation','Minimum version and app signature','Old-version attempts logged'],st:'ok',pill:'Active'},
        {c:['Failed attempts','—— attempts per device per hour','Security alert'],st:'warn',pill:'With alarm'},
        {c:['Abuse lockout','Temporary, increasing lockout','Security event'],st:'warn',pill:'With alarm'},
        {c:['Secrets in the app','Never stored in plain text','Checked at release review'],st:'ok',pill:'Forbidden'}]},
      note:'No service secret lives in the mobile app. The app holds only its own credentials — revocable and scoped to that device.'
    },
    validation: {
      title:'Route and shift validation', sub:'Before a position is accepted, the platform checks that tracking is authorized at that moment for that combination.',
      list:{t:'Preconditions',exp:false,cols:['Condition','Check','If it fails','Security event'],rows:[
        {c:['Driver authenticated','Valid session','Position rejected','No'],st:'bad',pill:'Mandatory'},
        {c:['Authorized device','Active registration','Rejected and logged','Yes'],st:'bad',pill:'Mandatory'},
        {c:['Correct organization','Matches the registration','Rejected and logged','Yes'],st:'bad',pill:'Mandatory'},
        {c:['Assigned vehicle','Assignment in force','Rejected','No'],st:'bad',pill:'Mandatory'},
        {c:['Assigned route','Route of the shift','Rejected','No'],st:'bad',pill:'Mandatory'},
        {c:['Route not finished','State other than finished','Rejected','No'],st:'bad',pill:'Mandatory'},
        {c:['Active shift','Shift open','Rejected','No'],st:'bad',pill:'Mandatory'},
        {c:['Tracking authorized','Authorization in force','Rejected and logged','Yes'],st:'bad',pill:'Mandatory'},
        {c:['Authorization not revoked','No later revocation','Rejected and logged','Yes'],st:'bad',pill:'Mandatory'}]},
      panels:[{t:'What the rejection records',items:[{k:'Reason',v:'Normalized internal code'},{k:'Device and organization',v:'Identifiers, not coordinates'},{k:'Time',v:'Of receipt and of capture'},{k:'Correlation ID',v:'To follow the whole case'},{k:'Coordinates',v:'Only when the rejection is about quality, not authorization'}]},
        {t:'What the app receives',items:[{k:'Message',v:'Generic and actionable'},{k:'Internal details',v:'Not exposed'},{k:'Suggested action',v:'Check shift, route or contact the administrator'},{k:'Local data',v:'Kept until resolved'},{k:'Retry',v:'Only when the reason is transient'}]}],
      note:'These checks repeat on the server what the app already validated. Authorization is never decided on the device alone.'
    },
    quality: {
      title:'GPS quality filtering', sub:'Noise is filtered before it reaches the map and before geofences are evaluated, so no false entries are produced.',
      list:{t:'Quality rules',exp:true,cols:['Situation','Detection','Action','Quality flag'],rows:[
        {c:['Duplicate position','Same sequence or same instant','Discarded','duplicate'],st:'neutral',pill:'Discards'},
        {c:['GPS jump','Impossible distance for the interval','Discarded and flagged','jump_rejected'],st:'bad',pill:'Discards'},
        {c:['Jitter while stopped','Movement below the threshold','One position kept','jitter_filtered'],st:'ok',pill:'Filters'},
        {c:['Insufficient accuracy','Above the meter threshold','Kept, flagged as approximate','low_accuracy'],st:'warn',pill:'Flags'},
        {c:['Impossible coordinates','Out of range or null','Rejected','invalid'],st:'bad',pill:'Rejects'},
        {c:['Implausible speed','Above the vehicle type maximum','Kept and flagged','implausible_speed'],st:'warn',pill:'Flags'},
        {c:['Invalid heading','Outside 0 to 360 degrees','Normalized','heading_normalized'],st:'ok',pill:'Corrects'},
        {c:['Future timestamp','More than —— s of skew','Rejected','future_timestamp'],st:'bad',pill:'Rejects'},
        {c:['Very old timestamp','Older than —— h','Rejected outside a batch','stale_timestamp'],st:'bad',pill:'Rejects'},
        {c:['Minimal movement','Below the configured distance','No new position generated','distance_filtered'],st:'ok',pill:'Filters'}]},
      panels:[{t:'Tracker-side filtering',items:[{k:'Accuracy filter',v:'Discards readings below the threshold'},{k:'Time filter',v:'Keeps one position per interval'},{k:'Distance filter',v:'Keeps one position per distance traveled'},{k:'Effect on geofences',v:'Fewer false enters and exits'},{k:'Effect on storage',v:'Lower retained volume'},{k:'Selection',v:'One filter per tracker and environment'}]},
        {t:'Integrity rule',items:[{k:'Filtered position',v:'No intermediate point is invented'},{k:'Gap with no data',v:'Drawn as broken'},{k:'Quality flag',v:'Travels with the position to the map'},{k:'Investigation',v:'Discarded readings kept separately for —— days'}]}],
      note:'Filtering means discarding unreliable readings; it never means filling in the track. A stretch with no valid positions is drawn as broken, not as a straight line.'
    },
    tracker: {
      title:'Tracker management', sub:'One tracker per environment and scope, each with its filter and its geofences. Data is never mixed across environments.',
      list:{t:'Defined trackers',exp:true,cols:['Tracker','Environment','Filter','Geofence collection','Position retention','Organizations'],rows:[
        {c:['tr3slog-prod-fleet','Production','Accuracy and distance','geo-prod-miami','—— days','All authorized'],st:'ok',pill:'Active'},
        {c:['tr3slog-prod-partners','Production','Time based','geo-prod-miami','—— days','Partners and carriers'],st:'ok',pill:'Active'},
        {c:['tr3slog-staging-fleet','Staging','Accuracy','geo-staging','—— days','Test data'],st:'ok',pill:'Active'},
        {c:['tr3slog-dev-fleet','Development','None','geo-dev','—— days','Synthetic data'],st:'warn',pill:'Testing only'},
        {c:['tr3slog-prod-venezuela','Production','Accuracy and distance','—','—','—'],st:'neutral',pill:'Not created'}]},
      panels:[{t:'Operations on a tracker',items:[{k:'Create',v:'With environment, filter and scope declared'},{k:'Link geofences',v:'One collection per tracker'},{k:'Query current position',v:'For authorized devices'},{k:'Query history',v:'By range and with permission'},{k:'Change filter',v:'Requires approval and is logged'},{k:'Deactivate',v:'Stops evaluation, keeps history'}]},
        {t:'Environment separation',items:[{k:'Real locations in development',v:'Forbidden'},{k:'Credentials',v:'Separate per environment'},{k:'Geofence collections',v:'Separate per environment'},{k:'Logs and alarms',v:'Separate per environment'},{k:'Test data',v:'Synthetic and labeled as such'}]}],
      note:'The Venezuela tracker shows as not created because the market is not activated yet. No production resource is created before the corresponding approval.'
    },
    trackersync: {
      title:'Tracker synchronization', sub:'Seven steps per accepted position, with explicit handling of partial failures.',
      steps:{t:'Path of an accepted position',items:[
        {n:'1',t:'Validate',d:'Authentication, authorization, route, shift and quality. What fails is logged with a reason.'},
        {n:'2',t:'Normalize',d:'Units, accuracy, heading and time in a single format, with a quality flag.'},
        {n:'3',t:'Send to the tracker',d:'The position is recorded in Amazon Location Tracker, which applies its filter and evaluates geofences.'},
        {n:'4',t:'Store the result',d:'Current position in DynamoDB plus a historical record with tracker status.'},
        {n:'5',t:'Publish live',d:'AppSync Events publishes to the authorized organization, route and vehicle channels.'},
        {n:'6',t:'Record metrics',d:'Latency, accuracy, result and volume per organization in CloudWatch.'},
        {n:'7',t:'Recalculate if needed',d:'ETA is recalculated only when the change is large enough to matter operationally.'}]},
      list:{t:'Partial failures',exp:false,cols:['Failure','Effect','Recovery','Position lost'],rows:[
        {c:['Tracker unavailable','Geofences not evaluated','Temporary queue and retry with backoff','No'],st:'warn',pill:'Degraded'},
        {c:['Database unavailable','No current position','Retry and alarm','No'],st:'bad',pill:'Blocking'},
        {c:['AppSync unavailable','The map does not update live','Clients fall back to periodic polling','No'],st:'warn',pill:'Degraded'},
        {c:['EventBridge unavailable','Geofence events delayed','Retry and failure queue','No'],st:'warn',pill:'Degraded'},
        {c:['Metrics unavailable','Visibility is lost','Local buffering and resend','No'],st:'neutral',pill:'Minor'},
        {c:['Tracker timeout','Unknown result','Idempotent retry by sequence','No'],st:'warn',pill:'Degraded'}]},
      note:'An accepted position survives even when a later step fails. Retries are idempotent by sequence number, so reprocessing never duplicates the track.'
    }
  };
})();
