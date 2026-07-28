// Maps: controls, filters, search, legend and states (274–285) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.mp2 = {
    shell: { portal:'Maps · controls and states', account:'TR3SLOG · Map center', signout:'Sign out', searchPh:'Search tracking, route, vehicle, driver or zone',
      demo:'Demo Data · no live GPS', section:{ctrl:'Controls and search',states:'Map states',data:'Missing data'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'No vehicles',error:'Error',offline:'Offline'},
      roles:{ops:'Operations manager',disp:'Dispatcher',driver:'Driver',clientadm:'Client administrator',exec:'Leadership',support:'Customer support',privadm:'Privacy administrator',sysadmin:'System administrator'} },
    nav: { controls:'Map controls', filters:'Filter bar', search:'Map search', legend:'Visual legend', sloading:'Map loading', snosignal:'No signal', sweak:'Weak GPS', serror:'Map error', snovehicles:'No active vehicles', snoroutes:'No routes', snotracking:'No tracking data', soffline:'Offline mode' },
    common: { export:'Export', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No active vehicles right now.', emptyHint:'Check the applied filters, open shifts and assigned routes.',
      errorT:'Could not load the map', errorHint:'The map provider did not respond. Internal code MAP-503.', retry:'Retry',
      offlineT:'Offline', offlineHint:'Showing the last position received, not the current position.',
      deniedT:'You do not have access to this map view', deniedHint:'Each role sees only the fleet, routes and detail that belong to it.',
      required:'Complete the required fields.', exported:'Export prepared.',
      restricted:'View limited by permissions', loadingT:'Loading location and operational routes.', loadingHint:'If loading passes —— seconds, a retry is offered and the provider status is shown.' },
    mstat: { routeTraveled:'Traveled route', routePending:'Pending route', active:'On route', stopped:'Stopped', delayed:'Delayed', nosignal:'No signal', offroute:'Off route', incident:'Incident', inactive:'Inactive',
      updated:'Updated', live:'Live', paused:'Updates paused', accuracy:'Accuracy', lastSignal:'Last signal', nextStop:'Next stop', eta:'ETA', cluster:'vehicles in this area', zoomIn:'Zoom in', zoomOut:'Zoom out', center:'Center', fit:'Fit to route', layers:'Layers', traffic:'Traffic', geofences:'Geofences', refresh:'Refresh', fullscreen:'Full screen', legend:'Legend', hideLegend:'Hide legend', panel:'Fleet panel', collapse:'Collapse panel' },

    controls: {
      title:'Map controls', sub:'Eleven controls at the map edge, reachable by keyboard and by thumb, never covering each other.',
      map:{t:'Controls over the map',panelT:'Fleet',hint:'44 px controls along the right edge'},
      list:{t:'Control inventory',exp:false,cols:['Control','Function','Keyboard shortcut','Touch size','Visible state'],rows:[
        {c:['Zoom in','Increases the zoom level','Plus sign','44 × 44 px','Hover and focus'],st:'ok',pill:'Available'},
        {c:['Zoom out','Decreases the zoom level','Minus sign','44 × 44 px','Hover and focus'],st:'ok',pill:'Available'},
        {c:['Center','Returns to the operating area','Key C','44 × 44 px','Hover and focus'],st:'ok',pill:'Available'},
        {c:['Fit to route','Frames the whole route','Key R','44 × 44 px','Hover and focus'],st:'ok',pill:'Available'},
        {c:['Show all vehicles','Frames the visible fleet','Key V','44 × 44 px','Hover and focus'],st:'ok',pill:'Available'},
        {c:['Change layer','Switches the permitted base map','Key L','44 × 44 px','Pressed'],st:'ok',pill:'Available'},
        {c:['Show traffic','Optional traffic layer','Key T','44 × 44 px','Pressed'],st:'warn',pill:'Intermittent'},
        {c:['Show geofences','Shows zones and restrictions','Key G','44 × 44 px','Pressed'],st:'ok',pill:'Active'},
        {c:['Refresh','Requests fresh data','Panel refresh key','44 × 44 px','Loading'],st:'ok',pill:'Available'},
        {c:['Full screen','Hides the surrounding interface','Key F','44 × 44 px','Pressed'],st:'ok',pill:'Available'},
        {c:['Open legend','Shows what the symbols mean','Key Y','44 × 44 px','Pressed'],st:'ok',pill:'Available'}]},
      panels:[{t:'Control rules',items:[{k:'Accessible label',v:'Every control has one, not just an icon'},{k:'Grouping',v:'At most seven in a column'},{k:'Placement',v:'Right edge, clear of the path'},{k:'Pressed state',v:'Visible for active layers'},{k:'Mouse only',v:'Not allowed'},{k:'Two functions on one button',v:'Not allowed'}]}],
      note:'Controls are never placed over routes or markers. When space shrinks the column gets shorter and the least-used controls move into the layers menu.'
    },
    filters: {
      title:'Filter bar', sub:'Filters sit over the map, not inside a window. On mobile they open as a separate panel.',
      map:{t:'Filtered fleet',panelT:'Fleet',hint:'The result shows in both the map and the list'},
      filters:['All','With alerts','Delayed','No signal','Off route','Stopped'],
      list:{t:'Available filters',exp:false,cols:['Filter','Type','Values','Effect on the map'],rows:[
        {c:['Organization','Single select','Authorized organizations','Changes the whole view'],st:'ok',pill:'Required'},
        {c:['Driver','Search with suggestions','Drivers on shift','Focuses their vehicle'],st:'ok',pill:'Optional'},
        {c:['Vehicle','Search with suggestions','Authorized fleet','Focuses the vehicle'],st:'ok',pill:'Optional'},
        {c:['Route','Multi select','Routes for the day','Shows only those paths'],st:'ok',pill:'Optional'},
        {c:['State','Multi select','Seven vehicle states','Hides the unselected ones'],st:'ok',pill:'Optional'},
        {c:['Warehouse','Multi select','Active warehouses','Highlights their stops'],st:'ok',pill:'Optional'},
        {c:['Market','Single select','Active markets','Re-frames the map'],st:'ok',pill:'Optional'},
        {c:['Date','Range','Today or a closed range','Switches to historical mode'],st:'warn',pill:'Changes mode'},
        {c:['Alert level','Multi select','High, medium and low','Filters by severity'],st:'ok',pill:'Optional'},
        {c:['GPS signal','Multi select','Normal, weak and none','Filters by position quality'],st:'ok',pill:'Optional'}]},
      panels:[{t:'Behavior',items:[{k:'Active filters',v:'Always visible as chips'},{k:'Clear filters',v:'Offered whenever any is applied'},{k:'Empty result',v:'Explained, with a clear-filters action'},{k:'Date in the past',v:'The map states it is not live'},{k:'Mobile',v:'Separate full-screen panel'}]}],
      note:'When a filter leaves the map with no vehicles, the message says so and names the filter that caused it, instead of leaving an empty map unexplained.'
    },
    search: {
      title:'Global map search', sub:'One entry point for anything on the map, with suggestions and explained errors.',
      map:{t:'Focused result',panelT:'Results',hint:'The result is focused without opening a window'},
      list:{t:'What can be searched',exp:false,cols:['Input','Example','Result on the map','Permission required'],rows:[
        {c:['Tracking','TRK-0000-0000','Focuses the shipment and its route','Client or internal'],st:'ok',pill:'Available'},
        {c:['Route','RUT-0112','Fits the map to the route','Internal'],st:'ok',pill:'Available'},
        {c:['Vehicle','TR3-204','Focuses the vehicle','Internal'],st:'ok',pill:'Available'},
        {c:['Driver','Authorized name','Focuses their vehicle on shift','Internal'],st:'ok',pill:'Available'},
        {c:['Client','Name or code','Shows their active shipments','Internal'],st:'ok',pill:'Available'},
        {c:['Warehouse','Warehouse code','Focuses the warehouse','Internal'],st:'ok',pill:'Available'},
        {c:['Authorized address','A stop address','Focuses the sector','With address permission'],st:'warn',pill:'Restricted'},
        {c:['Zone','Zone or geofence name','Frames the zone','Internal'],st:'ok',pill:'Available'},
        {c:['Order','ORD-0000','Focuses its stop','Internal'],st:'ok',pill:'Available'},
        {c:['Incident','INC-0000','Focuses the incident point','Internal'],st:'ok',pill:'Available'}]},
      panels:[{t:'Suggestions',items:[{k:'From the second character',v:'Suggestions grouped by type'},{k:'Exact match',v:'Focused directly'},{k:'Several matches',v:'List with type and status'},{k:'History',v:'The user\u2019s last five searches'},{k:'Keyboard',v:'Arrows to move, Enter to focus'}]},
        {t:'Search errors',items:[{k:'No results',v:'Suggests checking the format and filters'},{k:'Result outside permissions',v:'States it exists but is not visible'},{k:'Unrecognized format',v:'Shows the valid formats'},{k:'Service down',v:'Offers retry and shows the code'},{k:'Result with no position',v:'Explains tracking has not started'}]}],
      note:'When a result exists but the role cannot see it, that is said plainly. "No results" is never returned for something that does exist.'
    },
    legend: {
      title:'Visual legend', sub:'The legend explains every symbol on the map and closes when it is not needed.',
      map:{t:'Legend open over the map',panelT:'Fleet',hint:'Collapsible · bottom-left corner'},
      list:{t:'Legend contents',exp:false,cols:['Group','Items','Distinction'],rows:[
        {c:['Vehicle states','Seven states','Marker color, outline and shape'],st:'ok',pill:'Included'},
        {c:['Route states','Planned, traveled and pending','Line weight and pattern'],st:'ok',pill:'Included'},
        {c:['Stop types','Nine types','Shape, icon and label'],st:'ok',pill:'Included'},
        {c:['Incidents','Point and affected segment','Triangle and red line'],st:'ok',pill:'Included'},
        {c:['Geofences','Operating zones','Dashed edge'],st:'ok',pill:'Included'},
        {c:['Restricted zones','Areas not permitted','Diagonal pattern'],st:'ok',pill:'Included'},
        {c:['Weak GPS','Approximate position','Accuracy halo'],st:'ok',pill:'Included'},
        {c:['No signal','Stale position','Dashed outline, no animation'],st:'ok',pill:'Included'},
        {c:['Clustering','Several vehicles together','Circle with a count'],st:'ok',pill:'Included'}]},
      panels:[{t:'Behavior',items:[{k:'Initial state',v:'Open on desktop, closed on mobile'},{k:'Preference',v:'Remembered per user'},{k:'Size',v:'Never covers more than 20 % of the map'},{k:'Screen reader',v:'A list with name and description'},{k:'Without color',v:'Every entry also names the shape'}]}],
      note:'The legend uses the same words as the panel and the reports, so a state always has exactly one name.'
    },
    sloading: {
      title:'Map loading state', sub:'While the map loads, the surrounding interface is already visible and the message says what is being fetched.',
      map:{t:'Map loading',panelT:'Fleet',hint:'Skeleton controls · no data yet'},
      panels:[{t:'What is shown',items:[{k:'Message',v:'Loading location and operational routes.'},{k:'Indicator',v:'Continuous progress, no fake percentage'},{k:'Controls',v:'Visible and disabled'},{k:'Fleet panel',v:'Row skeletons'},{k:'Maximum wait',v:'—— seconds before offering retry'},{k:'Provider status',v:'Link to service health'}]},
        {t:'What is not done',items:[{k:'Blank map with no message',v:'Not allowed'},{k:'Previous position while loading',v:'Not shown as current'},{k:'Invented progress bar',v:'Not used'},{k:'Blocking the whole screen',v:'Not done'}]}],
      note:'If loading passes the maximum wait, the state becomes an error with an internal code and a retry action instead of spinning forever.'
    },
    snosignal: {
      title:'No signal state', sub:'When positions stop arriving, the map says so and the last position is marked as old.',
      map:{t:'Vehicles with no signal',panelT:'Fleet',hint:'No animation · position marked as old',banner:{kind:'warn',title:'No signal from two vehicles',detail:'The last known position is shown with its time. It does not represent the current position.',retry:true}},
      list:{t:'Affected vehicles',exp:true,cols:['Vehicle','Driver','Route','Last signal','Last position','Likely cause','Suggested action','Severity'],rows:[
        {c:['TR3-231','—— ——','RUT-0121','—— min ago','Recorded sector','No mobile data','Contact the driver','Medium'],st:'warn',pill:'No signal'},
        {c:['TR3-058','—— ——','RUT-0126','—— min ago','Recorded sector','Device powered off','Check the device','High'],st:'bad',pill:'No signal'},
        {c:['TR3-090','—— ——','RUT-0109','—— s ago','Recorded sector','Intermittent connection','Observe','Low'],st:'ok',pill:'Recovering'}]},
      panels:[{t:'When it triggers',items:[{k:'Driver offline',v:'The app cannot reach the server'},{k:'Device not sending',v:'No new positions'},{k:'WebSocket disconnected',v:'Falls back to periodic polling'},{k:'Stale position',v:'Passes the —— minute threshold'}]},
        {t:'Firm rule',items:[{k:'Old position',v:'Never presented as current'},{k:'Animation',v:'Stops'},{k:'Marker',v:'Switches to a dashed outline'},{k:'ETA',v:'Marked as unreliable'},{k:'Time',v:'Always shown next to the position'}]}],
      note:'Severity depends on time without signal and on how critical the route is. A vehicle with committed deliveries escalates before one returning empty.'
    },
    sweak: {
      title:'Weak GPS state', sub:'When accuracy misses the minimum, the position is presented as approximate, with its margin drawn.',
      map:{t:'Reduced accuracy',panelT:'Fleet',hint:'Accuracy halo visible',banner:{kind:'warn',title:'The position is approximate due to low GPS accuracy.',detail:'Reported accuracy: —— m · Minimum threshold: —— m · Time: ——:——',retry:false}},
      panels:[{t:'What is shown',items:[{k:'Reported accuracy',v:'—— meters'},{k:'Reading time',v:'——:——'},{k:'Approximate location',v:'Halo around the marker'},{k:'Warning',v:'Text next to the vehicle and in the panel'},{k:'ETA',v:'Marked as estimated with a margin'}]},
        {t:'Causes and action',items:[{k:'Area with tall buildings',v:'Wait for signal recovery'},{k:'Inside a warehouse',v:'Confirm by scan, not by GPS'},{k:'Approximate-precision permission',v:'Ask the driver for exact precision'},{k:'Battery saver on',v:'Ask to disable it during the shift'},{k:'Old device',v:'Log it for replacement'}]}],
      note:'With low accuracy the platform never claims the vehicle is at a specific address. The possible area is drawn and the margin is stated in meters.'
    },
    serror: {
      title:'Map error state', sub:'Eight distinct errors with their own message, internal code and action. Never a gray map with no explanation.',
      map:{t:'Map with an error',panelT:'Fleet',hint:'Context around the map is preserved'},
      list:{t:'Errors covered',exp:true,cols:['Error','Message to the user','Code','Primary action','Secondary action'],rows:[
        {c:['Map provider','The base map is unavailable','MAP-503','Retry','Report'],st:'bad',pill:'Blocking'},
        {c:['Authentication','The map session expired','MAP-401','Sign in again','Report'],st:'bad',pill:'Blocking'},
        {c:['Network','No connection to the server','NET-000','Retry','See offline mode'],st:'warn',pill:'Degraded'},
        {c:['Location','Could not get the device location','GEO-100','Check permissions','Continue without centering'],st:'warn',pill:'Partial'},
        {c:['Permissions','This role cannot see this fleet','PRM-403','Request access','Go back'],st:'neutral',pill:'Denied'},
        {c:['Routing','The route could not be drawn','RTE-422','Retry','See stops as a list'],st:'warn',pill:'Partial'},
        {c:['Sync','Local data does not match the server','SYN-409','Sync','See differences'],st:'warn',pill:'Degraded'},
        {c:['Live updates','The live connection dropped','WSK-000','Reconnect','Continue in periodic mode'],st:'warn',pill:'Degraded'}]},
      panels:[{t:'Message structure',items:[{k:'What happened',v:'One sentence, no jargon'},{k:'What can be done',v:'One visible primary action'},{k:'Internal code',v:'For support, copyable'},{k:'System status',v:'Link to service health'},{k:'Available data',v:'States what can still be used'}]}],
      note:'A routing error does not hide the stops: if the path cannot be drawn, the stop list stays available so work continues.'
    },
    snovehicles: {
      title:'No active vehicles', sub:'An empty map is explained: what was searched, which filters are set and what to do.',
      map:{t:'Map with no vehicles',panelT:'Fleet',hint:'Active filters visible',banner:{kind:'warn',title:'No active vehicles right now.',detail:'Last update ——:—— · Active filters: state "on route" and market Miami.',retry:false}},
      panels:[{t:'Actions offered',items:[{k:'Clear filters',v:'Returns to the full authorized view'},{k:'Review shifts',v:'Opens the shifts for the day'},{k:'Review routes',v:'Opens the assigned routes'},{k:'See history',v:'Shows the last period with activity'},{k:'Refresh',v:'Requests fresh data'}]},
        {t:'Common causes',items:[{k:'Outside operating hours',v:'No shift open'},{k:'Very narrow state filter',v:'Only one state selected'},{k:'Organization without its own fleet',v:'Operates through carriers'},{k:'Routes not started yet',v:'They begin later'}]}],
      note:'An empty map due to the hour is not an error. The difference between "no activity" and "loading failed" is stated explicitly.'
    },
    snoroutes: {
      title:'No routes', sub:'Three different situations with different messages, because the action differs too.',
      map:{t:'Map with no routes',panelT:'Routes',hint:'No paths for the current criteria',banner:{kind:'warn',title:'No routes for the selected criteria.',detail:'No routes assigned for today · no routes in the chosen range · no routes for this organization.',retry:false}},
      list:{t:'Situations and response',exp:false,cols:['Situation','Message','Primary action','Role that can resolve it'],rows:[
        {c:['No routes assigned','No routes assigned for today','Assign a route','Dispatcher'],st:'warn',pill:'Operational'},
        {c:['No routes in range','No routes in the selected range','Widen the range','Anyone'],st:'neutral',pill:'Filter'},
        {c:['Organization without routes','This organization has no active routes','Review contract and market','Operations manager'],st:'neutral',pill:'Configuration'},
        {c:['Routes in draft','Routes exist but are not published','Publish routes','Dispatcher'],st:'warn',pill:'Operational'}]},
      panels:[{t:'Always visible',items:[{k:'Applied filters',v:'As chips, with a clear option'},{k:'Range queried',v:'Exact dates'},{k:'Organization',v:'Name shown'},{k:'Create action',v:'Only for authorized roles'}]}],
      note:'"No routes" is never shown as a system error. It is an operational state, and the action offered belongs to the role that can resolve it.'
    },
    snotracking: {
      title:'No tracking data', sub:'Five cases with their own explanation, so the client understands why there is no map yet.',
      map:{t:'Shipment without tracking',panelT:'Shipment',hint:'No position to show',banner:{kind:'info',title:'Tracking is not available for this shipment yet.',detail:'The map activates once the shipment is assigned to a route and the shift begins.',retry:false}},
      list:{t:'Cases',exp:false,cols:['Case','Message to the user','What is offered','Shipment status'],rows:[
        {c:['Tracking not found','We could not find that tracking number','Check the format and contact support','Unknown'],st:'bad',pill:'Does not exist'},
        {c:['Tracking not started','Tracking starts when the shipment leaves the hub','Notify me when it starts','Registered'],st:'info',pill:'Pending'},
        {c:['Shipment unassigned','The shipment has no route assigned yet','See status and estimated date','In preparation'],st:'info',pill:'Pending'},
        {c:['Tracking not available','This service does not include live tracking','See shipment events','Active'],st:'neutral',pill:'No service'},
        {c:['Insufficient permission','You cannot view this shipment\u2019s location','Request access from the sender','Active'],st:'neutral',pill:'Denied'}]},
      panels:[{t:'Always available',items:[{k:'Shipment events',v:'Text history, no map'},{k:'Estimated date',v:'When one exists'},{k:'Contact',v:'Support channel'},{k:'Start notice',v:'Optional notification'}]}],
      note:'An empty map is never shown without explanation: if there is no position, the screen says why and offers the information that does exist.'
    },
    soffline: {
      title:'Offline mode', sub:'Four different failures, four different messages: no internet, no GPS, API down or map unavailable.',
      map:{t:'Last cached information',panelT:'Fleet',hint:'Local data · sync pending'},
      list:{t:'Failure types',exp:false,cols:['Failure','What still works','What does not','Message'],rows:[
        {c:['No internet','Cached list and last position','Updates and actions','Offline: showing the last information received'],st:'warn',pill:'Degraded'},
        {c:['No GPS signal','Map and list','Own and vehicle position','No GPS signal: position is unavailable'],st:'warn',pill:'Partial'},
        {c:['API unavailable','Base map','Operational data','The data service is not responding · code SRV-503'],st:'bad',pill:'Blocking'},
        {c:['Map unavailable','List and detail','Map view','The base map is unavailable · the list is shown'],st:'warn',pill:'Fallback'}]},
      panels:[{t:'What is shown',items:[{k:'Offline indicator',v:'Persistent bar at the top'},{k:'Last available position',v:'With its time'},{k:'Local data',v:'What was stored on the device'},{k:'Last sync',v:'——:——'},{k:'Pending sync',v:'—— queued changes'},{k:'Retry',v:'Manual and automatic when the network returns'}]}],
      note:'In offline mode, actions that need server confirmation are not allowed. What is recorded stays queued and marked as pending until it syncs.'
    }
  };
})();
