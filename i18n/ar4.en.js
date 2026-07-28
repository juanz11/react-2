// GPS architecture: observability, secrets and delivery (331–340) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.ar4 = {
    shell: { portal:'Architecture · observability and delivery', account:'TR3SLOG · Technical platform', signout:'Sign out', searchPh:'Search metric, alarm, secret or correlation ID',
      demo:'Reference figures', section:{obs:'Observability',sec:'Secrets and audit',del:'Delivery and environments'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{sysadmin:'System administrator',arch:'Platform architect',devops:'DevOps and SRE',secadm:'Security administrator',backend:'Backend engineer',mobile:'Mobile engineer',datadm:'Data administrator',qa:'QA engineer',privadm:'Privacy administrator',ops:'Operations manager'} },
    nav: { logs:'Centralized logs', metrics:'Metrics', alarms:'Operational alarms', correlation:'Correlation IDs', audit:'Technical audit', secrets:'Secrets management', iac:'Infrastructure as code', envs:'Environments', tests:'Architecture tests', health:'Tracking health center' },
    common: { export:'Export', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive', copy:'Copy',
      empty:'No records for the selected criteria.', emptyHint:'Adjust the filters or the date range.',
      errorT:'Could not load the data', errorHint:'The service did not respond. Internal code SRV-503.', retry:'Retry',
      offlineT:'Offline', offlineHint:'Showing cached data; actions are queued.',
      deniedT:'This view is restricted to technical administrators', deniedHint:'Observability exposes logs, secrets and infrastructure definitions; only authorized technical roles can inspect it.',
      required:'Complete the required fields.', exported:'Export prepared.', copied:'Content copied.',
      restricted:'Restricted technical view' },

    logs: {
      title:'Centralized logs', sub:'One place to query the logs of every tracking service, without unnecessary coordinates.',
      filters:['All','Last 15 min','Last hour','Errors','Authentication','Deletions'],
      list:{t:'Log groups',exp:true,cols:['Group','Source','Content','Retention','Coordinates','Level'],rows:[
        {c:['api-gateway','Amazon API Gateway','Requests, codes and latency','—— days','No','INFO and ERROR'],st:'ok',pill:'Active'},
        {c:['ingestion','AWS Lambda','Validation, result and correlation ID','—— days','Only when rejection is about quality','INFO and ERROR'],st:'ok',pill:'Active'},
        {c:['appsync','AWS AppSync','Subscriptions, publishes and refusals','—— days','No','INFO and ERROR'],st:'ok',pill:'Active'},
        {c:['geofence-processing','Lambda and EventBridge','Events and actions produced','—— days','Reduced to sector','INFO and ERROR'],st:'ok',pill:'Active'},
        {c:['events','EventBridge','Event delivery and failures','—— days','No','INFO and ERROR'],st:'ok',pill:'Active'},
        {c:['database','Aurora and DynamoDB','Errors, slowness and saturation','—— days','No','WARN and ERROR'],st:'ok',pill:'Active'},
        {c:['auth','Device authentication','Successes and failures, no credentials','—— days','No','INFO and WARN'],st:'ok',pill:'Active'},
        {c:['mobile-errors','Driver app','Client failures and version','—— days','No','ERROR'],st:'warn',pill:'Active'},
        {c:['google-integration','Google Maps','Errors and quota consumption','—— days','No','WARN and ERROR'],st:'ok',pill:'Active'},
        {c:['deletion','Deletion processes','What was deleted and under which policy','—— years','No','INFO'],st:'ok',pill:'Active'}]},
      panels:[{t:'Content rules',items:[{k:'Full coordinates',v:'Only when indispensable'},{k:'Credentials and tokens',v:'Never'},{k:'Personal data',v:'Internal identifiers, not names'},{k:'Error payload',v:'Trimmed, no sensitive fields'},{k:'Querying',v:'Logged as technical access'},{k:'Patterns to metrics',v:'Frequent errors become metrics'}]}],
      note:'Technical logs are not a second location history. When a coordinate is not needed to diagnose, it is not written.'
    },
    metrics: {
      title:'Metrics', sub:'Thirteen metrics with their unit, dimensions and declared use. What is not used to decide is not measured.',
      list:{t:'Recorded metrics',exp:true,cols:['Metric','Unit','Dimensions','What it is used for','Alarm'],rows:[
        {c:['Positions received','Count per minute','Organization, environment','Volume and drop detection','Yes'],st:'ok',pill:'Active'},
        {c:['Positions rejected','Count and percentage','Reason, organization','Data quality and app problems','Yes'],st:'ok',pill:'Active'},
        {c:['Ingestion latency','Milliseconds','Hop, environment','Map experience','Yes'],st:'ok',pill:'Active'},
        {c:['GPS accuracy','Meters, percentiles','Organization, platform','Device quality','No'],st:'ok',pill:'Active'},
        {c:['Devices offline','Count','Organization','Operations and support','Yes'],st:'ok',pill:'Active'},
        {c:['Authentication errors','Count','Device, reason','Security','Yes'],st:'ok',pill:'Active'},
        {c:['Geofence events','Count','Type, geofence','Operations and verification','Yes'],st:'ok',pill:'Active'},
        {c:['Publish failures','Count','Channel','Real-time health','Yes'],st:'ok',pill:'Active'},
        {c:['Live connections','Count','Organization, role','Capacity and cost','Yes'],st:'ok',pill:'Active'},
        {c:['Map errors','Count','Type, domain','Visualization health','Yes'],st:'ok',pill:'Active'},
        {c:['Retries','Count','Service','Stability','Yes'],st:'ok',pill:'Active'},
        {c:['Queue sizes','Message count','Queue','Backlog and potential loss','Yes'],st:'ok',pill:'Active'},
        {c:['Usage per organization','Positions and calls','Organization','Cost and internal billing','No'],st:'ok',pill:'Active'}]},
      panels:[{t:'How they are read',items:[{k:'Percentiles',v:'p95 for latency, not the average'},{k:'Comparison',v:'Against the same hour last week'},{k:'Granularity',v:'One minute for operations, one hour for cost'},{k:'Metric retention',v:'—— days detailed, then aggregated'},{k:'Per organization',v:'Without exposing one organization\u2019s data to another'}]}],
      note:'Latency is watched at the 95th percentile, not the average: the average hides precisely the drivers and clients who are seeing a slow map.'
    },
    alarms: {
      title:'Operational alarms', sub:'Ten alarms with a threshold, a recipient and an expected action. An alarm with no action gets deleted.',
      stats:[{k:'Configured alarms',v:'——',d:'Production'},{k:'Alarms firing now',v:'——',d:'Reference'},{k:'Silenced',v:'——',d:'With an expiry'},{k:'No activity in —— days',v:'——',d:'Review candidates'}],
      list:{t:'Defined alarms',exp:true,cols:['Alarm','Condition','Severity','Recipient','Expected action'],rows:[
        {c:['API high error rate','5xx above —— % for —— min','High','On-call engineer','Check the deployment and dependencies'],st:'bad',pill:'Active'},
        {c:['High latency','p95 above —— ms for —— min','High','On-call engineer','Check tracker and database'],st:'bad',pill:'Active'},
        {c:['Abnormal drop in positions','—— % below the hourly mean','High','On-call and operations','Verify app, network and shifts'],st:'bad',pill:'Active'},
        {c:['Devices not updating','—— devices over the threshold','Medium','Operations','Contact the drivers'],st:'warn',pill:'Active'},
        {c:['AppSync failures','Failed publishes above —— %','High','On-call engineer','Check service and quotas'],st:'bad',pill:'Active'},
        {c:['Failure queue with messages','Any message','High','On-call engineer','Diagnose and reprocess'],st:'bad',pill:'Active'},
        {c:['Geofences without events','No events in —— h with active routes','Medium','Operations and engineering','Verify link and filters'],st:'warn',pill:'Active'},
        {c:['Database saturated','Capacity above —— %','High','On-call engineer','Scale and review queries'],st:'bad',pill:'Active'},
        {c:['Authentication failures','—— attempts in —— min','High','Security','Investigate and block if needed'],st:'bad',pill:'Active'},
        {c:['Abnormal cost','Above —— % of the daily budget','Medium','Architecture and leadership','Review consumption per service'],st:'warn',pill:'Active'}]},
      note:'Every alarm declares who receives it and what they are expected to do. An alarm with no owner and no action only trains the team to ignore notices.'
    },
    correlation: {
      title:'Correlation IDs and traceability', sub:'One identifier follows the position along the whole path, so a case can be followed end to end.',
      code:{t:'Identifier propagation',tag:'X-Correlation-Id',caption:'The identifier is generated by the mobile app and preserved by every service on the path.',code:'Driver app                X-Correlation-Id: 8f2c...  (generated on device)\n        ↓\nAmazon API Gateway        preserves the header and logs it\n        ↓\nIngestion service         writes it to the log and to the position\n        ↓\nAmazon Location Tracker   stored alongside the tracker result\n        ↓\nDatabase                  correlation_id column on position and events\n        ↓\nAppSync Events            travels in the published message\n        ↓\nMap                       available in the technical detail\n        ↓\nCloudWatch                lets you gather every log of the case\n\n// Looking up a complete case\ncorrelationId = 8f2c...  → request, validation, tracker, event,\n                           publish, per-hop latency and errors'},
      list:{t:'What it lets you investigate',exp:false,cols:['Question','How it is answered','Source'],rows:[
        {c:['Why did this position not appear on the map?','Follow the identifier hop by hop','Logs and metrics'],st:'ok',pill:'Answerable'},
        {c:['Why was this position rejected?','Reason recorded at ingestion','Logs'],st:'ok',pill:'Answerable'},
        {c:['Why was no geofence event produced?','Tracker and event bus results','Logs and events'],st:'ok',pill:'Answerable'},
        {c:['How long did device to map take?','Per-hop latency for the same identifier','Metrics'],st:'ok',pill:'Answerable'},
        {c:['Who looked at this location?','Access log for the same case','Audit'],st:'ok',pill:'Answerable'},
        {c:['What happened to the driver\u2019s batch?','Batch identifier and per-position result','Logs'],st:'ok',pill:'Answerable'}]},
      note:'Without a shared identifier, investigating a lost position means cross-referencing logs by approximate time. With it, the whole case comes back in one query.'
    },
    audit: {
      title:'Technical audit', sub:'Every action on the architecture is recorded: who, what, on which resource and with what result.',
      filters:['All','Configuration changes','Access','Deployments','Secrets','Deletions'],
      list:{t:'Audit log',exp:true,cols:['Date','User','Service','Action','Resource','Result','Previous value','New value'],rows:[
        {c:['——-——-—— ——:——','—— ——','Amazon Location','Filter change','tr3slog-prod-fleet','Applied','Time based','Accuracy and distance'],st:'ok',pill:'Audited'},
        {c:['——-——-—— ——:——','—— ——','Devices','Revocation','device-0005','Applied','Active','Revoked'],st:'ok',pill:'Audited'},
        {c:['——-——-—— ——:——','—— ——','GPS capture','Interval change','org-001','Applied','—— s','—— s'],st:'ok',pill:'Audited'},
        {c:['——-——-—— ——:——','—— ——','Secrets','Key rotation','google-maps-key','Applied','—','—'],st:'ok',pill:'Audited'},
        {c:['——-——-—— ——:——','—— ——','Geofences','Creation','geo-yard-north','Applied','—','Polygon'],st:'ok',pill:'Audited'},
        {c:['——-——-—— ——:——','—— ——','AppSync','Subscription attempt','organization channel','Refused','—','—'],st:'bad',pill:'Denied'},
        {c:['——-——-—— ——:——','—— ——','Retention','Scheduled deletion','expired positions','Applied','—— records','0'],st:'ok',pill:'Audited'}]},
      panels:[{t:'Mandatory fields',items:[{k:'User',v:'Authenticated identity, not a shared account'},{k:'Service and action',v:'Normalized'},{k:'Resource',v:'Exact identifier'},{k:'Result',v:'Applied, refused or partial'},{k:'Date and time',v:'With time zone'},{k:'Correlation ID',v:'When the change comes from a flow'},{k:'Organization',v:'When the change affects one'},{k:'IP and device',v:'When applicable'},{k:'Previous and new value',v:'Never including secrets'}]}],
      note:'The audit log never stores a secret\u2019s content — only that it rotated, when, and on whose order. Auditing must not create a second copy of the secret.'
    },
    secrets: {
      title:'Secrets management', sub:'Secrets live in a managed store, with least privilege and scheduled rotation.',
      list:{t:'Managed secrets',exp:true,cols:['Secret','Use','Store','Rotation','Who can read it'],rows:[
        {c:['google-maps-browser-key','Map load in the browser','Secrets Manager and protected variable','Every —— days','Configuration service'],st:'ok',pill:'Restricted'},
        {c:['google-server-key','Google services from the backend','Secrets Manager','Every —— days','Backend service only'],st:'ok',pill:'Restricted'},
        {c:['device-token-signing','Device token signing','KMS','Every —— days','Authentication service'],st:'ok',pill:'Restricted'},
        {c:['db-credentials','Aurora PostgreSQL access','Secrets Manager with automatic rotation','Every —— days','Data services'],st:'ok',pill:'Restricted'},
        {c:['webhook-secret','Signing inbound webhooks','Secrets Manager','Every —— days','Integrations service'],st:'ok',pill:'Restricted'},
        {c:['appsync-api-key','Administrative access to events','Secrets Manager','Every —— days','Real-time service'],st:'ok',pill:'Restricted'},
        {c:['export-encryption-key','Export encryption','KMS','Every —— days','Export service'],st:'ok',pill:'Restricted'}]},
      panels:[{t:'Rules',items:[{k:'Secrets in the repository',v:'Forbidden, checked on every change'},{k:'Secrets in the mobile app',v:'Forbidden'},{k:'Permissions',v:'Least privilege, per service not per team'},{k:'Environment separation',v:'One secret per environment, never reused'},{k:'Human reads',v:'Exceptional, with approval and logging'},{k:'On suspected leak',v:'Immediate rotation and access review'}]},
        {t:'What KMS encrypts',items:[{k:'Positions at rest',v:'TR3SLOG-managed key'},{k:'Exports',v:'Per-organization key when applicable'},{k:'Backups',v:'Always encrypted'},{k:'Failure-queue payloads',v:'Encrypted'},{k:'Token signing',v:'Dedicated key'}]}],
      note:'The browser key exists because it must reach the client, which is why it is restricted by domain and by API. Server keys never leave the backend.'
    },
    iac: {
      title:'Infrastructure as code', sub:'Production is not configured by hand. Every tracking resource is defined and versioned.',
      list:{t:'Defined resources',exp:true,cols:['Resource','Service','Defined in code','Manual change','Review required'],rows:[
        {c:['Front door','API Gateway','Yes','Blocked','Two reviewers'],st:'ok',pill:'Versioned'},
        {c:['Ingestion','Lambda or ECS','Yes','Blocked','Two reviewers'],st:'ok',pill:'Versioned'},
        {c:['Trackers','Amazon Location','Yes','Blocked','Architecture'],st:'ok',pill:'Versioned'},
        {c:['Geofences','Amazon Location','Definition yes, geometry via UI','Allowed with audit','Operations'],st:'warn',pill:'Mixed'},
        {c:['Event bus','EventBridge','Yes','Blocked','Two reviewers'],st:'ok',pill:'Versioned'},
        {c:['Real time','AppSync','Yes','Blocked','Two reviewers'],st:'ok',pill:'Versioned'},
        {c:['Databases','Aurora and DynamoDB','Yes','Blocked','Data and architecture'],st:'ok',pill:'Versioned'},
        {c:['Observability','CloudWatch','Yes','Blocked','DevOps'],st:'ok',pill:'Versioned'},
        {c:['Permissions','IAM','Yes','Blocked','Security'],st:'ok',pill:'Versioned'},
        {c:['Keys','KMS','Yes','Blocked','Security'],st:'ok',pill:'Versioned'},
        {c:['Secrets','Secrets Manager','Definition yes, values no','Values by rotation','Security'],st:'ok',pill:'Mixed'},
        {c:['Queues','SQS and failure queue','Yes','Blocked','DevOps'],st:'ok',pill:'Versioned'},
        {c:['Alarms','CloudWatch Alarms','Yes','Blocked','DevOps'],st:'ok',pill:'Versioned'}]},
      panels:[{t:'Change process',items:[{k:'Proposal',v:'Repository change with a description'},{k:'Preview',v:'Plan diff reviewed before applying'},{k:'Review',v:'Two reviewers for production'},{k:'Apply',v:'Automated, never from a console'},{k:'Record',v:'Who approved, what changed and when'},{k:'Rollback',v:'Defined before applying'}]}],
      note:'Geofence geometries are edited in the interface because operations owns them, not engineering. The change is audited exactly like any deployment.'
    },
    envs: {
      title:'Environments', sub:'Four environments separated in resources, data and credentials. Development has no real locations.',
      list:{t:'Separation per environment',exp:true,cols:['Element','Development','Testing','Staging','Production'],rows:[
        {c:['Account or resources','Separate','Separate','Separate','Separate'],st:'ok',pill:'Isolated'},
        {c:['Database','Synthetic','Synthetic','Anonymized','Real'],st:'ok',pill:'Isolated'},
        {c:['Trackers','tr3slog-dev-fleet','tr3slog-test-fleet','tr3slog-staging-fleet','tr3slog-prod-fleet'],st:'ok',pill:'Isolated'},
        {c:['Geofences','geo-dev','geo-test','geo-staging','geo-prod-miami'],st:'ok',pill:'Isolated'},
        {c:['Map keys','Own key','Own key','Own key','Own key'],st:'ok',pill:'Isolated'},
        {c:['Real-time endpoint','Own','Own','Own','Own'],st:'ok',pill:'Isolated'},
        {c:['Logs','Own','Own','Own','Own'],st:'ok',pill:'Isolated'},
        {c:['Alerts','To the team','To the team','To the team','To on-call'],st:'ok',pill:'Isolated'},
        {c:['Real locations','Forbidden','Forbidden','Anonymized','Real'],st:'bad',pill:'Firm rule'},
        {c:['Client data','Synthetic','Synthetic','Anonymized','Real'],st:'bad',pill:'Firm rule'}]},
      panels:[{t:'Test data',items:[{k:'Origin',v:'Generated, never copied from production'},{k:'Labeling',v:'Identifiers with a test prefix'},{k:'Coordinates',v:'Declared test zones'},{k:'Drivers',v:'Fictional profiles'},{k:'If real data is found',v:'Deleted and the incident documented'}]},
        {t:'Promotion between environments',items:[{k:'Code',v:'The same artifact moves up the environments'},{k:'Configuration',v:'Per environment, never inside the artifact'},{k:'Data',v:'Not promoted'},{k:'Mandatory tests',v:'Before staging and before production'},{k:'Production approval',v:'Requires a named owner'}]}],
      note:'Copying production data into development to "test with real data" is exactly what the privacy module forbids. Test data is generated.'
    },
    tests: {
      title:'GPS architecture tests', sub:'Thirteen tests with their pass condition. A change does not reach production without them.',
      list:{t:'Defined tests',exp:true,cols:['Test','What it verifies','Pass condition','Frequency'],rows:[
        {c:['Ingestion','Acceptance of valid positions','—— % accepted with latency under target','Every change'],st:'ok',pill:'Automated'},
        {c:['Authentication','Rejection of invalid and revoked tokens','Zero improper acceptances','Every change'],st:'ok',pill:'Automated'},
        {c:['Duplicates','Same batch sent twice','Zero duplicate records','Every change'],st:'ok',pill:'Automated'},
        {c:['Offline','Capture with no network, later upload','Complete track with capture times','Every release'],st:'ok',pill:'Automated'},
        {c:['Batch upload','Batch with valid and invalid positions','Correct per-position result','Every change'],st:'ok',pill:'Automated'},
        {c:['Geofences','Simulated enter and exit','Events produced exactly once','Every change'],st:'ok',pill:'Automated'},
        {c:['Reconnection','Network cut on the client','Recovery with no duplicates or jumps','Every release'],st:'ok',pill:'Automated'},
        {c:['Real time','Publish and subscribe per channel','Zero messages on unauthorized channels','Every change'],st:'ok',pill:'Automated'},
        {c:['Maps','Load and rendering','No key or quota errors','Every release'],st:'warn',pill:'Semi-automated'},
        {c:['Load','—— positions per minute sustained','p95 latency under target','Before each peak season'],st:'warn',pill:'Scheduled'},
        {c:['Privacy','Access from each role','Zero access outside permission','Every permission change'],st:'bad',pill:'Blocking'},
        {c:['Retention','Simulated expiry','Deletion with a certificate','Monthly'],st:'ok',pill:'Scheduled'},
        {c:['Recovery','Simulated failure of each service','Correct degraded mode and zero loss','Quarterly'],st:'warn',pill:'Scheduled'}]},
      note:'The privacy test is blocking: if a role reaches something that does not belong to it, the change does not move forward even when everything else works.'
    },
    health: {
      title:'Tracking health center', sub:'One screen to answer whether tracking is working and, if not, where it stopped.',
      stats:[{k:'Overall status',v:'——',d:'Reference'},{k:'Device to map latency',v:'—— ms',d:'p95'},{k:'Last position processed',v:'—— s ago',d:'Reference'},{k:'Last geofence event',v:'—— s ago',d:'Reference'},{k:'Last live message',v:'—— s ago',d:'Reference'},{k:'Messages in queues',v:'——',d:'Needs review'},{k:'Open alarms',v:'——',d:'CloudWatch'},{k:'Availability this month',v:'—— %',d:'Reference'}],
      list:{t:'Components',exp:true,cols:['Component','Status','Latency','Last activity','Open incident'],rows:[
        {c:['Positions API','Operational','—— ms','—— s ago','No'],st:'ok',pill:'Operational'},
        {c:['Ingestion service','Operational','—— ms','—— s ago','No'],st:'ok',pill:'Operational'},
        {c:['Tracker','Operational','—— ms','—— s ago','No'],st:'ok',pill:'Operational'},
        {c:['Geofences and event bus','Operational','—— ms','—— s ago','No'],st:'ok',pill:'Operational'},
        {c:['Real time','Operational','—— ms','—— s ago','No'],st:'ok',pill:'Operational'},
        {c:['Database','Operational','—— ms','—— s ago','No'],st:'ok',pill:'Operational'},
        {c:['Queues','Messages present','—','—— min ago','Yes'],st:'warn',pill:'Review'},
        {c:['Map visualization','Quota at —— %','—— ms','—— s ago','No'],st:'warn',pill:'Watched'},
        {c:['Driver app','Version —— on —— % of devices','—','—— s ago','No'],st:'ok',pill:'Operational'},
        {c:['Google Fleet Engine','Not connected','—','—','No'],st:'neutral',pill:'Not implemented'}]},
      panels:[{t:'Availability history',items:[{k:'Current month',v:'—— %'},{k:'Previous month',v:'—— %'},{k:'Incidents this month',v:'——'},{k:'Mean time to detect',v:'—— min'},{k:'Mean time to recover',v:'—— min'},{k:'Longest incident',v:'—— min'}]}],
      note:'This screen exists to answer one concrete question during an incident: at which component did the position\u2019s path stop? Everything else is secondary.'
    }
  };
})();
