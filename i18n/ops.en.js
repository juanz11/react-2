// Advanced operations, automation & workforce (103–110) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.ops = {
    shell: { portal:'Advanced operations', account:'TR3SLOG · Operations administration', signout:'Sign out', searchPh:'Search shipment, route, rule, task or shift',
      demo:'Placeholder figures', section:{control:'Control & planning',automation:'Automation & workforce'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error'},
      roles:{super:'Super administrator',exec:'Executive',finance:'Finance manager',ops:'Operations manager',support:'Support agent',compliance:'Compliance reviewer',partner:'Partner'} },
    nav: { tower:'Control tower', routeopt:'Route optimization', forecast:'Demand forecasting', capplan:'Capacity planning', assign:'Assignment rules', exrules:'Exception rules', tasks:'Operational tasks', shifts:'Shifts & workforce' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the filters or the period to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      deniedT:'You do not have access to this section', deniedHint:'Operational control is limited to authorized roles. Request access from an organization administrator.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'Audit history', auditNote:'Audit records are immutable and cannot be edited by administrators.',
      restricted:'Restricted to authorized roles' },
    tower: {
      title:'Operations control tower', sub:'Live operational picture with drill-down into each issue.',
      stats:[{k:'Shipments in transit',v:'——',d:'Now'},{k:'Active routes',v:'——',d:'Now'},{k:'Delays',v:'——',d:'Needs action'},{k:'Package exceptions',v:'——',d:'Needs action'},{k:'Capacity shortages',v:'——',d:'Next 24 h'},{k:'International holds',v:'——',d:'Customs'}],
      filters:['All markets','United States','Puerto Rico','Dominican Republic','High priority','Delays only'],
      issues:{t:'Open issues',exp:true,cols:['Issue','Reference','Market','Detected','Impact','Owner','Priority','Status'],rows:[
        {c:['Route behind schedule','RT-4412','San Juan, PR','2026-07-27 09:10','9 stops at risk','Dispatcher','High'],st:'bad',pill:'Open'},
        {c:['Capacity shortage','Bayamón · afternoon','Puerto Rico','2026-07-27 08:40','—— stops unassigned','Operations','High'],st:'warn',pill:'In progress'},
        {c:['Customs hold','CN-0421','US → DO','2026-07-26 16:20','—— packages','Compliance','Medium'],st:'warn',pill:'In progress'},
        {c:['Failed scan','PKG-88412','Miami, FL','2026-07-27 07:05','1 package','Warehouse','Medium'],st:'info',pill:'Under review'},
        {c:['Weather advisory','Santo Domingo','Dominican Republic','2026-07-27 06:00','Routes delayed','Operations','Low'],st:'info',pill:'Monitoring'}]},
      priority:{t:'High-priority shipments',cols:['Shipment','Account','Commitment','Status','Risk'],rows:[
        {c:['TR3-884120','Distribuidora Caribe','Today · 14:00','Out for delivery'],st:'bad',pill:'At risk'},
        {c:['TR3-884077','Almacén Bayamón','Today · 16:00','In transit'],st:'warn',pill:'Watch'},
        {c:['TR3-883940','Importadora RD','2026-07-29','Customs hold'],st:'warn',pill:'Watch'}]},
      panels:[{t:'Operational risk indicators',items:[{k:'On-time risk today',v:'—— % of shipments'},{k:'Routes above capacity',v:'——'},{k:'Partner capacity available',v:'—— %'},{k:'Open exceptions over 4 h',v:'——'},{k:'Escalations today',v:'——'}]},
        {t:'Drill-down',items:[{k:'Route behind schedule',v:'Open route RT-4412'},{k:'Capacity shortage',v:'Open capacity planning'},{k:'Customs hold',v:'Open customs documentation'},{k:'Failed scan',v:'Open package history'}]}],
      note:'Every indicator links to the underlying record; the control tower reports issues but does not resolve them automatically.'
    },
    routeopt: {
      title:'Advanced route optimization', sub:'Recommended plan with the constraints that produced it and a manual override option.',
      stats:[{k:'Drivers included',v:'——',d:'Placeholder'},{k:'Vehicles included',v:'——',d:'Placeholder'},{k:'Stops planned',v:'——',d:'Placeholder'},{k:'Estimated cost',v:'$ ——',d:'Estimate'}],
      filters:['Recommended plan','Alternative A','Alternative B','Current plan'],
      compare:{t:'Optimization comparison',exp:true,cols:['Plan','Routes','Drivers','Distance','Duration','Cost','Windows met','Constraint breaches','Selection'],rows:[
        {c:['Recommended','——','——','—— mi','—— h','$ ——','—— %','0'],st:'ok',pill:'Recommended'},
        {c:['Alternative A','——','——','—— mi','—— h','$ ——','—— %','1 · working hours'],st:'warn',pill:'Not selected'},
        {c:['Alternative B','——','——','—— mi','—— h','$ ——','—— %','2 · capacity'],st:'bad',pill:'Not selected'},
        {c:['Current plan','——','——','—— mi','—— h','$ ——','—— %','1 · restricted zone'],st:'neutral',pill:'In use'}]},
      panels:[{t:'Why this plan was recommended',items:[{k:'Delivery windows',v:'All committed windows met'},{k:'Capacity',v:'No vehicle above weight or volume limit'},{k:'Working hours',v:'No driver above the daily limit'},{k:'Restricted zones',v:'Port area avoided · escort not available'},{k:'Cost',v:'Lowest cost among compliant plans'}]},
        {t:'Constraints applied',items:[{k:'Vehicles',v:'—— units · capacity per unit'},{k:'Drivers',v:'—— available · max —— h'},{k:'Pickup priorities',v:'Enterprise accounts first'},{k:'Delivery windows',v:'Per shipment commitment'},{k:'Restricted zones',v:'2 zones excluded'}]}],
      routes:{t:'Planned routes',cols:['Route','Driver','Vehicle','Stops','Window','Distance','Duration','Status'],rows:[
        {c:['RT-4419','R. Núñez','Van 214','18','08:00 – 14:00','—— mi','—— h'],st:'ok',pill:'Ready'},
        {c:['RT-4420','A. Bello','Van 208','15','08:30 – 14:30','—— mi','—— h'],st:'ok',pill:'Ready'},
        {c:['RT-4421','Última Milla PR','Partner','12','09:00 – 15:00','—— mi','—— h'],st:'warn',pill:'Awaiting tender'}]},
      steps:{t:'Plan approval',items:['Generated','Reviewed by dispatcher','Adjusted','Approved','Published to drivers'],action:'Advance plan',ok:'Plan advanced and recorded in the audit log.'},
      note:'A dispatcher can override any recommendation; the override reason and the affected constraint are recorded.'
    },
    forecast: {
      title:'Demand forecasting', sub:'Estimates, not guaranteed outcomes: every figure carries a confidence range.',
      stats:[{k:'Projected volume · 7 days',v:'——',d:'Estimate'},{k:'Projected volume · 30 days',v:'——',d:'Estimate'},{k:'Capacity gap',v:'——',d:'Estimate'},{k:'Confidence range',v:'± —— %',d:'Estimate'}],
      filters:['By day','By market','By service','By customer','Seasonal trend'],
      list:{t:'Forecast',exp:true,cols:['Period','Market','Service','Projected volume','Low estimate','High estimate','Available capacity','Gap','Confidence'],rows:[
        {c:['2026-07-28','Puerto Rico','Domestic parcel','——','——','——','——','——'],st:'ok',pill:'Medium'},
        {c:['2026-07-29','Puerto Rico','Domestic parcel','——','——','——','——','——'],st:'warn',pill:'Low'},
        {c:['2026-07-30','Dominican Republic','Consolidated','——','——','——','——','——'],st:'ok',pill:'Medium'},
        {c:['Week 32','United States','Storage','——','——','——','——','——'],st:'ok',pill:'High'},
        {c:['August','All markets','All services','——','——','——','——','——'],st:'warn',pill:'Low'}]},
      panels:[{t:'Resource needs (estimated)',items:[{k:'Drivers needed',v:'—— per day'},{k:'Vehicles needed',v:'—— per day'},{k:'Partner capacity needed',v:'—— stops'},{k:'Warehouse space',v:'—— pallets'}]},
        {t:'How the estimate is built',items:[{k:'Historical volume',v:'Last 12 months'},{k:'Seasonality',v:'Holiday and school calendars'},{k:'Enterprise commitments',v:'Contracted volumes'},{k:'Confidence',v:'Wider range with less history'},{k:'Limitation',v:'Not a guaranteed outcome'}]}],
      note:'Forecasts are labelled as estimates and must not be presented to customers as commitments.'
    },
    capplan: {
      title:'Capacity planning', sub:'Forecasted demand against available capacity, with recommended operational actions.',
      stats:[{k:'Required drivers',v:'——',d:'Estimate'},{k:'Available drivers',v:'——',d:'Confirmed'},{k:'Required vehicles',v:'——',d:'Estimate'},{k:'Shortage',v:'——',d:'Needs action'}],
      filters:['Next 7 days','Next 30 days','By hub','By market','Scenarios'],
      list:{t:'Capacity vs. demand',exp:true,cols:['Period','Hub or market','Forecast demand','Own capacity','Partner capacity','Total available','Shortage','Recommended action','Status'],rows:[
        {c:['2026-07-28','Miami hub','——','——','——','——','—','Maintain plan'],st:'ok',pill:'Covered'},
        {c:['2026-07-29','San Juan hub','——','——','——','——','——','Reserve partner capacity'],st:'warn',pill:'Shortage'},
        {c:['2026-07-30','Santo Domingo','——','——','——','——','——','Add a route · extend window'],st:'warn',pill:'Shortage'},
        {c:['Week 32','All markets','——','——','——','——','—','Maintain plan'],st:'ok',pill:'Covered'}]},
      panels:[{t:'Planning scenarios',items:[{k:'Base scenario',v:'Forecast as estimated'},{k:'High scenario',v:'+—— % volume'},{k:'Low scenario',v:'-—— % volume'},{k:'Partner unavailable',v:'Own fleet only'},{k:'Selected scenario',v:'Base'}]},
        {t:'Recommended actions',items:[{k:'San Juan · 07-29',v:'Reserve partner capacity'},{k:'Santo Domingo · 07-30',v:'Add route · extend delivery window'},{k:'Miami · week 32',v:'No action required'},{k:'Approval',v:'Operations manager'}]}],
      note:'Capacity actions are proposals: an operations manager confirms each one before it changes the plan.'
    },
    assign: {
      title:'Automated assignment rules', sub:'How work is proposed to drivers and partners, with priority order and manual override.',
      filters:['All','Driver eligibility','Capacity','Service area','Priority','Workload'],
      list:{t:'Rules',exp:true,cols:['Priority','Rule','Condition','Applies to','Action','Override','Status'],rows:[
        {c:['1','Service area match','Driver zone equals shipment zone','All shipments','Eligible','Not allowed'],st:'ok',pill:'Active'},
        {c:['2','Vehicle capacity','Weight and volume within limits','All shipments','Eligible','Not allowed'],st:'ok',pill:'Active'},
        {c:['3','Driver availability','On shift and not at max workload','All shipments','Eligible','Allowed with reason'],st:'ok',pill:'Active'},
        {c:['4','Customer requirement','Account requires a certified driver','Enterprise accounts','Restrict','Allowed with reason'],st:'ok',pill:'Active'},
        {c:['5','Shipment priority','High priority first','All shipments','Order','Allowed with reason'],st:'ok',pill:'Active'},
        {c:['6','Partner preference','Contracted partner for the zone','Last mile','Prefer','Allowed with reason'],st:'warn',pill:'Draft'},
        {c:['7','Maximum workload','—— stops per driver per day','All drivers','Block','Allowed with reason'],st:'ok',pill:'Active'}]},
      toggles:{t:'Rule behaviour',items:[
        {k:'Propose assignments automatically',on:true},{k:'Require dispatcher confirmation before publishing',on:true},
        {k:'Allow manual override with recorded reason',on:true},{k:'Respect driver working-hour limits',on:true},
        {k:'Assign outside the service area',on:false}]},
      hist:{t:'Audit history',cols:['Date','User','Change','Previous value','New value'],rows:[
        {c:['2026-07-24 10:22','J. Rivas','Rule priority changed','5','4']},
        {c:['2026-07-20 15:40','J. Rivas','Maximum workload updated','—— stops','—— stops']},
        {c:['2026-07-18 09:05','Super administrator','Rule created','—','Partner preference']}]},
      note:'Assignments are proposals: no work is published to a driver without dispatcher confirmation.'
    },
    exrules: {
      title:'Exception automation rules', sub:'What triggers a case, who is notified, and which evidence is required to close it.',
      filters:['All','Delays','Scans','Routes','Evidence','Payments'],
      list:{t:'Rules',exp:true,cols:['Trigger','Threshold','Creates case','Escalates to','Channel','Requires human review','Status'],rows:[
        {c:['Delivery delay','Over —— h past commitment','Yes','Dispatcher','Push · email','Yes'],st:'ok',pill:'Active'},
        {c:['Failed scan','No scan at expected hub','Yes','Warehouse lead','Email','Yes'],st:'ok',pill:'Active'},
        {c:['Route deviation','Outside planned area','Yes','Operations manager','Push','Yes'],st:'ok',pill:'Active'},
        {c:['Missing delivery proof','Delivered without signature or photo','Yes','Dispatcher','Email','Yes'],st:'ok',pill:'Active'},
        {c:['High-value shipment','Declared value above $ ——','Yes','Compliance reviewer','Email','Yes'],st:'ok',pill:'Active'},
        {c:['Handling condition','Cold-chain or fragile flag breached','Yes','Warehouse lead','Push · email','Yes'],st:'warn',pill:'Draft'},
        {c:['Customer complaint','Complaint severity high','Yes','Support lead','Email','Yes'],st:'ok',pill:'Active'},
        {c:['Payment issue','Failed payment on an active shipment','Yes','Finance manager','Email','Yes'],st:'ok',pill:'Active'}]},
      toggles:{t:'Automation limits',items:[
        {k:'Create a case automatically',on:true},{k:'Notify the responsible owner immediately',on:true},
        {k:'Close cases automatically',on:false},{k:'Require evidence before closing',on:true},
        {k:'Escalate if no response within —— h',on:true}]},
      panels:[{t:'Closure requirements',items:[{k:'Delay case',v:'New commitment communicated'},{k:'Failed scan',v:'Package located and scanned'},{k:'Missing proof',v:'Evidence attached or exception recorded'},{k:'Complaint',v:'Resolution summary and customer reply'},{k:'Closed by',v:'Always a named user'}]}],
      note:'Automation opens and routes cases; it never closes an incident without human verification.'
    },
    tasks: {
      title:'Operational task management', sub:'Work items linked to shipments, routes, customers and departments.',
      stats:[{k:'Open tasks',v:'——',d:'Placeholder'},{k:'Due today',v:'——',d:'Placeholder'},{k:'Overdue',v:'——',d:'Needs action'},{k:'Unassigned',v:'——',d:'Needs routing'}],
      filters:['All','Mine','Unassigned','Overdue','Warehouse','Dispatch','Support','Finance'],
      list:{t:'Tasks',exp:true,cols:['Task','Related to','Department','Assigned to','Priority','Due date','Attachments','Status'],rows:[
        {c:['Relocate package after failed scan','PKG-88412','Warehouse','C. Méndez','High','2026-07-27','1'],st:'warn',pill:'In progress'},
        {c:['Confirm new delivery window','TR3-884120','Dispatch','J. Rivas','High','2026-07-27','0'],st:'bad',pill:'Overdue'},
        {c:['Collect proof of delivery','TR3-883712','Dispatch','R. Núñez','Medium','2026-07-28','0'],st:'warn',pill:'In progress'},
        {c:['Request missing tax document','Distribuidora Caribe','Compliance','C. Herrera','Medium','2026-07-30','2'],st:'info',pill:'Waiting on customer'},
        {c:['Prepare settlement ST-5120','Última Milla PR','Finance','A. Peralta','Low','2026-07-31','3'],st:'ok',pill:'Open'}]},
      form:{t:'New task',fields:[{l:'Task title',ph:'What needs to be done',span:2},{l:'Related record',ph:'Shipment, route, customer…',span:1},{l:'Department',ph:'Warehouse, dispatch, support…',span:1},{l:'Assigned to',ph:'Team member',span:1},{l:'Due date',ph:'YYYY-MM-DD',span:1},{l:'Comments',ph:'Context, instructions or evidence required',span:2}],submit:'Create task',ok:'Task created and assigned.'},
      panels:[{t:'Completion evidence',items:[{k:'Relocate package',v:'New scan required'},{k:'Confirm window',v:'Customer confirmation'},{k:'Collect proof',v:'Signature or photo'},{k:'Tax document',v:'File on record'},{k:'Settlement',v:'Finance approval'}]}],
      note:'A task is only completed with the evidence its type requires; comments and attachments stay with the record.'
    },
    shifts: {
      title:'Shift & workforce scheduling', sub:'Coverage by role and shift, with conflicts, absences and approval workflow.',
      stats:[{k:'Scheduled today',v:'——',d:'Placeholder'},{k:'Coverage gaps',v:'——',d:'Needs action'},{k:'Overtime hours',v:'——',d:'Week'},{k:'Pending approvals',v:'——',d:'Swaps · absences'}],
      filters:['Today','This week','Drivers','Dispatchers','Warehouse','Conflicts'],
      list:{t:'Schedule',exp:true,cols:['Employee','Role','Shift','Hours','Market','Availability','Overtime','Status'],rows:[
        {c:['R. Núñez','Driver','06:00 – 14:00','8','Puerto Rico','Confirmed','0'],st:'ok',pill:'Scheduled'},
        {c:['A. Bello','Driver','08:00 – 16:00','8','Puerto Rico','Confirmed','—'],st:'ok',pill:'Scheduled'},
        {c:['C. Méndez','Warehouse','05:00 – 13:00','8','Miami','Confirmed','——'],st:'warn',pill:'Overtime'},
        {c:['J. Rivas','Dispatcher','07:00 – 15:00','8','All','Confirmed','0'],st:'ok',pill:'Scheduled'},
        {c:['L. Ortega','Driver','—','—','Dominican Republic','Absence requested','—'],st:'bad',pill:'Coverage gap'},
        {c:['M. Peña','Driver','09:00 – 17:00','8','Dominican Republic','Swap requested','0'],st:'info',pill:'Awaiting approval'}]},
      panels:[{t:'Conflicts & gaps',items:[{k:'Santo Domingo · 07-30',v:'1 driver short'},{k:'Miami · warehouse',v:'Overtime above limit'},{k:'Swap M. Peña ↔ L. Ortega',v:'Awaiting approval'},{k:'Double booking',v:'None detected'}]},
        {t:'Approval workflow',items:[{k:'Absence request',v:'Operations manager'},{k:'Shift swap',v:'Operations manager'},{k:'Overtime above limit',v:'Operations manager · finance visibility'},{k:'Schedule publication',v:'Operations manager'}]}],
      steps:{t:'Schedule approval',items:['Draft','Conflicts reviewed','Approved','Published','Acknowledged'],action:'Advance schedule',ok:'Schedule advanced and recorded in the audit log.'},
      note:'Working-hour limits are enforced when routes are assigned: an unapproved overtime shift cannot be published.'
    }
  };
})();
