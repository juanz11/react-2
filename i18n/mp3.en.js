// Maps: accessibility, real time and role views (286–300) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.mp3 = {
    shell: { portal:'Maps · quality and roles', account:'TR3SLOG · Map center', signout:'Sign out', searchPh:'Search tracking, route, vehicle, driver or zone',
      demo:'Demo Data · no live GPS', section:{a11y:'Accessibility',live:'Real time and density',roles:'Role views'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'No vehicles',error:'Error',offline:'Offline'},
      roles:{ops:'Operations manager',disp:'Dispatcher',driver:'Driver',clientadm:'Client administrator',exec:'Leadership',support:'Customer support',privadm:'Privacy administrator',sysadmin:'System administrator'} },
    nav: { lightmode:'Light mode', contrast:'AA contrast', keyboard:'Keyboard', screenreader:'Screen readers', touch:'Touch sizes', animation:'Vehicle animation', realtime:'Live updates', clustering:'Clustering', overlap:'Overlap', tooltips:'Contextual info', clientmap:'Client map', drivermap:'Driver map', dispatchmap:'Dispatcher map', execmap:'Executive map', settings:'Visual settings' },
    common: { export:'Export', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No active vehicles right now.', emptyHint:'Check the applied filters, open shifts and assigned routes.',
      errorT:'Could not load the map', errorHint:'The map provider did not respond. Internal code MAP-503.', retry:'Retry',
      offlineT:'Offline', offlineHint:'Showing the last position received, not the current position.',
      deniedT:'You do not have access to this map view', deniedHint:'Each role sees only the fleet, routes and detail that belong to it.',
      required:'Complete the required fields.', exported:'Export prepared.',
      restricted:'View limited by permissions', loadingT:'Loading location and operational routes.', loadingHint:'If loading passes —— seconds, a retry is offered and the provider status is shown.' },
    mstat: { routeTraveled:'Traveled route', routePending:'Pending route', active:'On route', stopped:'Stopped', delayed:'Delayed', nosignal:'No signal', offroute:'Off route', incident:'Incident', inactive:'Inactive',
      updated:'Updated', live:'Live', paused:'Updates paused', accuracy:'Accuracy', lastSignal:'Last signal', nextStop:'Next stop', eta:'ETA', cluster:'vehicles in this area', zoomIn:'Zoom in', zoomOut:'Zoom out', center:'Center', fit:'Fit to route', layers:'Layers', traffic:'Traffic', geofences:'Geofences', refresh:'Refresh', fullscreen:'Full screen', legend:'Legend', hideLegend:'Hide legend', panel:'Fleet panel', collapse:'Collapse panel' },

    lightmode: {
      title:'Light mode', sub:'Light mode is the standard. The map looks professional without depending on a dark theme.',
      map:{t:'Map in light mode',panelT:'Fleet',hint:'Light background · minimal shadows'},
      list:{t:'Light-mode decisions',exp:false,cols:['Element','Treatment','Contrast'],rows:[
        {c:['Map background','Blue-tinted white','Base of the whole system'],st:'ok',pill:'Defined'},
        {c:['Streets','White with a soft gray edge','Hierarchy by weight'],st:'ok',pill:'Defined'},
        {c:['Text','Very dark blue on light','Above 7:1'],st:'ok',pill:'AAA'},
        {c:['Controls','White with a gray border','Border at 3:1'],st:'ok',pill:'AA'},
        {c:['Routes','Electric blue and navy','Verified at 3:1'],st:'ok',pill:'AA'},
        {c:['Shadows','Only under panels','Separate without darkening'],st:'ok',pill:'Defined'},
        {c:['Dark mode','Not the standard','Only if the user turns it on'],st:'neutral',pill:'Optional'}]},
      note:'Dark mode may exist as a preference, but no visual decision is made with it first in mind: daytime operations on a light screen is the real case.'
    },
    contrast: {
      title:'WCAG 2.2 AA contrast', sub:'Every combination used on the map is verified. What fails is not used.',
      list:{t:'Verified combinations',exp:true,cols:['Use','Color','On','Ratio','Requirement','Result'],rows:[
        {c:['Body text','#10233F','#FFFFFF','15.1:1','4.5:1'],st:'ok',pill:'Passes'},
        {c:['Body text on light background','#10233F','#EEF4FC','13.3:1','4.5:1'],st:'ok',pill:'Passes'},
        {c:['Secondary text','#4A6183','#FFFFFF','6.2:1','4.5:1'],st:'ok',pill:'Passes'},
        {c:['Large heading','#001B45','#EEF4FC','14.6:1','3:1'],st:'ok',pill:'Passes'},
        {c:['Primary action','#FFFFFF','#087CF0','3.6:1','4.5:1 for large text'],st:'warn',pill:'15 px or larger only'},
        {c:['Control border','#D9E2EC','#FFFFFF','1.4:1','3:1'],st:'bad',pill:'Reinforced to #A8BCD4'},
        {c:['Route over the map','#087CF0','#EEF4FC','3.4:1','3:1'],st:'ok',pill:'Passes'},
        {c:['Gold alert','#8A6300','#FFFFFF','5.1:1','4.5:1'],st:'ok',pill:'Passes'},
        {c:['Red incident','#A93226','#FFFFFF','5.4:1','4.5:1'],st:'ok',pill:'Passes'},
        {c:['Visible focus','#087CF0','Any background','3 px outline','3:1'],st:'ok',pill:'Passes'}]},
      panels:[{t:'Additional rules',items:[{k:'Minimum text',v:'13 px in the interface, 15 px on mobile'},{k:'State without color',v:'Shape, icon or pattern always present'},{k:'Focus',v:'3 px outline with offset'},{k:'Text over the map',v:'Always on its own background'},{k:'Markers',v:'Light outline to lift them off the plan'}]}],
      note:'Contrast values are recomputed whenever a color changes. A new color does not enter the system without its verification on record.'
    },
    keyboard: {
      title:'Keyboard accessibility', sub:'The entire map is operable without a mouse, in a predictable order.',
      list:{t:'Keyboard path',exp:false,cols:['Order','Element','Key','Result'],rows:[
        {c:['1','Search','Tab','Focus on the input'],st:'ok',pill:'Available'},
        {c:['2','Filters','Tab and Enter','Opens the filter panel'],st:'ok',pill:'Available'},
        {c:['3','Vehicle list','Arrows','Moves through the fleet'],st:'ok',pill:'Available'},
        {c:['4','Selected vehicle','Enter','Focuses it and opens the detail'],st:'ok',pill:'Available'},
        {c:['5','Detail','Tab','Moves through authorized actions'],st:'ok',pill:'Available'},
        {c:['6','Close panels','Escape','Closes the top panel'],st:'ok',pill:'Available'},
        {c:['7','Map controls','Tab','Moves through the control column'],st:'ok',pill:'Available'},
        {c:['8','Layers','Key L','Toggles the active layer'],st:'ok',pill:'Available'},
        {c:['9','Legend','Key Y','Opens and closes the legend'],st:'ok',pill:'Available'},
        {c:['10','Retry loading','Enter on the button','Requests data again'],st:'ok',pill:'Available'},
        {c:['11','Pan the map','Arrows with the map focused','Moves the view'],st:'ok',pill:'Available'}]},
      panels:[{t:'Rules',items:[{k:'Focus traps',v:'None; Escape always exits'},{k:'Tab order',v:'Follows the visual order'},{k:'Focus when a panel opens',v:'Goes to the panel title'},{k:'Focus when it closes',v:'Returns to what opened it'},{k:'Gesture-only controls',v:'Always have a button equivalent'}]}],
      note:'No control depends on dragging or long-pressing. Resizing the panel is done with arrows once the divider has focus.'
    },
    screenreader: {
      title:'Screen reader support', sub:'Every map element is announced with name, state and a useful value — not as "image".',
      list:{t:'Announcements',exp:false,cols:['Element','Announcement','Type','Update'],rows:[
        {c:['Vehicle marker','Vehicle TR3-204, on route, last updated 12 seconds ago','Labeled image','On state change'],st:'ok',pill:'Defined'},
        {c:['Stop marker','Stop 4, delivery pending, window ——:—— to ——:——','Labeled image','On completion'],st:'ok',pill:'Defined'},
        {c:['List row','TR3-118, delayed —— minutes, next stop 7','Button','On list sort'],st:'ok',pill:'Defined'},
        {c:['Zoom control','Zoom in, current level —— of ——','Button','On use'],st:'ok',pill:'Defined'},
        {c:['Active layer','Geofences, on','Switch','On toggle'],st:'ok',pill:'Defined'},
        {c:['No-signal state','Notice: no signal from two vehicles','Live region','On detection'],st:'ok',pill:'Defined'},
        {c:['Map error','Alert: could not load the map, code MAP-503','Alert','Immediate'],st:'ok',pill:'Defined'},
        {c:['Cluster','Group of 6 vehicles, activate to zoom in','Button','On zoom change'],st:'ok',pill:'Defined'}]},
      panels:[{t:'Always announced',items:[{k:'Name',v:'Readable identifier'},{k:'State',v:'The same word as the legend'},{k:'Current value',v:'Time, distance or count'},{k:'Element type',v:'Button, switch or image'},{k:'Instruction',v:'What activating it does'}]},
        {t:'Alternative to the map',items:[{k:'Equivalent list',v:'All map information in text'},{k:'Order',v:'By operational priority'},{k:'Live changes',v:'Announced sparingly'},{k:'Quiet',v:'Option to pause announcements'}]}],
      note:'Live changes are not announced one by one: they are grouped at intervals so they do not interrupt someone reading the list.'
    },
    touch: {
      title:'Touch sizes', sub:'On tablet and mobile everything actionable is at least 44 × 44 px, with real spacing.',
      map:{t:'Touch map',panelT:'Next stops',hint:'Controls and markers with a 44 px area'},
      list:{t:'Measurements',exp:false,cols:['Element','Touch area','Spacing','Note'],rows:[
        {c:['Map controls','44 × 44 px','8 px','Column at the edge'],st:'ok',pill:'Passes'},
        {c:['Vehicle marker','44 × 44 px','Clusters when close','Visible icon is 26 px'],st:'ok',pill:'Passes'},
        {c:['Stop marker','44 × 44 px','Clusters when close','Visible icon is 24 px'],st:'ok',pill:'Passes'},
        {c:['List rows','56 px tall','Visible divider','The whole row is actionable'],st:'ok',pill:'Passes'},
        {c:['Filter chips','44 px tall','8 px','They wrap onto several lines'],st:'ok',pill:'Passes'},
        {c:['Close panel','44 × 44 px','In a reachable corner','Also closes by swiping'],st:'ok',pill:'Passes'},
        {c:['Primary action','52 px tall','Anchored at the bottom','Always visible on mobile'],st:'ok',pill:'Passes'}]},
      panels:[{t:'Gestures and alternatives',items:[{k:'Pinch to zoom',v:'Also zoom-in and zoom-out buttons'},{k:'Drag the panel',v:'Also an expand button'},{k:'Swipe to close',v:'Also a close button'},{k:'Long press',v:'Never the only way'},{k:'Double tap',v:'Not used for critical actions'}]}],
      note:'The touch area may be larger than the visible icon. A 26 px marker is tapped in a 44 px area without making the map look heavier.'
    },
    animation: {
      title:'Vehicle animation', sub:'Movement represents real data. If no new data arrives, nothing moves.',
      map:{t:'Interpolated movement',panelT:'Fleet',hint:'Interpolation between confirmed positions'},
      list:{t:'Animation rules',exp:false,cols:['Situation','Behavior','Duration','Reason'],rows:[
        {c:['New position received','Smooth interpolation to the point','Equal to the reporting interval','Avoids abrupt jumps'],st:'ok',pill:'Animated'},
        {c:['Heading change','The tip rotates gradually','—— ms','Reflects the real turn'],st:'ok',pill:'Animated'},
        {c:['Low accuracy','Reduced movement with a visible halo','No fine interpolation','No pretense of precision'],st:'warn',pill:'Reduced'},
        {c:['No signal','Animation stops','—','Progress is not simulated'],st:'bad',pill:'Stopped'},
        {c:['Inactive vehicle','No animation','—','There is no operation'],st:'neutral',pill:'Stopped'},
        {c:['Impossible jump','The position is discarded and flagged','—','Likely GPS error'],st:'bad',pill:'Discarded'},
        {c:['Reduced-motion preference','No interpolation, position change only','—','Accessibility setting'],st:'ok',pill:'Respected'}]},
      note:'Interpolating between two confirmed positions represents the journey. Continuing to move with no new data would invent it, and that is not done.'
    },
    realtime: {
      title:'Live updating', sub:'The map always states whether what you see is live, periodic or historical.',
      map:{t:'Live map',panelT:'Fleet',hint:'Active connection · frequency visible'},
      list:{t:'Update modes',exp:false,cols:['Mode','Source','Frequency','Indicator','When used'],rows:[
        {c:['Live','Persistent connection','Every —— s','Green dot and "Live"','Stable connection'],st:'ok',pill:'Preferred'},
        {c:['Periodic','Scheduled polling','Every —— s','Amber dot and "Periodic mode"','Unstable connection'],st:'warn',pill:'Degraded'},
        {c:['Manual','Refresh button','On demand','"Updated —— ago"','Very limited network'],st:'warn',pill:'Degraded'},
        {c:['Historical','Query by date','Not applicable','"Not live"','Date range'],st:'neutral',pill:'Query'},
        {c:['Offline','Cached data','Not applicable','Offline bar','No network'],st:'bad',pill:'Degraded'}]},
      panels:[{t:'When real time is lost',items:[{k:'Retries',v:'—— attempts with increasing backoff'},{k:'Mode change',v:'Announced on screen'},{k:'"Live" label',v:'Removed immediately'},{k:'Data time',v:'Moves to the foreground'},{k:'ETA',v:'Marked as estimated'},{k:'Recovery',v:'Announced when real time returns'}]}],
      note:'The word "Live" appears only with an active connection and recent data. As soon as either condition fails, the label disappears.'
    },
    clustering: {
      title:'Marker clustering', sub:'When too many markers sit together they cluster — without hiding what is critical.',
      map:{t:'Clustering active',panelT:'Fleet',hint:'Cluster with count and critical states'},
      list:{t:'When and how',exp:false,cols:['Condition','Behavior','Cluster content'],rows:[
        {c:['More than —— vehicles in the area','Grouped by proximity','Count and critical states'],st:'ok',pill:'Clusters'},
        {c:['Stops closer than —— m','Grouped by point','Count and stop order'],st:'ok',pill:'Clusters'},
        {c:['Low zoom','Grouped by zone','Count and approximate area'],st:'ok',pill:'Clusters'},
        {c:['Vehicle with an incident','Never hidden inside a cluster','Its own marker stays visible'],st:'bad',pill:'Exception'},
        {c:['Vehicle with no signal','Counted and flagged in the cluster','Indicator inside the cluster'],st:'warn',pill:'Exception'},
        {c:['High zoom','The cluster separates','Individual markers'],st:'ok',pill:'Separates'}]},
      panels:[{t:'The cluster shows',items:[{k:'Count',v:'Number of items'},{k:'Critical states',v:'Incidents and no-signal highlighted'},{k:'Approximate area',v:'Extent it covers'},{k:'Action',v:'Zoom into the cluster'},{k:'Announcement',v:'Group of —— vehicles, activate to zoom in'}]}],
      note:'An incident is never hidden inside a cluster. Critical items are always drawn separately, even at the lowest zoom.'
    },
    overlap: {
      title:'Overlap handling', sub:'Nothing covers anything: the map re-fits rather than leaving information hidden.',
      map:{t:'Panel open with re-fit',panelT:'TR3-204',hint:'The active path stays visible'},
      list:{t:'Overlap rules',exp:false,cols:['Risk','Rule','Behavior'],rows:[
        {c:['Markers over controls','Controls always on top','The map pans on focus'],st:'ok',pill:'Resolved'},
        {c:['Panels over data','The panel takes its own column','The map re-frames'],st:'ok',pill:'Resolved'},
        {c:['Cards over routes','Large cards are not used','Detail lives in the panel'],st:'ok',pill:'Resolved'},
        {c:['Tooltip off screen','Repositioned to the opposite side','Always inside the visible area'],st:'ok',pill:'Resolved'},
        {c:['Modal over the map','Only for critical confirmations','Everything else uses panels'],st:'ok',pill:'Resolved'},
        {c:['Legend over markers','Closable and never centered','Bottom corner'],st:'ok',pill:'Resolved'},
        {c:['Banner over the route','Placed at the top edge','Limited width'],st:'ok',pill:'Resolved'}]},
      note:'When a panel opens, the map recalculates its framing to keep the active route visible. Work never requires closing the panel to see where the vehicle is going.'
    },
    tooltips: {
      title:'Contextual information', sub:'Short tooltips with just enough to decide; the full detail lives in the panel.',
      map:{t:'Compact tooltip',panelT:'Fleet',hint:'At most three lines per tooltip'},
      list:{t:'Content per element',exp:false,cols:['Element','Tooltip','Full detail in'],rows:[
        {c:['Vehicle','Code, state and last signal','Vehicle detail panel'],st:'ok',pill:'Three lines'},
        {c:['Stop','Order, type and time window','Stop panel'],st:'ok',pill:'Three lines'},
        {c:['Route','Code, stops and progress','Route panel'],st:'ok',pill:'Two lines'},
        {c:['Geofence','Name and restriction type','Zone configuration'],st:'ok',pill:'Two lines'},
        {c:['Incident','Type and detection time','Incident panel'],st:'ok',pill:'Two lines'},
        {c:['Warehouse','Code and operating status','Warehouse module'],st:'ok',pill:'Two lines'}]},
      panels:[{t:'Rules',items:[{k:'Length',v:'At most three lines'},{k:'No actions',v:'The tooltip holds no buttons'},{k:'Appearance',v:'On focus or hover'},{k:'Mobile',v:'One tap shows the tooltip, the second opens the panel'},{k:'Sensitive data',v:'Never in a tooltip'}]}],
      note:'If a tooltip needs more than three lines, that content belongs in the panel. The tooltip exists to decide whether opening it is worth it.'
    },
    clientmap: {
      title:'Client map', sub:'Only the authorized shipment. Everything else is absent — not dimmed, not hinted at.',
      map:{t:'TRK-0000-0000',panelT:'Shipment',hint:'Approximate position · sector'},
      list:{t:'What is and is not shown',exp:false,cols:['Element','Client','Reason'],rows:[
        {c:['Authorized shipment','Visible','It is their shipment'],st:'ok',pill:'Visible'},
        {c:['Relevant route','Visible in simplified form','Helps understand progress'],st:'ok',pill:'Visible'},
        {c:['Approximate position','Visible by sector','Third-party protection'],st:'ok',pill:'Visible'},
        {c:['Progress and ETA','Visible','Service information'],st:'ok',pill:'Visible'},
        {c:['Next update','Visible','Avoids needless reloads'],st:'ok',pill:'Visible'},
        {c:['Other vehicles','Not visible','Not theirs'],st:'bad',pill:'Hidden'},
        {c:['Other routes','Not visible','Operational information'],st:'bad',pill:'Hidden'},
        {c:['Other clients','Not visible','Data separation'],st:'bad',pill:'Hidden'},
        {c:['Exact coordinates','Not visible','Privacy rule'],st:'bad',pill:'Hidden'},
        {c:['Unrelated addresses','Not visible','Home protection'],st:'bad',pill:'Hidden'}]},
      note:'The client sees their shipment progressing, not TR3SLOG operating. That boundary is the same one the privacy permissions define.'
    },
    drivermap: {
      title:'Driver map', sub:'One route, one next stop and one primary action. Everything else leaves the view.',
      map:{t:'My active route',panelT:'Next stops',hint:'Bottom sheet · primary action visible'},
      panels:[{t:'Content',items:[{k:'Active route',v:'Only the one for the shift'},{k:'Next stop',v:'Authorized address and window'},{k:'Distance',v:'—— km'},{k:'ETA',v:'——:——'},{k:'Navigation',v:'Opens the device map app'},{k:'GPS status',v:'Accuracy, with a warning if low'},{k:'Connection status',v:'Live or offline'},{k:'Confirm arrival',v:'Primary action, always visible'}]},
        {t:'Less distraction',items:[{k:'Other vehicles',v:'Not shown'},{k:'Later stops',v:'In the list only, not on the map'},{k:'Notifications',v:'Grouped, never over the route'},{k:'Emergency button',v:'Present and set apart'},{k:'Instructions',v:'Short text, one at a time'},{k:'While the vehicle moves',v:'Forms are locked'}]}],
      note:'The driver screen does not compete for their attention. While the vehicle is moving, only navigation, arrival and emergency remain available.'
    },
    dispatchmap: {
      title:'Dispatcher map', sub:'The full authorized fleet and quick actions without leaving the map.',
      map:{t:'Fleet and routes for the shift',panelT:'Fleet',hint:'Quick actions from the panel'},
      list:{t:'Actions without opening another page',exp:false,cols:['Action','From','Confirmation','Logged'],rows:[
        {c:['Reassign stop','Vehicle panel','Short confirmation','Yes'],st:'ok',pill:'Available'},
        {c:['Reassign route','Route panel','Confirmation with reason','Yes'],st:'ok',pill:'Available'},
        {c:['Contact driver','Vehicle panel','Recorded channel','Yes'],st:'ok',pill:'Available'},
        {c:['Flag incident','Marker or panel','Type and note','Yes'],st:'ok',pill:'Available'},
        {c:['Authorize detour','Route panel','Reason required','Yes'],st:'ok',pill:'Available'},
        {c:['Reorder stops','Route panel','Confirmation','Yes'],st:'ok',pill:'Available'},
        {c:['Close shift','Vehicle panel','Confirmation','Yes'],st:'warn',pill:'With verification'}]},
      panels:[{t:'Always in view',items:[{k:'Open alerts',v:'Sorted by severity'},{k:'Vehicles with no signal',v:'Separated from the rest'},{k:'Active detours',v:'With a stated reason'},{k:'Routes at SLA risk',v:'Flagged'},{k:'Geofences',v:'Layer on by default'}]}],
      note:'Every quick action is logged with user, time and reason. Speed in dispatch does not replace traceability.'
    },
    execmap: {
      title:'Executive map', sub:'Aggregate information by market. No addresses, no coordinates and no people\u2019s names.',
      map:{t:'Coverage by market',panelT:'',hint:'Aggregate view · no individual detail'},
      stats:[{k:'Active vehicles',v:'——',d:'Reference'},{k:'Active routes',v:'——',d:'Reference'},{k:'Markets operating',v:'——',d:'Reference'},{k:'Open incidents',v:'——',d:'Reference'},{k:'Delayed routes',v:'——',d:'Reference'},{k:'SLA compliance',v:'—— %',d:'Reference'},{k:'Zone coverage',v:'—— %',d:'Reference'},{k:'Capacity used',v:'—— %',d:'Reference'}],
      panels:[{t:'What it excludes',items:[{k:'Addresses',v:'Not shown'},{k:'Detailed coordinates',v:'Not shown'},{k:'Individual vehicle',v:'Not the focus'},{k:'Drivers by name',v:'Not shown'},{k:'Single-client data',v:'Aggregate only'}]}],
      note:'The executive view exists to decide about markets and capacity. When a decision needs the detail, it is requested from operations under the matching permission.'
    },
    settings: {
      title:'Visual map settings', sub:'Preferences per user and per role. The level of detail never exceeds what the role is allowed.',
      list:{t:'Preferences',exp:false,cols:['Preference','Values','Default','Scope'],rows:[
        {c:['Theme','Light','Light','User'],st:'ok',pill:'Active'},
        {c:['Label density','Low, medium and high','Low','User'],st:'ok',pill:'Active'},
        {c:['Marker size','Normal and large','Normal','User'],st:'ok',pill:'Active'},
        {c:['Visible layers','Stops, geofences and zones','Stops and geofences','User'],st:'ok',pill:'Active'},
        {c:['Traffic','On or off','Off','User'],st:'neutral',pill:'Optional'},
        {c:['Clustering','On or off','On','User'],st:'ok',pill:'Active'},
        {c:['Animation','Full, reduced or none','Full','User'],st:'ok',pill:'Active'},
        {c:['Visual frequency','Every —— s','Per mode','Role'],st:'ok',pill:'Active'},
        {c:['Reduced motion','Follows the operating system','Automatic','User'],st:'ok',pill:'Active'},
        {c:['High contrast','On or off','Off','User'],st:'neutral',pill:'Optional'},
        {c:['Detail level','Exact, sector or city','Per role','Role'],st:'warn',pill:'Limited by permissions'}]},
      panels:[{t:'Limits',items:[{k:'Detail by role',v:'A preference never widens permissions'},{k:'Exact coordinates',v:'Only if the role is authorized'},{k:'Restricted layers',v:'Absent without permission'},{k:'Persistence',v:'Per user and device'},{k:'Reset',v:'Returns to the defaults'}]}],
      note:'Visual settings change how the map looks, never what data can be seen. Permissions stay defined in the privacy module.'
    }
  };
})();
