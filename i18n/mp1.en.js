// Maps: dashboard, layouts, markers, routes and panels (261–273) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.mp1 = {
    shell: { portal:'Maps · visual operations', account:'TR3SLOG · Map center', signout:'Sign out', searchPh:'Search tracking, route, vehicle, driver or zone',
      demo:'Demo Data · no live GPS', section:{base:'Map and layouts',visual:'Visual language',panels:'Panels'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'No vehicles',error:'Error',offline:'Offline'},
      roles:{ops:'Operations manager',disp:'Dispatcher',driver:'Driver',clientadm:'Client administrator',exec:'Leadership',support:'Customer support',privadm:'Privacy administrator',sysadmin:'System administrator'} },
    nav: { dash:'Map status', full:'Operational map', desktop:'Desktop layout', tablet:'Tablet layout', mobile:'Mobile layout', tokens:'Visual system', basestyle:'Base map style', vmarkers:'Vehicle markers', smarkers:'Stop markers', routes:'Routes and tracks', sidepanel:'Operations panel', vdetail:'Vehicle detail', sdetail:'Shipment detail' },
    common: { export:'Export', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No active vehicles right now.', emptyHint:'Check the applied filters, open shifts and assigned routes.',
      errorT:'Could not load the map', errorHint:'The map provider did not respond. Internal code MAP-503.', retry:'Retry',
      offlineT:'Offline', offlineHint:'Showing the last position received, not the current position.',
      deniedT:'You do not have access to this map view', deniedHint:'Each role sees only the fleet, routes and detail that belong to it.',
      required:'Complete the required fields.', exported:'Export prepared.',
      restricted:'View limited by permissions', loadingT:'Loading location and operational routes.', loadingHint:'If loading passes —— seconds, a retry is offered and the provider status is shown.' },
    mstat: { routeTraveled:'Traveled route', routePending:'Pending route', active:'On route', stopped:'Stopped', delayed:'Delayed', nosignal:'No signal', offroute:'Off route', incident:'Incident', inactive:'Inactive',
      updated:'Updated', live:'Live', paused:'Updates paused', accuracy:'Accuracy', lastSignal:'Last signal', nextStop:'Next stop', eta:'ETA', cluster:'vehicles in this area', zoomIn:'Zoom in', zoomOut:'Zoom out', center:'Center', fit:'Fit to route', layers:'Layers', traffic:'Traffic', geofences:'Geofences', refresh:'Refresh', fullscreen:'Full screen', legend:'Legend', hideLegend:'Hide legend', panel:'Fleet panel', collapse:'Collapse panel' },

    dash: {
      title:'Map visual status', sub:'Map health before you work on it: provider, live updates, signal and load errors.',
      stats:[{k:'Active maps',v:'——',d:'Reference'},{k:'Visible vehicles',v:'——',d:'Reference'},{k:'Routes in progress',v:'——',d:'Reference'},{k:'Weak GPS signal',v:'——',d:'Approximate position'},{k:'Drivers offline',v:'——',d:'Needs review'},{k:'Load errors',v:'——',d:'Last 24 h'},{k:'Maps with no data',v:'——',d:'With active filters'},{k:'Average refresh',v:'—— s',d:'Reference'}],
      filters:['All organizations','Miami','Active route','Vehicle','Driver','With alerts'],
      list:{t:'Map services',exp:true,cols:['Service','Function','Last response','Latency','Mode','Status'],rows:[
        {c:['Map provider','Base map tiles','—— s ago','—— ms','Normal'],st:'ok',pill:'Operational'},
        {c:['Live updates','Positions over WebSocket','—— s ago','—— ms','Normal'],st:'ok',pill:'Connected'},
        {c:['Routing service','Path and ETA','—— s ago','—— ms','Normal'],st:'ok',pill:'Operational'},
        {c:['Geofences','Zones and restrictions','—— s ago','—— ms','Normal'],st:'ok',pill:'Operational'},
        {c:['Traffic','Optional layer','—— min ago','—— ms','Degraded'],st:'warn',pill:'Intermittent'},
        {c:['Position ingest','Device intake','—— s ago','—— ms','Normal'],st:'ok',pill:'Operational'}]},
      panels:[{t:'Open visual alerts',items:[{k:'Vehicles with no signal',v:'——'},{k:'Stale positions',v:'——'},{k:'Accuracy below minimum',v:'——'},{k:'Routes without a path',v:'——'},{k:'Maps failing to load',v:'——'},{k:'Filters leaving the map empty',v:'——'}]}],
      note:'When the map provider or live updates fail, the map says so on screen. A still view is never left looking up to date.'
    },
    full: {
      title:'Operational map', sub:'The map is the screen, not an ornament inside it. Panels collapse; the map is never reduced to a card.',
      map:{t:'Authorized fleet · Miami',panelT:'Fleet',hint:'Schematic reference map'},
      panels:[{t:'Map proportion',items:[{k:'Desktop',v:'65 % to 80 % of the usable area'},{k:'Tablet',v:'60 % to 75 %'},{k:'Mobile',v:'Full primary view'},{k:'Panels',v:'Collapsible, never floating over the path'},{k:'Controls',v:'At the edge, clear of routes'},{k:'Detail',v:'At most 35 % of the map on desktop'}]}],
      note:'The map shows vehicles, stops, hubs, warehouses, incidents, geofences and restricted zones in one view, with the last update time always visible.'
    },
    desktop: {
      title:'Desktop map layout', sub:'Wide map, filter bar on top and a fixed or collapsible side panel.',
      map:{t:'Authorized fleet · Miami',panelT:'Fleet',hint:'Fixed side panel · controls at the edge'},
      panels:[{t:'Layout regions',items:[{k:'Top bar',v:'Search, organization, route and indicators'},{k:'Side panel',v:'Vehicle list · collapsible and resizable'},{k:'Map',v:'Primary element'},{k:'Controls',v:'Right column, clear of the routes'},{k:'Legend',v:'Bottom corner, collapsible'},{k:'Footer',v:'Last update and connection status'}]},
        {t:'What is not done',items:[{k:'Large cards over the map',v:'They hide the operation'},{k:'Modals blocking the map',v:'They interrupt dispatch'},{k:'Controls stacked in one group',v:'Hard to reach'},{k:'A large legend always open',v:'It steals usable area'}]}],
      note:'When a panel opens the map re-fits: the active path stays visible instead of ending up underneath the panel.'
    },
    tablet: {
      title:'Tablet map layout', sub:'Central map with a side drawer, simplified filters and large touch controls.',
      map:{t:'Authorized fleet · Miami',panelT:'Vehicles',hint:'Side drawer · 44 px controls'},
      panels:[{t:'Adaptations',items:[{k:'Side panel',v:'Drawer sliding over the edge, not the center'},{k:'Filters',v:'Reduced to the six most used'},{k:'Vehicle list',v:'Expandable bottom panel'},{k:'Detail',v:'Side drawer'},{k:'Orientation',v:'Portrait and landscape'},{k:'Controls',v:'At least 44 × 44 px with spacing'}]}],
      note:'On tablet only one panel stays open at a time. Opening the detail closes the list so the map is not reduced to a strip.'
    },
    mobile: {
      title:'Mobile map layout', sub:'The map is the view. Compact top bar and a draggable bottom sheet with what comes next.',
      map:{t:'My active route',panelT:'Next stops',hint:'Draggable bottom sheet'},
      panels:[{t:'Structure',items:[{k:'Top bar',v:'Search, filters and center'},{k:'Map',v:'Primary view'},{k:'Bottom sheet',v:'Status, next stop, ETA and stops'},{k:'Primary action',v:'Always visible without scrolling'},{k:'Simultaneous panels',v:'Never more than one'},{k:'Gestures',v:'Always with a button alternative'}]}],
      note:'The bottom sheet has three heights: minimal with the status, medium with the next stop and full with the list. The map stays visible in the first two.'
    },
    tokens: {
      title:'TR3SLOG visual system for maps', sub:'One color per meaning. The base map stays light and operational information is what carries color.',
      swatches:{t:'Colors and use',items:[
        {hex:'#001B45',n:'Navy',u:'Navigation, titles, controls and traveled route'},
        {hex:'#087CF0',n:'Electric blue',u:'Active vehicles, planned routes and actions'},
        {hex:'#D99A00',n:'Gold',u:'Important alerts, delays and detours'},
        {hex:'#FFFFFF',n:'White',u:'Panels, controls and card backgrounds'},
        {hex:'#EEF4FC',n:'Light background',u:'Base map and interface background'},
        {hex:'#D9E2EC',n:'Interface gray',u:'Borders, dividers and inactive data'},
        {hex:'#10233F',n:'Primary text',u:'Text on light backgrounds'},
        {hex:'#137A45',n:'Accessible green',u:'Correct states and confirmations'},
        {hex:'#A93226',n:'Accessible red',u:'Critical incidents and off-route'}]},
      panels:[{t:'Application rules',items:[{k:'Gradients',v:'Only on the active marker, very subtle'},{k:'Inactive data',v:'Gray, never a status color'},{k:'Color as the only cue',v:'Not allowed'},{k:'Shadows',v:'Minimal, only to lift panels off the map'},{k:'Decorative icons',v:'Not used over the map'}]}],
      note:'Meaning never rests on color alone: every state also has a shape, an icon or a line pattern.'
    },
    basestyle: {
      title:'Base map style', sub:'The base map is a quiet backdrop. Anything competing with the routes is toned down.',
      map:{t:'Base map · reduced label density',panelT:'',hint:'No panel · plan and routes only'},
      list:{t:'Base plan rules',exp:false,cols:['Element','Treatment','Reason'],rows:[
        {c:['Background','Light blue-gray','Blue routes keep their contrast'],st:'ok',pill:'Defined'},
        {c:['Primary streets','White with a soft gray edge','Hierarchy without noise'],st:'ok',pill:'Defined'},
        {c:['Secondary streets','Very light gray and thinner','Less visual competition'],st:'ok',pill:'Defined'},
        {c:['Labels','Only relevant roads and zones','Less text over the path'],st:'ok',pill:'Defined'},
        {c:['Points of interest','Hidden except hubs and warehouses','The plan is not a directory'],st:'ok',pill:'Defined'},
        {c:['Water','Desaturated blue','Reference without prominence'],st:'ok',pill:'Defined'},
        {c:['Green areas','Muted green','Reference without prominence'],st:'ok',pill:'Defined'},
        {c:['Zone boundaries','Dashed gray line','Distinct from routes'],st:'ok',pill:'Defined'},
        {c:['Terrain and 3D buildings','Not shown','They add nothing to operations'],st:'neutral',pill:'Dropped'}]},
      note:'The plan shown here is schematic and serves as a style reference. Real geography comes from the configured map provider.'
    },
    vmarkers: {
      title:'Vehicle markers', sub:'Seven states told apart by shape, outline and icon — not by color alone.',
      map:{t:'Vehicle states on the map',panelT:'Fleet',hint:'Each marker shows heading and state'},
      markers:{t:'Marker vocabulary',items:[
        {kind:'active',n:'On route',s:'Electric-blue fill with a heading tip · smooth animation'},
        {kind:'stopped',n:'Stopped',s:'Navy fill with no tip · dwell time in the detail'},
        {kind:'delayed',n:'Delayed',s:'Thick gold outline with tip · minutes late in the tooltip'},
        {kind:'nosignal',n:'No signal',s:'Hollow fill with a dashed gray outline · no animation'},
        {kind:'offroute',n:'Off route',s:'Red outline with a line back to the planned path'},
        {kind:'incident',n:'Incident',s:'Red triangle over the marker'},
        {kind:'inactive',n:'Inactive',s:'Light gray and semi-transparent · never animated'}]},
      panels:[{t:'Every marker reports',items:[{k:'Identifier',v:'Plate or vehicle code'},{k:'State',v:'One of the seven states'},{k:'Heading',v:'Tip pointing at the real bearing'},{k:'Last update',v:'Seconds or minutes elapsed'},{k:'GPS accuracy',v:'Reported meters'},{k:'Clustering',v:'Grouped as zoom decreases'}]}],
      note:'A vehicle with no signal stops animating and its marker changes shape: it never keeps moving on stale data.'
    },
    smarkers: {
      title:'Stop markers', sub:'Every stop type has its own shape, icon and label.',
      map:{t:'Stops on the route',panelT:'Stops',hint:'Shape and icon tell the type apart'},
      markers:{t:'Stop types',items:[
        {kind:'pickpend',n:'Pickup pending',s:'Circle with a navy outline'},
        {kind:'pickdone',n:'Pickup completed',s:'Filled circle with a check'},
        {kind:'delpend',n:'Delivery pending',s:'Square with an electric-blue outline'},
        {kind:'deldone',n:'Delivery completed',s:'Filled green square with a check'},
        {kind:'delfail',n:'Delivery failed',s:'Red square with a cross'},
        {kind:'hub',n:'Hub',s:'Filled navy diamond'},
        {kind:'wh',n:'Warehouse',s:'Outlined diamond with a pattern'},
        {kind:'transfer',n:'Transfer point',s:'Capsule with a double arrow'},
        {kind:'incident',n:'Incident',s:'Gold triangle with an exclamation mark'}]},
      panels:[{t:'Rules',items:[{k:'Color as the only cue',v:'Not allowed'},{k:'Stop order',v:'Number inside the marker'},{k:'Label',v:'Appears on zoom in or on focus'},{k:'Touch size',v:'44 × 44 px active area'},{k:'Overlap',v:'Separated or clustered'}]}],
      note:'With very close stops the markers cluster and show a count. Zooming in separates them and restores their individual shapes.'
    },
    routes: {
      title:'Routes and tracks', sub:'Seven path types told apart by weight, pattern and color, still readable in grayscale.',
      map:{t:'Paths on the map',panelT:'Route',hint:'Traveled, pending, detour and alternative'},
      lines:{t:'Path types',items:[
        {kind:'planned',n:'Planned route',s:'Solid electric-blue line, medium weight'},
        {kind:'traveled',n:'Traveled route',s:'Solid navy line, heavier'},
        {kind:'pending',n:'Pending route',s:'Dashed electric-blue line'},
        {kind:'detour',n:'Detour',s:'Dashed gold line labeled with the reason'},
        {kind:'alt',n:'Alternative route',s:'Dotted gray line, kept quiet'},
        {kind:'delayed',n:'Delayed segment',s:'Heavy red line over the affected segment'},
        {kind:'restricted',n:'Restricted zone',s:'Area with a diagonal pattern and dashed edge'}]},
      panels:[{t:'Readability',items:[{k:'Minimum weight',v:'3 px on desktop · 4 px on mobile'},{k:'Contrast over the plan',v:'Verified at 3:1'},{k:'Grayscale',v:'All seven types stay distinguishable'},{k:'Labels',v:'Only on detours and delayed segments'},{k:'Crossings',v:'The active route draws on top'}]}],
      note:'The traveled route is drawn from positions actually recorded. When signal is missing the segment appears broken instead of being completed with an assumed line.'
    },
    sidepanel: {
      title:'Operations side panel', sub:'The fleet list lives beside the map, not on top of it. Collapsible on desktop, a drawer on tablet, a bottom sheet on mobile.',
      map:{t:'Authorized fleet · Miami',panelT:'Fleet',hint:'Collapsible, resizable panel'},
      list:{t:'List columns',exp:false,cols:['Column','Content','Visible on mobile'],rows:[
        {c:['Vehicle','Code and type','Yes'],st:'ok',pill:'Always'},
        {c:['State','One of the seven states','Yes'],st:'ok',pill:'Always'},
        {c:['Driver','Authorized name','Yes'],st:'ok',pill:'Always'},
        {c:['Route','Route code','No'],st:'neutral',pill:'On expand'},
        {c:['Next stop','Stop and order','Yes'],st:'ok',pill:'Always'},
        {c:['ETA','Estimated time','Yes'],st:'ok',pill:'Always'},
        {c:['Last signal','Time elapsed','Yes'],st:'ok',pill:'Always'},
        {c:['GPS accuracy','Meters','No'],st:'neutral',pill:'On expand'},
        {c:['Alerts','Count and severity','Yes'],st:'ok',pill:'Always'}]},
      note:'Selecting a row focuses the vehicle on the map and announces the change to screen readers, without opening a window that covers the path.'
    },
    vdetail: {
      title:'Vehicle detail', sub:'A bounded panel: on desktop it never covers more than 35 % of the map.',
      map:{t:'TR3-204 focused',panelT:'TR3-204',hint:'Bounded detail · the map re-fits'},
      panels:[{t:'Vehicle data',items:[{k:'Vehicle',v:'TR3-204'},{k:'Driver',v:'—— ——'},{k:'Route',v:'RUT-0112'},{k:'State',v:'On route'},{k:'Speed',v:'—— km/h'},{k:'Heading',v:'Northeast'},{k:'Last update',v:'—— s ago'},{k:'GPS accuracy',v:'—— m'}]},
        {t:'Progress and actions',items:[{k:'Next stop',v:'Stop 4 · —— ——'},{k:'Distance remaining',v:'—— km'},{k:'ETA',v:'——:——'},{k:'Alerts',v:'——'},{k:'Authorized actions',v:'Focus · reassign · contact'},{k:'Unavailable actions',v:'Shown disabled with the reason'}]}],
      note:'Actions depend on the role. A dispatcher reassigns; support only views. What is not permitted appears disabled and explained, not silently hidden.'
    },
    sdetail: {
      title:'Shipment detail', sub:'Tracking view for one shipment. Precision and detail follow the privacy permissions.',
      map:{t:'TRK-0000-0000 · shipment progress',panelT:'Shipment',hint:'Approximate position · no other vehicles'},
      panels:[{t:'Shipment',items:[{k:'Tracking',v:'TRK-0000-0000'},{k:'Status',v:'In transit'},{k:'Origin',v:'Miami hub'},{k:'Destination',v:'Authorized sector'},{k:'Assigned vehicle',v:'Internal identifier'},{k:'ETA',v:'——:——'},{k:'Progress',v:'—— of —— stops'},{k:'Next update',v:'In —— min'}]},
        {t:'What is not shown',items:[{k:'Exact coordinates',v:'Reduced to sector'},{k:'Other vehicles',v:'Not visible'},{k:'Other routes',v:'Not visible'},{k:'Unrelated addresses',v:'Not visible'},{k:'Driver contact',v:'Mediated channel'}]}],
      note:'The shipment view shows only what the client is entitled to see. The position is presented as approximate because that is what is actually authorized.'
    }
  };
})();
