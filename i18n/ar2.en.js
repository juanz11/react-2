// GPS architecture: geofences, events and real time (311–320) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.ar2 = {
    shell: { portal:'Architecture · events and real time', account:'TR3SLOG · Technical platform', signout:'Sign out', searchPh:'Search geofence, channel, event or correlation ID',
      demo:'Reference figures', section:{geo:'Geofences and events',live:'Real time',maps:'Visualization'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{sysadmin:'System administrator',arch:'Platform architect',devops:'DevOps and SRE',secadm:'Security administrator',backend:'Backend engineer',mobile:'Mobile engineer',datadm:'Data administrator',qa:'QA engineer',privadm:'Privacy administrator',ops:'Operations manager'} },
    nav: { geofences:'Geofence management', trackergeo:'Tracker and geofence link', geoevents:'Event processing', geohistory:'Event history', live:'Live update service', channels:'Event channels', wsconn:'WebSocket connections', distribution:'Position distribution', gmaps:'Google Maps JavaScript', fleetengine:'Google Fleet Engine' },
    common: { export:'Export', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive', copy:'Copy',
      empty:'No records for the selected criteria.', emptyHint:'Adjust the filters or the date range.',
      errorT:'Could not load the data', errorHint:'The service did not respond. Internal code SRV-503.', retry:'Retry',
      offlineT:'Offline', offlineHint:'Showing cached data; actions are queued.',
      deniedT:'This view is restricted to technical administrators', deniedHint:'The event architecture exposes channels, devices and services; only authorized technical roles can inspect it.',
      required:'Complete the required fields.', exported:'Export prepared.', copied:'Content copied.',
      restricted:'Restricted technical view' },

    geofences: {
      title:'Geofence management', sub:'Geofences describe operational places. Entering or leaving one produces an event, not a completed delivery.',
      stats:[{k:'Active geofences',v:'——',d:'Production'},{k:'Collections',v:'——',d:'Per environment'},{k:'Events today',v:'——',d:'Reference'},{k:'Geofences without events',v:'——',d:'Needs review'}],
      filters:['All','Warehouses','Hubs','Pickups','Deliveries','Restricted zones'],
      list:{t:'Defined geofences',exp:true,cols:['Geofence','Place type','Geometry','Radius or vertices','Collection','Events produced'],rows:[
        {c:['geo-hub-miami-01','Hub','Polygon','—— vertices','geo-prod-miami','ENTER and EXIT'],st:'ok',pill:'Active'},
        {c:['geo-wh-miami-01','Warehouse','Polygon','—— vertices','geo-prod-miami','ENTER and EXIT'],st:'ok',pill:'Active'},
        {c:['geo-pickup-zone-03','Pickup','Circle','—— m','geo-prod-miami','ENTER'],st:'ok',pill:'Active'},
        {c:['geo-delivery-sector-11','Delivery','Circle','—— m','geo-prod-miami','ENTER'],st:'ok',pill:'Active'},
        {c:['geo-restricted-port','Restricted zone','Multipolygon','—— areas','geo-prod-miami','ENTER'],st:'warn',pill:'With alert'},
        {c:['geo-yard-north','Vehicle yard','Polygon','—— vertices','geo-prod-miami','ENTER and EXIT'],st:'ok',pill:'Active'},
        {c:['geo-service-area-mia','Service area','Multipolygon','—— areas','geo-prod-miami','EXIT'],st:'ok',pill:'Active'},
        {c:['geo-border-operational','Operational border','Polygon','—— vertices','geo-prod-miami','EXIT'],st:'warn',pill:'With alert'}]},
      panels:[{t:'Supported geometries',items:[{k:'Circle',v:'Center and radius in meters'},{k:'Polygon',v:'Closed list of vertices'},{k:'Multipolygon',v:'Several areas in one geofence'},{k:'Minimum accuracy',v:'Only evaluated with positions above the threshold'},{k:'Margin',v:'Radius widened —— m to avoid bouncing'}]},
        {t:'What a geofence does not decide',items:[{k:'Delivery completed',v:'Requires proof of delivery'},{k:'Pickup completed',v:'Requires driver confirmation'},{k:'SLA compliance',v:'Computed from confirmed events'},{k:'Charging the client',v:'Never triggered by a geofence'},{k:'Route closure',v:'Requires an explicit action'}]}],
      note:'A geofence indicates proximity, not fulfillment. Marking a delivery complete because a radius was entered would produce false data and legitimate complaints.'
    },
    trackergeo: {
      title:'Tracker and geofence link', sub:'A tracker evaluates incoming positions against a geofence collection from its own environment.',
      list:{t:'Links',exp:true,cols:['Tracker','Collection','Environment','Market','Applicable devices','Evaluation rule','Linked since'],rows:[
        {c:['tr3slog-prod-fleet','geo-prod-miami','Production','Miami','Own fleet','Every position above the accuracy threshold','——-——-——'],st:'ok',pill:'Active'},
        {c:['tr3slog-prod-partners','geo-prod-miami','Production','Miami','Partners and carriers','Hub and warehouse geofences only','——-——-——'],st:'ok',pill:'Active'},
        {c:['tr3slog-staging-fleet','geo-staging','Staging','Testing','Test devices','All','——-——-——'],st:'ok',pill:'Active'},
        {c:['tr3slog-dev-fleet','geo-dev','Development','Synthetic','Synthetic devices','All','——-——-——'],st:'warn',pill:'Testing only'},
        {c:['tr3slog-prod-venezuela','—','Production','Venezuela','—','—','—'],st:'neutral',pill:'Not created'}]},
      panels:[{t:'Link rules',items:[{k:'One tracker, one collection',v:'Avoids ambiguous evaluation'},{k:'Same environment',v:'Production never evaluates test geofences'},{k:'Collection change',v:'Requires approval and is logged'},{k:'Scope by geofence type',v:'Partners see fewer geofences'},{k:'History',v:'Every link and unlink is retained'}]},
        {t:'On unlinking',items:[{k:'New events',v:'Stop being produced'},{k:'Previous events',v:'Kept with their context'},{k:'Active routes',v:'The dispatcher is notified'},{k:'Reason',v:'Required'}]}],
      note:'Changing a production tracker\u2019s geofence collection changes which arrivals get detected. That is why the change is approved beforehand and logged with its reason.'
    },
    geoevents: {
      title:'Geographic event processing', sub:'ENTER and EXIT events arrive over the event bus and translate into bounded operational actions.',
      code:{t:'Incoming event',tag:'EventBridge · Amazon Location',caption:'The event is enriched with route, stop and organization before any action is produced.',code:'{\n  "detail-type": "Location Geofence Event",\n  "source": "aws.geo",\n  "detail": {\n    "EventType": "ENTER",\n    "GeofenceId": "geo-hub-miami-01",\n    "DeviceId": "device-0001",\n    "SampleTime": "2026-07-27T14:30:00Z",\n    "Position": [-80.1918, 25.7617],\n    "Accuracy": { "Horizontal": 8.5 }\n  }\n}\n\n// Internal enrichment\n{\n  "eventId": "evt-0000",\n  "correlationId": "<uuid>",\n  "organizationId": "org-001",\n  "routeId": "route-0001",\n  "stopId": "stop-0004",\n  "driverId": "driver-0456",\n  "vehicleId": "vehicle-0789",\n  "action": "ARRIVAL_SUGGESTED",\n  "requiresConfirmation": true\n}'},
      list:{t:'Actions per event',exp:false,cols:['Event','Geofence','Automatic action','Needs confirmation','Notifies'],rows:[
        {c:['ENTER','Pickup','Suggest pickup arrival','Yes, from the driver','Dispatcher'],st:'warn',pill:'Suggestion'},
        {c:['ENTER','Delivery','Suggest delivery arrival','Yes, with proof of delivery','Client and dispatcher'],st:'warn',pill:'Suggestion'},
        {c:['EXIT','Hub','Record hub departure','No','Dispatcher'],st:'ok',pill:'Automatic'},
        {c:['ENTER','Warehouse','Record warehouse arrival','No','Warehouse'],st:'ok',pill:'Automatic'},
        {c:['ENTER','Restricted zone','Raise a high-severity alert','No','Dispatcher and security'],st:'bad',pill:'Alert'},
        {c:['EXIT','Service area','Raise a coverage alert','No','Dispatcher'],st:'warn',pill:'Alert'},
        {c:['EXIT','Operational border','Raise an alert and log it','No','Operations'],st:'bad',pill:'Alert'},
        {c:['ENTER','Vehicle yard','Suggest end of shift','Yes, from the supervisor','Supervisor'],st:'warn',pill:'Suggestion'},
        {c:['ENTER or EXIT','Any','Update ETA and publish live','No','Authorized subscribers'],st:'ok',pill:'Automatic'}]},
      note:'No automatic action closes a stop. The geofence suggests and a person confirms, so the operational record keeps reflecting what actually happened.'
    },
    geohistory: {
      title:'Geographic event history', sub:'Every event is recorded with its full context and its correlation ID.',
      filters:['All','ENTER','EXIT','Alerts','Confirmation pending','Last 24 h'],
      list:{t:'Recorded events',exp:true,cols:['Event','Type','Geofence','Device','Route','Time','Accuracy','Action produced','Result'],rows:[
        {c:['evt-0001','ENTER','geo-hub-miami-01','device-0001','route-0001','——:——','—— m','Hub departure recorded','Applied'],st:'ok',pill:'Processed'},
        {c:['evt-0002','ENTER','geo-delivery-sector-11','device-0001','route-0001','——:——','—— m','Arrival suggested','Awaiting proof'],st:'warn',pill:'Pending'},
        {c:['evt-0003','ENTER','geo-restricted-port','device-0004','route-0117','——:——','—— m','Restricted zone alert','Escalated'],st:'bad',pill:'Alert'},
        {c:['evt-0004','EXIT','geo-service-area-mia','device-0002','route-0114','——:——','—— m','Coverage alert','Notified'],st:'warn',pill:'Alert'},
        {c:['evt-0005','ENTER','geo-wh-miami-01','device-0003','route-0109','——:——','—— m','Warehouse arrival','Applied'],st:'ok',pill:'Processed'},
        {c:['evt-0006','ENTER','geo-pickup-zone-03','device-0002','route-0114','——:——','—— m','Arrival suggested','Confirmed'],st:'ok',pill:'Processed'},
        {c:['evt-0007','EXIT','geo-hub-miami-01','device-0005','—','——:——','—— m','Discarded: no active route','Discarded'],st:'neutral',pill:'Discarded'}]},
      panels:[{t:'Record fields',items:[{k:'Event and type',v:'Identifier and ENTER or EXIT'},{k:'Device, driver and vehicle',v:'Internal identifiers'},{k:'Route and geofence',v:'Operational context'},{k:'Time',v:'Of the sample and of processing'},{k:'Position and accuracy',v:'Kept per retention policy'},{k:'Organization',v:'Data isolation'},{k:'Action produced and result',v:'What was done with the event'},{k:'Correlation ID',v:'Link to the source position'}]}],
      note:'A discarded event is recorded too. Knowing an ENTER arrived with no active route matters as much as recording the valid events.'
    },
    live: {
      title:'Live update service', sub:'A managed WebSocket service publishes changes; the platform does not hand-manage connections.',
      list:{t:'Published messages',exp:false,cols:['Message','Content','Frequency','Channels'],rows:[
        {c:['Current position','Coordinates per permission, accuracy and time','Per accepted position','Fleet, route, vehicle'],st:'ok',pill:'Active'},
        {c:['State change','Vehicle or stop state','On change','Fleet, route'],st:'ok',pill:'Active'},
        {c:['ETA','New ETA and confidence','On recalculation','Route, shipment'],st:'ok',pill:'Active'},
        {c:['Geofence enter','Geofence and suggested action','Per event','Route, admin'],st:'ok',pill:'Active'},
        {c:['Geofence exit','Geofence and alert if applicable','Per event','Route, admin'],st:'ok',pill:'Active'},
        {c:['Weak GPS','Reported accuracy','On crossing the threshold','Fleet, route'],st:'warn',pill:'Active'},
        {c:['Driver offline','Time of the last signal','On crossing the threshold','Fleet, admin'],st:'warn',pill:'Active'},
        {c:['Route finished','Closure and summary','On finish','Fleet, route, shipment'],st:'ok',pill:'Active'},
        {c:['Incident','Type and severity','On creation','Fleet, admin'],st:'bad',pill:'Active'}]},
      panels:[{t:'Guarantees and limits',items:[{k:'Delivery',v:'At least once; clients drop duplicates by eventId'},{k:'Ordering',v:'Not guaranteed; ordered by sequence and time'},{k:'Message size',v:'Minimum needed, no extra sensitive data'},{k:'Authorization',v:'Evaluated per channel on every subscription'},{k:'History',v:'Not replayed; queried through the API'},{k:'If the service fails',v:'Clients fall back to periodic polling'}]}],
      note:'A live message carries only what the channel is authorized to see. Precision reduction for clients happens before publishing, not in the browser.'
    },
    channels: {
      title:'Live event channels', sub:'One channel per scope, each with its own authorization. Nobody subscribes to more than belongs to them.',
      code:{t:'Channel structure',tag:'AppSync Events',caption:'Authorization is evaluated at subscription time and revalidated on token renewal.',code:'/org/{organizationId}/fleet          → operations and dispatch\n/org/{organizationId}/route/{routeId} → dispatch and assigned driver\n/org/{organizationId}/vehicle/{vehicleId} → dispatch and supervisor\n/client/{clientId}/shipment/{shipmentId}  → authorized client\n/driver/{driverId}/route/{routeId}    → that driver only\n/admin/system/tracking               → technical administrators\n\n// Authorization rules\nfleet     : internal role with fleet permission in that organization\nroute     : dispatcher of the organization or assigned driver\nvehicle   : dispatcher or supervisor of the vehicle\nshipment  : client who owns the shipment, reduced precision\ndriver    : the driver themselves, current route\nadmin     : technical roles, no client coordinates'},
      list:{t:'Subscription matrix',exp:false,cols:['Channel','Internal operations','Dispatcher','Driver','Client','Technical administrator'],rows:[
        {c:['Organization fleet','Yes','Yes','No','No','Metrics only'],st:'ok',pill:'Defined'},
        {c:['Route','Yes','Yes','Own only','No','Metrics only'],st:'ok',pill:'Defined'},
        {c:['Vehicle','Yes','Yes','Assigned only','No','Metrics only'],st:'ok',pill:'Defined'},
        {c:['Client shipment','Yes','Yes','No','Own only','No'],st:'ok',pill:'Defined'},
        {c:['Driver route','Yes','Yes','Own only','No','No'],st:'ok',pill:'Defined'},
        {c:['Tracking system','No','No','No','No','Yes'],st:'ok',pill:'Defined'}]},
      note:'A client can never subscribe to an organization channel — not even their own. Their channel is the shipment channel, with reduced precision and no other vehicles.'
    },
    wsconn: {
      title:'WebSocket connection management', sub:'The connection lifecycle is handled explicitly, with degradation to periodic polling.',
      steps:{t:'Lifecycle',items:[
        {n:'1',t:'Connect',d:'The client connects with a short-lived session token and declares the channels it needs.'},
        {n:'2',t:'Subscribe',d:'Each channel is authorized separately; an unauthorized subscription is refused without closing the connection.'},
        {n:'3',t:'Heartbeat',d:'A beat every —— s. With no response in —— s the connection is considered lost.'},
        {n:'4',t:'Token expiry',d:'The client renews before expiry; if it does not, the server closes the connection with a reason.'},
        {n:'5',t:'Reconnect',d:'Retries with increasing backoff and jitter, up to —— attempts.'},
        {n:'6',t:'State recovery',d:'On reconnect the current state is queried through the API; missed messages are not replayed.'},
        {n:'7',t:'Degraded mode',d:'After —— failed attempts the client switches to periodic polling and says so on screen.'},
        {n:'8',t:'Close',d:'Closing the view cancels the subscriptions and releases the connection.'}]},
      list:{t:'Connection metrics',exp:false,cols:['Metric','Use','Alarm'],rows:[
        {c:['Active connections','Capacity and cost','Above —— connections'],st:'ok',pill:'Watched'},
        {c:['Subscriptions per connection','Detects clients asking for too much','Above —— channels'],st:'warn',pill:'Watched'},
        {c:['Reconnects per minute','Health of network and service','Above —— per minute'],st:'warn',pill:'Watched'},
        {c:['Refused subscriptions','Possible improper access attempt','Any repetition'],st:'bad',pill:'With alert'},
        {c:['Publish latency','Map experience','Above —— ms'],st:'warn',pill:'Watched'},
        {c:['Clients in degraded mode','Scope of the problem','Above —— % of clients'],st:'warn',pill:'Watched'}]},
      note:'Messages missed during a disconnection are not replayed: on reconnect the current state is queried. Replaying old messages would show stale positions as new.'
    },
    distribution: {
      title:'Position distribution', sub:'The full path, from the device upload to the vehicle moving on the map.',
      steps:{t:'Eight steps',items:[
        {n:'1',t:'The API receives the position',d:'API Gateway authenticates, rate-limits and attaches the correlation ID.'},
        {n:'2',t:'The service validates',d:'Authorization, route, shift, quality and duplicates.'},
        {n:'3',t:'The tracker processes',d:'Amazon Location applies its filter and evaluates the linked geofences.'},
        {n:'4',t:'The database records',d:'Current position for fast reads and history for replay.'},
        {n:'5',t:'AppSync publishes',d:'One message per authorized channel, at the precision that channel is allowed.'},
        {n:'6',t:'The map updates the vehicle',d:'The client interpolates between the previous and the new position.'},
        {n:'7',t:'ETA recalculates if needed',d:'Only when the difference passes the configured threshold.'},
        {n:'8',t:'CloudWatch records',d:'Per-hop latency, result and volume per organization.'}]},
      list:{t:'Latency budget',exp:false,cols:['Hop','Target','Acceptable','Alarm'],rows:[
        {c:['Device to API','—— ms','—— ms','Above —— ms'],st:'ok',pill:'Defined'},
        {c:['Validation','—— ms','—— ms','Above —— ms'],st:'ok',pill:'Defined'},
        {c:['Tracker','—— ms','—— ms','Above —— ms'],st:'ok',pill:'Defined'},
        {c:['Database','—— ms','—— ms','Above —— ms'],st:'ok',pill:'Defined'},
        {c:['Live publish','—— ms','—— ms','Above —— ms'],st:'ok',pill:'Defined'},
        {c:['Total device to map','—— ms','—— ms','Above —— ms'],st:'warn',pill:'Watched'}]},
      note:'The map shows the capture time, not the arrival time. When the latency budget is exceeded, the interface says so instead of presenting the data as instantaneous.'
    },
    gmaps: {
      title:'Google Maps JavaScript integration', sub:'Google Maps renders; Amazon Location is the source of position. Visualization never decides the data.',
      list:{t:'Library usage',exp:false,cols:['Function','Implementation','Data source'],rows:[
        {c:['Base map','TR3SLOG style in light mode','Google Maps'],st:'ok',pill:'Defined'},
        {c:['Vehicle markers','Own markers with state and heading','Amazon Location'],st:'ok',pill:'Defined'},
        {c:['Routes','Drawn from the planned route and recorded track','TR3SLOG platform'],st:'ok',pill:'Defined'},
        {c:['Stops','Markers by type and order','TR3SLOG platform'],st:'ok',pill:'Defined'},
        {c:['Geofences','Polygons and circles drawn','Amazon Location'],st:'ok',pill:'Defined'},
        {c:['Viewport fitting','Fit to route or fleet','Client'],st:'ok',pill:'Defined'},
        {c:['Marker clustering','Own clustering with critical exceptions','Client'],st:'ok',pill:'Defined'},
        {c:['Traffic','Optional Google layer','Google Maps'],st:'warn',pill:'Optional'},
        {c:['Geocoding','Authorized addresses only','Google Maps'],st:'warn',pill:'Restricted'}]},
      panels:[{t:'Key protection',items:[{k:'Browser key',v:'Restricted by domain and by API'},{k:'Server keys',v:'In Secrets Manager, never in the frontend'},{k:'Quotas',v:'Daily cap with an alarm at —— %'},{k:'Allowed domains',v:'TR3SLOG domains only'},{k:'Rotation',v:'Every —— days and on any suspicion'},{k:'Use in testing',v:'Separate key per environment'}]},
        {t:'Costs under watch',items:[{k:'Map loads',v:'Per session and per role'},{k:'Geocoding calls',v:'Cached per authorized address'},{k:'Traffic layer',v:'Off by default'},{k:'Route computation',v:'Bounded by the recalculation policy'}]}],
      note:'Server-scoped keys never reach the browser. The public key is restricted by domain and API, and its consumption is watched with a cost alarm.'
    },
    fleetengine: {
      title:'Google Fleet Engine', sub:'An integration planned for a later stage. It is not connected today, and the whole platform says so.',
      list:{t:'Option comparison',exp:false,cols:['Criterion','Maps JavaScript with Amazon Location','Fleet Engine','Current decision'],rows:[
        {c:['Position source','Amazon Location Tracker','Google fleet model','Amazon Location'],st:'ok',pill:'Decided'},
        {c:['Visual control','Full over markers and routes','Bounded by the Google model','Maps JavaScript'],st:'ok',pill:'Decided'},
        {c:['Trip and task model','TR3SLOG\u2019s own','Managed by Google','Own'],st:'ok',pill:'Decided'},
        {c:['Fleet scale','Fits the current fleet','Built for large fleets','Revisit as we grow'],st:'warn',pill:'To revisit'},
        {c:['Complex scheduled tasks','Own implementation','Included in the service','Own for now'],st:'warn',pill:'To revisit'},
        {c:['Initial complexity','Lower','Higher','Maps JavaScript'],st:'ok',pill:'Decided'},
        {c:['Cost','Predictable','Higher and per vehicle','Maps JavaScript'],st:'ok',pill:'Decided'},
        {c:['Integration status','In use','Not connected','Not implemented'],st:'neutral',pill:'Not implemented'}]},
      panels:[{t:'Conditions to revisit it',items:[{k:'Fleet size',v:'Above —— active vehicles'},{k:'Task complexity',v:'Scheduling the own model cannot cover'},{k:'Budget',v:'Approved for the per-vehicle cost'},{k:'Team',v:'Capacity to maintain two data models'},{k:'Pending decision',v:'Architecture and leadership approval'}]},
        {t:'Firm rule',items:[{k:'Two master sources',v:'Not allowed'},{k:'Amazon Location',v:'Single operational source'},{k:'Fleet Engine',v:'Visualization only if it is ever integrated'},{k:'Migration',v:'Requires a data and reconciliation plan'}]}],
      note:'While the integration does not exist, Fleet Engine appears as not implemented on every screen that mentions it. It is never shown as an available capability.'
    }
  };
})();
